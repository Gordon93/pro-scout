// Supabase Edge Function: sync players from football-data.org into the "Players" table.
//
//   POST /functions/v1/sync-players                        -> dry run: returns what would change, writes nothing
//   POST ... with body {"apply": true} (or ?apply=1)       -> writes the changes in the background
//                                                             (service_role callers only; result in the logs)
// Scheduled weekly by the Supabase cron job "weekly-sync-players" (Mondays 04:00 UTC).
//
// Secrets (Dashboard -> Edge Functions -> Secrets):
//   FOOTBALL_DATA_API_KEY   free key from football-data.org
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase automatically.
//
// Matching, so existing players are updated rather than duplicated:
//   1. by external_id (the football-data.org player id, set on the first sync), else
//   2. by name (accents and case ignored), preferring a row at the same club; ambiguous names are not guessed.
// Players no longer in these leagues are left untouched. Nothing is ever deleted.

import { createClient } from 'npm:@supabase/supabase-js@2';

const COMPETITIONS = [
  { code: 'PL', league: 'Premier League' },
  { code: 'SA', league: 'Serie A' },
  { code: 'PD', league: 'La Liga' },
];

type Row = {
  id?: number;
  external_id: number | null;
  name: string;
  team: string | null;
  league: string | null;
  position: string | null;
  nationality: string | null;
  birth_date: string | null;
  team_crest: string | null;
};

const FIELDS: (keyof Row)[] = ['external_id', 'name', 'team', 'league', 'position', 'nationality', 'birth_date', 'team_crest'];

const normalize = (s?: string | null) =>
  (s ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/\s*\(.*?\)\s*/g, ' ') // "FC Barcelona (La Liga)" -> "FC Barcelona"
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// Only the service_role key (used by the scheduled job) may write.
function isServiceRole(req: Request) {
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (!token) return false;
  if (token === Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')) return true;
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.role === 'service_role'; // signature already verified by the Functions gateway
  } catch {
    return false;
  }
}

async function fetchCompetition(apiKey: string, code: string, league: string): Promise<Row[]> {
  let res: Response;
  for (let attempt = 1; ; attempt++) {
    res = await fetch('https://api.football-data.org/v4/competitions/' + code + '/teams', {
      headers: { 'X-Auth-Token': apiKey },
    });
    // Free plan: 10 requests/minute, shared with the shirt-number job. Wait and retry when busy.
    if (res.status !== 429 || attempt > 3) break;
    await new Promise((r) => setTimeout(r, (Number(res.headers.get('X-RequestCounter-Reset')) || 60) * 1000));
  }
  if (!res.ok) throw new Error(code + ': football-data.org returned ' + res.status + ' ' + (await res.text()));
  const body = await res.json();
  const rows: Row[] = [];
  for (const team of body.teams ?? []) {
    for (const p of team.squad ?? []) {
      const birth = p.dateOfBirth ? String(p.dateOfBirth).slice(0, 10) : null;
      rows.push({
        external_id: p.id,
        name: p.name,
        team: team.name,
        league,
        position: p.position && p.position !== 'null' ? p.position : null,
        nationality: p.nationality ?? null,
        birth_date: birth,
        team_crest: team.crest ?? null,
      });
    }
  }
  return rows;
}

declare const EdgeRuntime: { waitUntil(p: Promise<unknown>): void };

Deno.serve(async (req) => {
  let body: { apply?: boolean } = {};
  try {
    body = await req.json();
  } catch {
    // no JSON body: fine
  }
  const apply = new URL(req.url).searchParams.get('apply') === '1' || body.apply === true;
  if (apply && !isServiceRole(req)) {
    return Response.json({ error: 'apply requires the service_role key' }, { status: 403 });
  }

  const apiKey = Deno.env.get('FOOTBALL_DATA_API_KEY');
  if (!apiKey) return Response.json({ error: 'FOOTBALL_DATA_API_KEY secret is not set' }, { status: 500 });

  if (apply) {
    // The cron caller only waits 5 seconds, so reply now and finish the sync in the background.
    // The result is written to the function's logs.
    EdgeRuntime.waitUntil(runSync(apiKey, true).catch((err) => console.error('Sync failed:', err)));
    return Response.json({ started: true, mode: 'applying in background; see function logs for the result' }, { status: 202 });
  }

  try {
    return Response.json(await runSync(apiKey, false));
  } catch (err) {
    console.error(err);
    return Response.json({ error: String((err as Error).message ?? err) }, { status: 500 });
  }
});

async function runSync(apiKey: string, apply: boolean) {
  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false },
  });

  {
    const incoming: Row[] = [];
    const fetched: Record<string, number> = {};
    for (const c of COMPETITIONS) {
      const rows = await fetchCompetition(apiKey, c.code, c.league);
      fetched[c.league] = rows.length;
      incoming.push(...rows);
    }

    const existing: Row[] = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await supabase
        .from('Players')
        .select('id, external_id, name, team, league, position, nationality, birth_date, team_crest')
        .order('id')
        .range(from, from + 999);
      if (error) throw new Error('Reading Players failed: ' + error.message);
      existing.push(...(data as Row[]));
      if (data.length < 1000) break;
    }

    const byExternalId = new Map(existing.filter((r) => r.external_id != null).map((r) => [Number(r.external_id), r]));
    const byName = new Map<string, Row[]>();
    for (const r of existing) {
      const k = normalize(r.name);
      byName.set(k, [...(byName.get(k) ?? []), r]);
    }

    const claimed = new Set<number>();
    const seen = new Set<number>();
    const updates: { id: number; name: string; from: Row; changed: Partial<Row> }[] = [];
    const inserts: Row[] = [];

    for (const p of incoming) {
      if (seen.has(p.external_id!)) continue;
      seen.add(p.external_id!);

      let match = byExternalId.get(Number(p.external_id));
      if (!match) {
        const candidates = (byName.get(normalize(p.name)) ?? []).filter(
          (r) => !claimed.has(r.id!) && r.external_id == null,
        );
        match = candidates.length <= 1
          ? candidates[0]
          : candidates.find((r) => normalize(r.team) === normalize(p.team));
      }

      if (match) {
        claimed.add(match.id!);
        const changed: Partial<Row> = {};
        for (const f of FIELDS) {
          if (p[f] != null && String(p[f]) !== String(match[f] ?? '')) (changed as Record<string, unknown>)[f] = p[f];
        }
        // A new club usually means a new shirt number: queue it for the shirt-number job.
        if (changed.team) (changed as Record<string, unknown>).shirt_checked_at = null;
        if (Object.keys(changed).length) updates.push({ id: match.id!, name: match.name, from: match, changed });
      } else {
        inserts.push(p);
      }
    }

    const summary = {
      mode: apply ? 'applied' : 'dry run (send {"apply": true} with the service_role key to write)',
      fetched,
      databasePlayers: existing.length,
      updated: updates.length,
      changedClub: updates.filter((u) => u.changed.team && u.from.team).length,
      added: inserts.length,
      untouched: existing.length - claimed.size,
      examples: updates
        .filter((u) => u.changed.team && u.from.team)
        .slice(0, 10)
        .map((u) => u.name + ': ' + u.from.team + ' -> ' + u.changed.team),
    };

    if (apply) {
      for (const u of updates) {
        const { error } = await supabase.from('Players').update(u.changed).eq('id', u.id);
        if (error) throw new Error('Updating ' + u.name + ' failed: ' + error.message);
      }
      for (let i = 0; i < inserts.length; i += 500) {
        const { error } = await supabase.from('Players').insert(inserts.slice(i, i + 500));
        if (error) throw new Error('Adding players failed: ' + error.message);
      }
    }

    console.log('Sync result: ' + JSON.stringify(summary));
    return summary;
  }
}

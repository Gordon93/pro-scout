// Sync players from football-data.org into the Supabase "Players" table.
//
//   npm run sync:players            -> dry run: shows what would change, writes nothing
//   npm run sync:players -- --apply -> writes the changes to Supabase
//
// Keys are read from .env.sync.local (never committed, never shipped to the website):
//   FOOTBALL_DATA_API_KEY      free key from https://www.football-data.org/client/register
//   SUPABASE_URL               same URL as VITE_SUPABASE_URL
//   SUPABASE_SERVICE_ROLE_KEY  Supabase Dashboard -> Project Settings -> API Keys -> service_role
//
// How rows are matched, so existing players are updated rather than duplicated:
//   1. by external_id (the football-data.org player id, set on the first sync), else
//   2. by name (accents and case ignored), preferring a row at the same club.
// Players no longer in these leagues are left untouched.

import { createClient } from '@supabase/supabase-js';

const COMPETITIONS = [
  { code: 'PL', league: 'Premier League' },
  { code: 'SA', league: 'Serie A' },
  { code: 'PD', league: 'La Liga' },
];

const APPLY = process.argv.includes('--apply');
const { FOOTBALL_DATA_API_KEY, SUPABASE_SERVICE_ROLE_KEY, VITE_SUPABASE_ANON_KEY } = process.env;
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;

// A dry run only reads, so the app's public (anon) key from .env is enough.
// Writing (--apply) needs the service_role key.
const SUPABASE_KEY = SUPABASE_SERVICE_ROLE_KEY || (APPLY ? undefined : VITE_SUPABASE_ANON_KEY);

const missing = Object.entries({
  FOOTBALL_DATA_API_KEY,
  SUPABASE_URL,
  [APPLY ? 'SUPABASE_SERVICE_ROLE_KEY' : 'SUPABASE_SERVICE_ROLE_KEY (or VITE_SUPABASE_ANON_KEY in .env)']: SUPABASE_KEY,
})
  .filter(([, v]) => !v)
  .map(([k]) => k);
if (missing.length) {
  console.error(`Missing in .env.sync.local: ${missing.join(', ')}`);
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false },
});

const normalize = (s) =>
  (s ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/\s*\(.*?\)\s*/g, ' ') // "FC Barcelona (La Liga)" -> "FC Barcelona"
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchCompetitionSquads({ code, league }) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://api.football-data.org/v4/competitions/${code}/teams`, {
      headers: { 'X-Auth-Token': FOOTBALL_DATA_API_KEY },
    });
    if (res.status === 429 && attempt <= 3) {
      // Free plan: 10 requests/minute. Wait and retry.
      const wait = Number(res.headers.get('X-RequestCounter-Reset') ?? 60) * 1000;
      console.log(`  rate limited, waiting ${Math.round(wait / 1000)}s...`);
      await sleep(wait);
      continue;
    }
    if (!res.ok) {
      throw new Error(`${code}: football-data.org returned ${res.status} ${await res.text()}`);
    }
    const body = await res.json();
    const players = [];
    for (const team of body.teams ?? []) {
      for (const p of team.squad ?? []) {
        players.push({
          external_id: p.id,
          name: p.name,
          team: team.name,
          league,
          position: p.position && p.position !== 'null' ? p.position : null,
          nationality: p.nationality ?? null,
          birth_date: p.dateOfBirth ? p.dateOfBirth.slice(0, 10) : null,
        });
      }
    }
    return players;
  }
}

async function loadExistingPlayers() {
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase
      .from('Players')
      .select('id, external_id, name, team, league, position, nationality, birth_date')
      .order('id')
      .range(from, from + 999);
    if (error) throw new Error(`Reading Players failed: ${error.message}`);
    rows.push(...data);
    if (data.length < 1000) return rows;
  }
}

function findMatch(incoming, byExternalId, byName, claimed) {
  const direct = byExternalId.get(incoming.external_id);
  if (direct) return direct;
  const candidates = (byName.get(normalize(incoming.name)) ?? []).filter(
    (r) => !claimed.has(r.id) && r.external_id == null,
  );
  if (candidates.length <= 1) return candidates[0];
  const team = normalize(incoming.team);
  return candidates.find((r) => normalize(r.team) === team) ?? null; // ambiguous: don't guess
}

const FIELDS = ['external_id', 'name', 'team', 'league', 'position', 'nationality', 'birth_date'];

async function main() {
  console.log(APPLY ? 'Sync: APPLYING changes to Supabase\n' : 'Sync: dry run (add --apply to write)\n');

  const incoming = [];
  for (const comp of COMPETITIONS) {
    console.log(`Fetching ${comp.league}...`);
    const players = await fetchCompetitionSquads(comp);
    console.log(`  ${players.length} players`);
    incoming.push(...players);
  }

  const existing = await loadExistingPlayers();
  console.log(`\nDatabase has ${existing.length} players.`);

  const byExternalId = new Map(existing.filter((r) => r.external_id != null).map((r) => [Number(r.external_id), r]));
  const byName = new Map();
  for (const r of existing) {
    const k = normalize(r.name);
    byName.set(k, [...(byName.get(k) ?? []), r]);
  }

  const claimed = new Set();
  const updates = [];
  const inserts = [];
  const seenExternal = new Set();

  for (const p of incoming) {
    if (seenExternal.has(p.external_id)) continue; // same player listed twice
    seenExternal.add(p.external_id);
    const row = { ...p };
    const match = findMatch(row, byExternalId, byName, claimed);
    if (match) {
      claimed.add(match.id);
      const changed = {};
      for (const f of FIELDS) {
        if (row[f] != null && String(row[f]) !== String(match[f] ?? '')) changed[f] = row[f];
      }
      if (Object.keys(changed).length) updates.push({ id: match.id, before: match, changed });
    } else {
      inserts.push(row);
    }
  }

  const transfers = updates.filter((u) => u.changed.team && u.before.team);
  console.log(`\nPlanned changes:`);
  console.log(`  update ${updates.length} existing players (${transfers.length} changed club)`);
  console.log(`  add    ${inserts.length} new players`);
  console.log(`  leave  ${existing.length - claimed.size} players not found in these leagues`);
  for (const t of transfers.slice(0, 10)) {
    console.log(`    e.g. ${t.before.name}: ${t.before.team} -> ${t.changed.team}`);
  }

  if (!APPLY) {
    console.log('\nDry run only. Nothing was written. Run with --apply to save these changes.');
    return;
  }

  let done = 0;
  for (const u of updates) {
    const { error } = await supabase.from('Players').update(u.changed).eq('id', u.id);
    if (error) throw new Error(`Updating ${u.before.name} failed: ${error.message}`);
    if (++done % 100 === 0) console.log(`  updated ${done}/${updates.length}`);
  }
  for (let i = 0; i < inserts.length; i += 500) {
    const { error } = await supabase.from('Players').insert(inserts.slice(i, i + 500));
    if (error) throw new Error(`Adding players failed: ${error.message}`);
  }
  console.log(`\nDone: updated ${updates.length}, added ${inserts.length}.`);
}

main().catch((err) => {
  console.error(`\nSync failed: ${err.message}`);
  process.exit(1);
});

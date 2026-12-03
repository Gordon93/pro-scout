// Supabase Edge Function: fill in shirt numbers, a few players per run.
//
// football-data.org only gives shirt numbers per player (GET /v4/persons/{id}), and the free plan
// allows 10 requests a minute. So each run looks up at most BATCH players whose shirt_checked_at is
// empty, and a cron job ("every-minute-shirt-numbers") runs it once a minute until all are done.
// The weekly player sync clears shirt_checked_at when a player changes club, so they get re-checked.
//
//   POST with body {"apply": true}  (service_role only) -> looks up the next batch in the background
//   POST without it                                     -> just reports how many are still to do
//
// Secrets: FOOTBALL_DATA_API_KEY (same as sync-players). SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are automatic.

import { createClient } from 'npm:@supabase/supabase-js@2';

const BATCH = 8; // leaves room under the 10/minute limit for the weekly sync

declare const EdgeRuntime: { waitUntil(p: Promise<unknown>): void };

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

function db() {
  return createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false },
  });
}

async function remaining() {
  const { count, error } = await db()
    .from('Players')
    .select('id', { count: 'exact', head: true })
    .is('shirt_checked_at', null)
    .not('external_id', 'is', null);
  if (error) throw new Error('Counting failed: ' + error.message);
  return count ?? 0;
}

async function runBatch(apiKey: string) {
  const supabase = db();
  const { data: todo, error } = await supabase
    .from('Players')
    .select('id, name, external_id')
    .is('shirt_checked_at', null)
    .not('external_id', 'is', null)
    .order('id')
    .limit(BATCH);
  if (error) throw new Error('Reading players failed: ' + error.message);

  let done = 0;
  let found = 0;
  for (const p of todo ?? []) {
    const res = await fetch('https://api.football-data.org/v4/persons/' + p.external_id, {
      headers: { 'X-Auth-Token': apiKey },
    });
    if (res.status === 429) break; // over the limit this minute: the rest waits for the next run
    let shirt: number | null = null;
    if (res.ok) {
      const person = await res.json();
      shirt = typeof person.shirtNumber === 'number' ? person.shirtNumber : null;
    } else if (res.status !== 404) {
      console.error('Lookup failed for ' + p.name + ': HTTP ' + res.status);
      continue; // try again next run
    }
    const { error: upErr } = await supabase
      .from('Players')
      .update({ shirt_number: shirt, shirt_checked_at: new Date().toISOString() })
      .eq('id', p.id);
    if (upErr) throw new Error('Saving ' + p.name + ' failed: ' + upErr.message);
    done++;
    if (shirt != null) found++;
  }
  const left = await remaining();
  console.log('Shirt numbers: checked ' + done + ', found ' + found + ', still to do ' + left);
  return { checked: done, found, remaining: left };
}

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

  try {
    if (!apply) return Response.json({ mode: 'status only', remaining: await remaining() });
    // The cron caller only waits 5 seconds, so reply now and do the lookups in the background.
    EdgeRuntime.waitUntil(runBatch(apiKey).catch((err) => console.error('Shirt-number run failed:', err)));
    return Response.json({ started: true }, { status: 202 });
  } catch (err) {
    return Response.json({ error: String((err as Error).message ?? err) }, { status: 500 });
  }
});

-- Club crest (from the weekly squad sync) and shirt number (fetched per player by sync-shirt-numbers).
alter table public."Players" add column if not exists team_crest text;
alter table public."Players" add column if not exists shirt_number integer;
-- When the shirt number was last looked up; null = still to do (also reset when a player changes club).
alter table public."Players" add column if not exists shirt_checked_at timestamptz;
create index if not exists players_shirt_todo_idx on public."Players" (id) where shirt_checked_at is null;

-- Players is readable by everyone (the website uses the public anon key) but nobody can change it
-- with that key. The sync jobs use the service_role key, which bypasses row-level security.
alter table public."Players" enable row level security;

drop policy if exists "Players are readable by everyone" on public."Players";
create policy "Players are readable by everyone"
  on public."Players" for select
  to anon, authenticated
  using (true);

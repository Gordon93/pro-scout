-- Birthdate (so age is always current) and the football-data.org player id (so syncs update, not duplicate).
alter table public."Players" add column if not exists birth_date date;
alter table public."Players" add column if not exists external_id bigint;
create unique index if not exists players_external_id_key on public."Players" (external_id);

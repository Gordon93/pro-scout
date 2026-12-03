-- Keep only players that come from the football-data.org API (they have an external_id),
-- and stop storing ages: the app works out age from birth_date.
delete from public."Players" where external_id is null;
alter table public."Players" drop column if exists age;

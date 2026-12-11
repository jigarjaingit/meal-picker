-- This file is for later. It makes the tables in Supabase (Postgres).
-- The app does not use it now. Now, the app keeps data in the browser.
-- When we move to Supabase, run this file in the Supabase SQL editor.

create table dishes (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  meal_type  text not null check (meal_type in ('lunch', 'dinner', 'both')),
  category   text not null default '',
  favourite  boolean not null default false
);

create table history (
  id         uuid primary key default gen_random_uuid(),
  dish_id    uuid not null references dishes (id) on delete cascade,
  cooked_on  date not null
);

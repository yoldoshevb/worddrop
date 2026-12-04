-- SATScholar «Chizma»: do'stga havola bilan yuboriladigan chizma + masala (oddiy yoki test).
-- (Supabase'ga MCP orqali qo'llangan: sat_shared_drawings)
create table if not exists public.sat_shared (
  id text primary key,
  created_at timestamptz not null default now(),
  user_id uuid references auth.users(id) on delete set null,
  kind text not null check (kind in ('plain','test')),
  data jsonb not null,
  correct int check (correct between 0 and 3),
  views int not null default 0,
  n int not null default 0,
  ok int not null default 0,
  counts int[] not null default '{0,0,0,0}'
);
alter table public.sat_shared enable row level security;
revoke all on public.sat_shared from anon, authenticated;
-- sat_share_create(kind, data, correct) → id; sat_share_get(id) → jsonb (to'g'ri javobsiz); sat_share_answer(id, choice) → natija va statistika.
-- To'liq matn: Supabase migrations ro'yxatida «sat_shared_drawings».

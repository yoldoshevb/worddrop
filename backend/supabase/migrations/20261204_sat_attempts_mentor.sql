-- SATScholar: mashq urinishlari (ko'nikma xaritasi va ball prognozi uchun) va Mentor AI kunlik limiti.
create table if not exists public.sat_attempts (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  created_at timestamptz not null default now(),
  section text not null check (section in ('m','rw','mix')),
  mode text not null check (mode in ('practice','exam')),
  n int not null check (n between 1 and 200),
  correct int not null check (correct between 0 and 200),
  dur_s int not null default 0 check (dur_s between 0 and 36000),
  items jsonb not null default '[]'::jsonb check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) <= 200)
);
create index if not exists sat_attempts_user_idx on public.sat_attempts (user_id, created_at desc);
alter table public.sat_attempts enable row level security;
drop policy if exists sat_attempts_own_select on public.sat_attempts;
drop policy if exists sat_attempts_own_insert on public.sat_attempts;
create policy sat_attempts_own_select on public.sat_attempts for select to authenticated using (user_id = auth.uid());
create policy sat_attempts_own_insert on public.sat_attempts for insert to authenticated with check (user_id = auth.uid());
grant select, insert on public.sat_attempts to authenticated;

create table if not exists public.sat_ai_usage (
  day date not null default ((now() at time zone 'Asia/Tashkent')::date),
  k text not null,
  n int not null default 0,
  primary key (day, k)
);
alter table public.sat_ai_usage enable row level security;
revoke all on public.sat_ai_usage from anon, authenticated;

-- Limitni bitta atomik qadamda oshiradi; limitdan oshsa -1 qaytaradi (faqat service role chaqiradi).
create or replace function public.sat_ai_take(p_k text, p_lim int)
returns int language plpgsql security definer set search_path = public as $$
declare v int; d date := (now() at time zone 'Asia/Tashkent')::date;
begin
  insert into sat_ai_usage(day, k, n) values (d, p_k, 1)
  on conflict (day, k) do update set n = sat_ai_usage.n + 1
  where sat_ai_usage.n < p_lim
  returning n into v;
  return coalesce(v, -1);
end $$;
revoke all on function public.sat_ai_take(text, int) from public, anon, authenticated;

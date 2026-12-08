-- WordDrop: ikkinchi o'rganish tili (fransuz). Ingliz tili jadvallari va funksiyalari o'zgarmaydi.
-- Har bir qo'shimcha til uchun progress alohida: wd_state_lang (user_id, lang) va profiles.xp_fr.

create table if not exists public.wd_state_lang (
  user_id    uuid not null references auth.users(id) on delete cascade,
  lang       text not null check (lang in ('fr')),
  state      jsonb not null,
  saved_at   bigint,
  updated_at timestamptz not null default now(),
  primary key (user_id, lang)
);
alter table public.wd_state_lang enable row level security;

drop policy if exists wd_state_lang_select_own on public.wd_state_lang;
drop policy if exists wd_state_lang_insert_own on public.wd_state_lang;
drop policy if exists wd_state_lang_update_own on public.wd_state_lang;
create policy wd_state_lang_select_own on public.wd_state_lang for select using (user_id = auth.uid());
create policy wd_state_lang_insert_own on public.wd_state_lang for insert with check (user_id = auth.uid());
create policy wd_state_lang_update_own on public.wd_state_lang for update using (user_id = auth.uid()) with check (user_id = auth.uid());
revoke all on public.wd_state_lang from anon, authenticated;
grant select, insert, update on public.wd_state_lang to authenticated;

-- Tarix: wd_state_history ga til ustuni (eski yozuvlar 'en')
alter table public.wd_state_history add column if not exists lang text not null default 'en';

-- Himoya: XP yoki o'rganilgan so'zlar soni kamaysa, mijozdan kelgan yozuv rad etiladi (inglizchadagi kabi)
create or replace function public._wd_state_lang_guard()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  o_xp numeric := coalesce(public._num(OLD.state->>'xp'), 0);
  n_xp numeric := coalesce(public._num(NEW.state->>'xp'), 0);
  o_w  numeric := coalesce(public._num(OLD.state->>'totalLearned'), 0);
  n_w  numeric := coalesce(public._num(NEW.state->>'totalLearned'), 0);
  last_snap timestamptz;
begin
  select max(created_at) into last_snap from public.wd_state_history
    where user_id = OLD.user_id and lang = OLD.lang and reason = 'daily';
  if last_snap is null or last_snap < now() - interval '20 hours' then
    insert into public.wd_state_history(user_id, state, saved_at, reason, lang) values (OLD.user_id, OLD.state, OLD.saved_at, 'daily', OLD.lang);
  end if;
  if n_xp < o_xp or n_w < o_w then
    insert into public.wd_state_history(user_id, state, saved_at, reason, lang) values (OLD.user_id, OLD.state, OLD.saved_at, 'before_regress', OLD.lang);
    if coalesce(auth.role(), '') in ('authenticated', 'anon') then
      insert into public.wd_state_history(user_id, state, saved_at, reason, lang) values (NEW.user_id, NEW.state, NEW.saved_at, 'rejected', NEW.lang);
      return OLD;
    end if;
  end if;
  return NEW;
end $$;
drop trigger if exists a_wd_state_lang_guard on public.wd_state_lang;
create trigger a_wd_state_lang_guard before update on public.wd_state_lang
  for each row execute function public._wd_state_lang_guard();

-- Fransuz tili reytingi uchun alohida XP
alter table public.profiles add column if not exists xp_fr integer not null default 0;

create or replace function public.wd_leaderboard_lang(p_lang text default 'fr', lim integer default 500)
returns table(id uuid, name text, xp integer, avatar text, title_id text)
language sql security definer set search_path = public as $$
  select p.id, p.name, p.xp_fr, p.avatar, p.title_id
    from public.profiles p
    join auth.users u on u.id = p.id
   where coalesce(u.is_anonymous, false) = false
     and p_lang = 'fr' and p.xp_fr > 0
   order by p.xp_fr desc
   limit least(greatest(lim, 1), 500);
$$;
revoke all on function public.wd_leaderboard_lang(text, integer) from public;
grant execute on function public.wd_leaderboard_lang(text, integer) to anon, authenticated;

-- WordDrop holati: progress kamayadigan yozuvdan himoya va zaxira nusxalar.
-- Sabab: yangi qurilmada Telegram/Google bilan kirilganda mehmonning bo'sh holati bulutdagi
-- to'liq progress ustidan yozilib ketardi (mijoz kodi ham tuzatildi — app.svg-ikonkalar.*.js).
create table if not exists public.wd_state_history (
  id bigserial primary key,
  user_id uuid not null,
  state jsonb not null,
  saved_at bigint,
  reason text not null,          -- daily | before_regress | rejected | restore
  created_at timestamptz not null default now()
);
create index if not exists wd_state_history_user_idx on public.wd_state_history (user_id, created_at desc);
alter table public.wd_state_history enable row level security;
revoke all on public.wd_state_history from anon, authenticated;

create or replace function public._wd_state_guard()
returns trigger language plpgsql security definer set search_path to 'public' as $$
declare
  o_xp numeric := coalesce(public._num(OLD.state->>'xp'), 0);
  n_xp numeric := coalesce(public._num(NEW.state->>'xp'), 0);
  o_w  numeric := coalesce(public._num(OLD.state->>'totalLearned'), 0);
  n_w  numeric := coalesce(public._num(NEW.state->>'totalLearned'), 0);
  last_snap timestamptz;
begin
  -- kuniga bitta zaxira nusxa (120 kun saqlanadi)
  select max(created_at) into last_snap from public.wd_state_history where user_id = OLD.user_id and reason = 'daily';
  if last_snap is null or last_snap < now() - interval '20 hours' then
    insert into public.wd_state_history(user_id, state, saved_at, reason) values (OLD.user_id, OLD.state, OLD.saved_at, 'daily');
    delete from public.wd_state_history where user_id = OLD.user_id and created_at < now() - interval '120 days';
  end if;
  -- XP va o'rganilgan so'zlar faqat oshadi: ilovadan kelgan kamaytirish rad etiladi (admin/servis o'zgartira oladi)
  if n_xp < o_xp or n_w < o_w then
    insert into public.wd_state_history(user_id, state, saved_at, reason) values (OLD.user_id, OLD.state, OLD.saved_at, 'before_regress');
    if coalesce(auth.role(), '') in ('authenticated', 'anon') then
      insert into public.wd_state_history(user_id, state, saved_at, reason) values (NEW.user_id, NEW.state, NEW.saved_at, 'rejected');
      return OLD;
    end if;
  end if;
  return NEW;
end $$;

drop trigger if exists a_wd_state_guard on public.wd_state;
create trigger a_wd_state_guard before update on public.wd_state
  for each row execute function public._wd_state_guard();

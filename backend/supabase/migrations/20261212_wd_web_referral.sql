-- Sayt orqali do'st taklifi (worddrop.uz/?ref=KOD) ni hisoblash.
-- Bot havolasi (t.me/WordDropUzBot?start=r_<uid>) avvaldan tg-v101 claimRef orqali hisoblanadi;
-- bu funksiya o'sha wd_referrals jadvaliga, o'sha qoidalar bilan yozadi:
-- har 3 do'st = taklif qilganga 7 kun Pro, ko'pi bilan 10 marta (REF_STEP/REF_DAYS/REF_MAX_REWARDS).
-- Do'st faqat haqiqiy (anonim bo'lmagan) hisob bilan, yangi hisob bo'lsa hisoblanadi.

alter table public.wd_referrals add column if not exists source text not null default 'tg';

create or replace function public.wd_ref_claim(c text)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  me uuid := auth.uid();
  k text := lower(regexp_replace(coalesce(c, ''), '[^0-9A-Fa-f]', '', 'g'));
  me_anon boolean; me_created timestamptz;
  by_id uuid; by_created timestamptz; matches int;
  n int; rewarded boolean := false;
begin
  if me is null then return jsonb_build_object('ok', false, 'reason', 'no_session'); end if;
  select is_anonymous, created_at into me_anon, me_created from auth.users where id = me;
  -- Anonim mehmon hali hisob ulamagan: kod saqlanib turadi, keyinroq qayta chaqiriladi
  if me_anon is distinct from false then return jsonb_build_object('ok', false, 'reason', 'anon'); end if;

  -- Kod: to'liq uid (32 hex) yoki eski ulashish rasmlaridagi 8 belgili boshi
  if length(k) = 32 then
    select id, created_at into by_id, by_created from auth.users where replace(id::text, '-', '') = k;
  elsif length(k) = 8 then
    select count(*) into matches from auth.users where left(replace(id::text, '-', ''), 8) = k;
    if matches = 1 then
      select id, created_at into by_id, by_created from auth.users where left(replace(id::text, '-', ''), 8) = k;
    end if;
  end if;
  if by_id is null then return jsonb_build_object('ok', false, 'reason', 'unknown_code'); end if;
  if by_id = me then return jsonb_build_object('ok', false, 'reason', 'self'); end if;
  -- Faqat yangi foydalanuvchilar: taklif qilgandan keyin va oxirgi 30 kun ichida ochilgan hisob
  if me_created <= by_created or me_created < now() - interval '30 days' then
    return jsonb_build_object('ok', false, 'reason', 'not_new');
  end if;

  perform pg_advisory_xact_lock(hashtext('wd_ref:' || by_id::text));
  insert into wd_referrals(referrer, invitee, tg_chat, days, source)
    values (by_id, me, null, 0, 'web')
  on conflict (invitee) do nothing;
  if not found then return jsonb_build_object('ok', false, 'reason', 'already'); end if;

  select count(*) into n from wd_referrals where referrer = by_id;
  rewarded := n % 3 = 0 and n / 3 <= 10;
  if rewarded then
    insert into wd_pro(user_id, until, plan, updated_at)
      values (by_id, now() + interval '7 days', 'referral', now())
    on conflict (user_id) do update set until = greatest(wd_pro.until, now()) + interval '7 days', updated_at = now();
    update wd_referrals set days = 7 where invitee = me;
  end if;
  return jsonb_build_object('ok', true, 'count', n, 'rewarded', rewarded);
end $function$;

revoke all on function public.wd_ref_claim(text) from public, anon;
grant execute on function public.wd_ref_claim(text) to authenticated;

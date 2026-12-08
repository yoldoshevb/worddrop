-- Bir martalik tiklash: wd_events jurnalidagi jami XP va so'zlar holatdagidan ko'p bo'lgan
-- foydalanuvchilarda (holat bo'sh nusxa bilan yozib yuborilgan) XP va totalLearned jurnal bo'yicha qaytariladi.
-- SRS (so'zlar ro'yxati) jurnalda yo'q — uni faqat foydalanuvchining eski qurilmasi tiklay oladi.
-- Avval joriy holat wd_state_history ga 'restore' sababi bilan saqlanadi.
with ev as (
  select user_id, sum(xp_delta)::numeric exp, sum(words_delta)::numeric ew
  from public.wd_events where event_type = 'progress' group by 1
), tgt as (
  select s.user_id, ev.exp, ev.ew from public.wd_state s join ev using (user_id)
  where ev.exp > coalesce(public._num(s.state->>'xp'), 0) + 50
)
insert into public.wd_state_history(user_id, state, saved_at, reason)
select s.user_id, s.state, s.saved_at, 'restore' from public.wd_state s join tgt using (user_id);

with ev as (
  select user_id, sum(xp_delta)::numeric exp, sum(words_delta)::numeric ew
  from public.wd_events where event_type = 'progress' group by 1
)
update public.wd_state s set
  state = s.state
    || jsonb_build_object('xp', greatest(coalesce(public._num(s.state->>'xp'), 0), ev.exp))
    || jsonb_build_object('totalLearned', greatest(coalesce(public._num(s.state->>'totalLearned'), 0), ev.ew))
    || jsonb_build_object('savedAt', (extract(epoch from now()) * 1000)::bigint),
  saved_at = (extract(epoch from now()) * 1000)::bigint,
  updated_at = now()
from ev
where ev.user_id = s.user_id and ev.exp > coalesce(public._num(s.state->>'xp'), 0) + 50;

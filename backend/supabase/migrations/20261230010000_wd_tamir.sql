-- Vaqtinchalik yopilish (docs/TAMIR.md). Bu fayl hech narsani yopmaydi: faqat kalitni tayyorlaydi (holat: o'chiq).
--   Yoqish:   select public.wd_tamir_set(true);          -- 14 kunga; boshqa muddat: wd_tamir_set(true, 10)
--   O'chirish: select public.wd_tamir_set(false);
-- Holat wd_tg_kv `tamir` qatorida, bot ham shu yerdan o'qiydi. Muddat tugaganda sayt o'zi ochilmaydi: egasi ochadi.

-- 1) Sayt o'qiydigan holat: faqat ko'rsatish mumkin bo'lgan maydonlar
create or replace function public.wd_tamir() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'on', coalesce((v->>'on')::boolean, false),
    'lib', coalesce(v->>'lib', 'https://kutubxona.worddrop.uz'),
    'until', v->'until',
    'davr', coalesce(v->'tarix', '[]'::jsonb)
            || case when coalesce((v->>'on')::boolean, false) then jsonb_build_array(jsonb_build_array(v->'since', null)) else '[]'::jsonb end)
  from (select coalesce((select val from public.wd_tg_kv where key = 'tamir'), '{}'::jsonb) as v) s;
$$;
revoke all on function public.wd_tamir() from public;
grant execute on function public.wd_tamir() to anon, authenticated, service_role;

-- 2) Kalit. Faqat SQL (postgres) va service_role ishlatadi.
--    Pro: yoqilgan payt Pro bo'lganlarga (`kim`) yopiq turadigan vaqt darhol qo'shiladi, o'chirilganda haqiqiy vaqtga to'g'rilanadi.
--    `pro` — hozirgacha qo'shilgan soniya, shuning uchun qayta yoqish yoki qayta o'chirish kunlarni ikki marta qo'shmaydi.
create or replace function public.wd_tamir_set(yoq boolean, kun int default 14) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v jsonb; s timestamptz; ochiq boolean; kerak numeric; kim jsonb; n int := 0;
begin
  if yoq and (kun is null or kun < 1 or kun > 60) then raise exception 'kun 1 dan 60 gacha'; end if;
  insert into public.wd_tg_kv(key, val) values ('tamir', '{"on":false}'::jsonb) on conflict (key) do nothing;
  select val into v from public.wd_tg_kv where key = 'tamir' for update;
  ochiq := not coalesce((v->>'on')::boolean, false);
  if ochiq and not yoq then return public.wd_tamir(); end if;                -- allaqachon ochiq
  s := case when ochiq then now() else (v->>'since')::timestamptz end;
  kim := case when ochiq then (select coalesce(jsonb_agg(user_id), '[]'::jsonb) from public.wd_pro where until > now()) else coalesce(v->'kim', '[]'::jsonb) end;
  kerak := case when yoq then kun * 86400 else extract(epoch from now() - s) end;
  update public.wd_pro set until = until + make_interval(secs => (kerak - case when ochiq then 0 else coalesce((v->>'pro')::numeric, 0) end)::double precision), updated_at = now()
    where user_id in (select x::uuid from jsonb_array_elements_text(kim) x);
  get diagnostics n = row_count;
  if yoq then
    v := v || jsonb_build_object('on', true, 'since', s, 'until', s + make_interval(days => kun), 'pro', kerak, 'kim', kim);
  else
    v := (v - 'since' - 'until' - 'pro' - 'kim') || jsonb_build_object('on', false, 'tarix', coalesce(v->'tarix', '[]'::jsonb) || jsonb_build_array(jsonb_build_array(s, now())));
  end if;
  update public.wd_tg_kv set val = v, updated_at = now() where key = 'tamir';
  return public.wd_tamir() || jsonb_build_object('pro', n);
end $$;
revoke all on function public.wd_tamir_set(boolean, int) from public, anon, authenticated;
grant execute on function public.wd_tamir_set(boolean, int) to service_role;

-- 3) Berilgan oraliqda sayt necha soniya yopiq turgan
create or replace function public.wd_tamir_overlap(a timestamptz, b timestamptz) returns interval
language sql stable security definer set search_path = '' as $$
  select coalesce(sum(least(b, coalesce((d->>1)::timestamptz, now())) - greatest(a, (d->>0)::timestamptz)), interval '0')
  from jsonb_array_elements(public.wd_tamir()->'davr') d
  where least(b, coalesce((d->>1)::timestamptz, now())) > greatest(a, (d->>0)::timestamptz);
$$;
revoke all on function public.wd_tamir_overlap(timestamptz, timestamptz) from public, anon, authenticated;
grant execute on function public.wd_tamir_overlap(timestamptz, timestamptz) to service_role;

-- 4) Haftalik liga hisoblari: hech kim kira olmagan hafta uchun jarima bo'lmasin.
--    Oxirgi 7 kunning 3 kunidan ko'pi yopiq bo'lsa, hafta yakuni o'tkazib yuboriladi. Funksiyalarning o'zi o'zgarmaydi.
do $$
declare r record;
begin
  if to_regnamespace('cron') is null then return; end if;
  for r in select jobid, jobname from cron.job where jobname in ('jm-week-close', 'jm-arena-week') loop
    perform cron.alter_job(r.jobid, command := format(
      'select public.%I() where public.wd_tamir_overlap(now() - interval ''7 days'', now()) < interval ''3 days'';',
      case r.jobname when 'jm-week-close' then 'jm_close_week' else 'jm_arena_week' end));
  end loop;
end $$;

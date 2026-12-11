-- Kunlik so'z o'yini: har kecha yangi so'zni oldindan tanlab qo'yish.
--
-- Hozir so'z faqat kimdir o'yinni ochganda (wd_daily_state / wd_daily_guess)
-- wd_daily_word() orqali tanlanadi. Bu job yarim tundan keyin (Toshkent,
-- UTC+5) o'sha kun uchun so'zni o'zi tanlab, wd_daily_words ga yozadi.
-- Tanlash qoidasi o'zgarmaydi: 5 harfli, A2–B1–B2, tasdiqlangan so'z,
-- 365 kun ichida takrorlanmaydi. wd_daily_word() bir kun uchun ikkinchi marta
-- chaqirilsa mavjud so'zni qaytaradi, shuning uchun job xavfsiz takrorlanadi.
--
-- 19:01 UTC = 00:01 Toshkent.

select cron.unschedule('wd-daily-word') where exists (select 1 from cron.job where jobname = 'wd-daily-word');
select cron.schedule('wd-daily-word', '1 19 * * *', $cron$
  select public.wd_daily_word(public.wd_daily_today());
$cron$);

-- Bugungi kun uchun ham darhol to'ldirib qo'yamiz.
select public.wd_daily_word(public.wd_daily_today());

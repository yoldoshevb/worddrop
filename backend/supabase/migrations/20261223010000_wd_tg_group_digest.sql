-- Guruhlarga ertalabki dayjest (08:00 Toshkent): har guruh uchun yoqish/o'chirish va ob-havo hududi.
-- Funksiyalardan OLDIN qo'llanadi (tg-bot shu ustunlarni o'qiydi). Qayta ishga tushirsa ham xavfsiz.
alter table public.wd_tg_groups
  add column if not exists digest boolean not null default true,
  add column if not exists region text    not null default 'toshkent';

-- «Adabiyot»: avtomatik tarjima uchun asar bo'yicha qo'llanma (atamalar, qoidalar, bob izohlari).
-- Katalog so'roviga kirmaydi; faqat lit-tr o'qiydi.
alter table public.wd_lit_works add column if not exists tr jsonb;

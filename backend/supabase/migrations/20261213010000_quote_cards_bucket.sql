-- Iqtibos rasmlari: Telegram hikoyasi (shareToStory) va Mini App ichida yuklab olish uchun ochiq havola.
-- Faqat lit-share funksiyasi (service role) yozadi; foydalanuvchilar uchun yozish siyosati yo'q.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('quote-cards', 'quote-cards', true, 8388608, array['image/png','image/jpeg'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

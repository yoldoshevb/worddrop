-- SATScholar «Daftar»: o'quvchining shaxsiy matematika yozuvlari (formula, misol, grafik, 3D, jadval, chizma, masala).
-- Brauzerda (IndexedDB) offline ishlaydi; hisobga kirilganda shu jadval bilan sinxronlanadi.
--   rev        — mijoz o'zgartirgan vaqt (ms); ikki qurilma to'qnashsa kattasi yutadi (last-write-wins).
--   updated_at — server vaqti (trigger qo'yadi); mijoz «oxirgi tortib olishdan beri o'zgarganlar»ni shu bo'yicha so'raydi.
--   deleted    — o'chirilgan yozuv boshqa qurilmalarga ham yetib borishi uchun qator saqlanadi.
create table if not exists public.sat_notes (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  rev bigint not null check (rev > 0),
  deleted boolean not null default false,
  data jsonb not null default '{}'::jsonb check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 600000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists sat_notes_user_upd_idx on public.sat_notes (user_id, updated_at);

create or replace function public.sat_notes_touch() returns trigger language plpgsql set search_path = public as $$
begin
  new.updated_at := now();
  if tg_op = 'UPDATE' then
    new.user_id := old.user_id;            -- yozuv egasini almashtirib bo'lmaydi
    if new.rev < old.rev then return null; -- eskiroq nusxa yangisini bosib ketmasin
    end if;
  end if;
  return new;
end $$;
drop trigger if exists sat_notes_touch on public.sat_notes;
create trigger sat_notes_touch before insert or update on public.sat_notes for each row execute function public.sat_notes_touch();

alter table public.sat_notes enable row level security;
drop policy if exists sat_notes_own_select on public.sat_notes;
drop policy if exists sat_notes_own_insert on public.sat_notes;
drop policy if exists sat_notes_own_update on public.sat_notes;
create policy sat_notes_own_select on public.sat_notes for select to authenticated using (user_id = auth.uid());
create policy sat_notes_own_insert on public.sat_notes for insert to authenticated with check (user_id = auth.uid());
create policy sat_notes_own_update on public.sat_notes for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
-- DELETE yo'q: o'chirish = deleted:true (boshqa qurilmalar ham bilsin)
grant select, insert, update on public.sat_notes to authenticated;

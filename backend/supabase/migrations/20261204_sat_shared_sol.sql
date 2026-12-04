-- Chizma: yechim (Mentor yoki muallif yozgan). Test'da faqat javob berilgandan keyin (sat_share_answer), oddiy turda sat_share_get bilan qaytadi.
-- (Supabase'ga MCP orqali qo'llangan: sat_shared_solution, sat_shared_get_plain_sol)
alter table public.sat_shared add column if not exists sol text check (sol is null or length(sol) <= 6000);
-- sat_share_create(p_kind, p_data, p_correct, p_sol) — eski 3 argumentli versiya o'chirildi.

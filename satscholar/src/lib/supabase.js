// Supabase mijozi — WordDrop bilan bitta loyiha, bitta hisob. Ochiq (publishable) kalit brauzerda bo'lishi normal.
import { createClient } from '@supabase/supabase-js';
export const SB_URL = 'https://jgeycbyaoiybpudakgmk.supabase.co';
export const SB_KEY = 'sb_publishable_b_6vafUIGzOO9xJmFv2t9g_sQD3kQ1J';
let client = null;
export function sb() {
  if (!client) client = createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'satscholar-auth' } });
  return client;
}
export async function currentUser() { const { data } = await sb().auth.getUser(); return data?.user ?? null; }
export function displayName(u) {
  if (!u) return '';
  const m = u.user_metadata || {};
  return m.full_name || m.name || (u.email && !u.email.endsWith('@tg.worddrop-app.uz') ? u.email.split('@')[0] : 'Scholar');
}

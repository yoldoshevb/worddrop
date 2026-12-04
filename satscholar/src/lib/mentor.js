// Mentor — SATScholar'ning AI maslahatchisi (backend: sat-api funksiyasi). Nomni shu yerda va sat-api'da almashtirish kifoya.
import { sb, SB_URL, SB_KEY } from './supabase.js';
export const MENTOR = 'Mentor';
export async function askMentor(payload) {
  let token = SB_KEY;
  try { const { data } = await sb().auth.getSession(); if (data?.session?.access_token) token = data.session.access_token; } catch (e) {}
  const r = await fetch(`${SB_URL}/functions/v1/sat-api`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SB_KEY, Authorization: `Bearer ${token}` }, body: JSON.stringify(Object.assign({ action: 'mentor' }, payload)) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.msg || `${MENTOR} hozir javob bera olmadi. Birozdan keyin qayta urinib ko'ring.`);
  return d;
}

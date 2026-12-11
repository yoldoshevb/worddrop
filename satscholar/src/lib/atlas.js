// Formula atlasi: darslardagi har bir bo'lim (qoida, formula, rasm) va har darsning qisqa xulosasi
// alohida «sahifa» bo'lib qidiriladi. Manba — WDLearn (sat-core darslari), shuning uchun darslar yangilansa atlas ham yangilanadi.
export function atlasDocs(L) {
  if (!L || !L.LESSONS) return [];
  const docs = [];
  for (const l of L.LESSONS) {
    const u = L.unit(l.u), tr = L.track(l);
    (l.s || []).forEach((s, i) => {
      const flat = (x) => (Array.isArray(x) ? x.map((y) => (Array.isArray(y) ? y.join(' ') : typeof y === 'string' ? y : '')).join(' ') : '');
      const vtxt = s.v ? [typeof s.v.f === 'string' ? s.v.f : '', flat(s.v.exprs), flat(s.v.rows), flat(s.v.head)].join(' ') : '';
      docs.push({ id: `a:${l.id}:${i}`, kind: 'atlas', title: s.h, text: `${s.p || ''} ${vtxt}`, tags: [l.t, l.en || ''], extra: `${u ? u.t : ''} ${l.skill || ''}`, lesson: l.id, ltitle: l.t, unit: l.u, tr, sec: i });
    });
    const sum = [...(l.sum || []), ...(l.trap || []).map((t) => (Array.isArray(t) ? `Tuzoq: ${t[0]} — ${t[1]}` : t)), ...(l.tip || [])];
    if (sum.length) docs.push({ id: `a:${l.id}:sum`, kind: 'atlas', title: `${l.t}: qisqa xulosa`, text: sum.join(' '), tags: [l.en || ''], extra: u ? u.t : '', lesson: l.id, ltitle: l.t, unit: l.u, tr, sec: 'sum' });
  }
  return docs;
}
// Atlas sahifasining mazmuni (ko'rsatish va daftarga nusxa olish uchun)
export function atlasPage(L, id) {
  const [, lid, sec] = String(id).split(':');
  const l = L && L.get(lid); if (!l) return null;
  if (sec === 'sum') return { l, title: `${l.t}: qisqa xulosa`, sum: l.sum || [], trap: l.trap || [], tip: l.tip || [] };
  const s = (l.s || [])[+sec]; if (!s) return null;
  return { l, title: s.h, p: s.p, v: s.v };
}

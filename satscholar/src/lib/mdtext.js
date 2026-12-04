// Mentor javoblari uchun yengil markdown: xatboshilar, raqamlangan va oddiy ro'yxatlar (raqamlar saqlanadi),
// $$…$$ alohida formula (ro'yxat ichida ham), qator ichida $…$ va **qalin** (M.md orqali, KaTeX bilan).
// Matn hech qachon qisqartirilmaydi.
export function richText(M, src) {
  const lines = String(src || '').replace(/\r/g, '').split('\n');
  const out = []; let list = null, para = [];
  const flushP = () => { if (para.length) { out.push(`<p>${M.md(para.join(' '))}</p>`); para = []; } };
  const flushL = () => { if (list) { out.push(`<${list.t}${list.t === 'ol' && list.start > 1 ? ` start="${list.start}"` : ''}>${list.items.map((i) => `<li>${M.md(i.text)}${i.extra}</li>`).join('')}</${list.t}>`); list = null; } };
  for (let i = 0; i < lines.length; i++) {
    let l = lines[i].trim();
    if (!l) { flushP(); if (list && i + 1 < lines.length && /^(\d+[.)]|[-*•])\s/.test(lines[i + 1].trim())) continue; flushL(); continue; }
    if (l.startsWith('$$')) {
      let f = l; while (!/\$\$\s*$/.test(f.slice(2)) && i + 1 < lines.length) f += ' ' + lines[++i].trim();
      const html = `<div class="rt-m">${M.tx(f.replace(/^\$\$|\$\$$/g, '').trim(), true)}</div>`;
      flushP();
      if (list) list.items[list.items.length - 1].extra += html; else out.push(html);
      continue;
    }
    l = l.replace(/^#{1,6}\s+(.*)$/, '**$1**');
    const ol = l.match(/^(\d+)[.)]\s+(.*)$/), ul = l.match(/^[-*•]\s+(.*)$/);
    if (ol || ul) {
      flushP(); const t = ol ? 'ol' : 'ul';
      if (!list || list.t !== t) { flushL(); list = { t, items: [], start: ol ? +ol[1] : 1 }; }
      list.items.push({ text: ol ? ol[2] : ul[1], extra: '' }); continue;
    }
    if (list && list.items.length && !para.length) { list.items[list.items.length - 1].text += ' ' + l; continue; }
    flushL(); para.push(l);
  }
  flushP(); flushL();
  return out.join('');
}

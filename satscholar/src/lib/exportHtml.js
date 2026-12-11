// Daftar yozuvini bitta mustaqil HTML faylga aylantirish.
// Faylda hammasi ichida: formulalar (KaTeX, shriftlari bilan), 2D/3D grafiklar (jonli — aylantiriladi/suriladi,
// JavaScript o'chiq bo'lsa ham rasm nusxasi ko'rinadi), masalalar (variant tanlash, tekshirish, yechim).
// Internetsiz ochiladi, hech qanday tashqi manzilga murojaat qilmaydi.
import CSS from '../export/export.css?raw';
import { noteHtml, bare } from '../components/daftar/Blocks.jsx';
import { COLORS } from '../components/plot/GraphLab.jsx';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const safeJs = (js) => js.replace(/<\/script/gi, '<\\/script');
const KATEX = '/vendor/katex-0.19.1/';

async function text(url) { const r = await fetch(url); if (!r.ok) throw new Error(url); return r.text(); }
async function b64(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(url);
  const buf = new Uint8Array(await r.arrayBuffer()); let s = '';
  for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return btoa(s);
}
// KaTeX CSS: faqat woff2 shriftlar, base64 ko'rinishida ichiga
async function katexCss() {
  let css = await text(KATEX + 'katex.min.css');
  const fonts = [...new Set([...css.matchAll(/url\((fonts\/[^)]+\.woff2)\)/g)].map((m) => m[1]))];
  const data = {};
  await Promise.all(fonts.map(async (f) => { try { data[f] = await b64(KATEX + f); } catch (e) {} }));
  css = css.replace(/src:([^;}]+)/g, (m, list) => {
    const w2 = list.match(/url\((fonts\/[^)]+\.woff2)\)/);
    return w2 && data[w2[1]] ? `src:url(data:font/woff2;base64,${data[w2[1]]}) format("woff2")` : m;
  });
  return css;
}

export async function exportHtml({ note, paper, M }) {
  const d = note.data;
  const [kcss, kjs, man, viewer] = await Promise.all([
    katexCss(), text(KATEX + 'katex.min.js'), fetch('/core/manifest.json', { cache: 'no-cache' }).then((r) => r.json()), text('/export/viewer.js'),
  ]);
  const calc = await text('/core/' + man.satcalc);

  const parts = [];
  for (const b of d.blocks) {
    const sec = paper.querySelector('#bk-' + CSS_ID(b.id));
    if (b.t === 'graph') {
      let img = '';
      try { const c = sec && (sec.querySelector('canvas.p3-gl') || sec.querySelector('.gl-2d-c canvas')); if (c) img = c.toDataURL('image/png'); } catch (e) {}
      const rows = (b.rows || []).filter((r) => r.tex && !r.off);
      const cfg = { rows: b.rows || [], params: b.params || {}, L: b.L || 3, h: 460 };
      parts.push(`<section class="bk"><div class="xg" data-graph="${esc(JSON.stringify(cfg))}">
<div class="xg-f">${rows.map((r, i) => `<span><i style="background:${esc(r.color || COLORS[i % COLORS.length])}"></i>${M.tx(bare(r.tex), false)}</span>`).join('')}</div>
<div class="xg-live"></div>${img ? `<img class="xg-img" src="${img}" alt="Grafik">` : ''}
<p class="xg-hint">Grafikni barmoq yoki sichqoncha bilan aylantiring va kattalashtiring.</p></div></section>`);
      continue;
    }
    if (b.t === 'prob') {
      const L = 'ABCDE';
      parts.push(`<section class="bk"><div class="xp" data-prob data-ans="${esc(String(b.ans || '').replace(/\\text\{|\}/g, ''))}">
${b.q ? `<div class="xp-q nb-text">${noteHtml(M, b.q)}</div>` : ''}
${(b.opts || []).length ? `<ol class="xp-os">${b.opts.map((o, i) => `<li><button type="button" class="xp-o"><b>${L[i]}</b><span>${M.tx(bare(o), false)}</span></button></li>`).join('')}</ol>` : ''}
${b.ans || b.sol ? `<button type="button" class="xp-go">Javob va yechimni ko'rish</button><div class="xp-sol" hidden>${b.ans ? `<p><b>Javob:</b> ${/^\s*[A-E]\s*$/.test(bare(b.ans)) ? `<b>${esc(bare(b.ans).trim())}</b>` : M.tx(bare(b.ans), false)}</p>` : ''}${b.sol ? `<div class="nb-text">${noteHtml(M, b.sol)}</div>` : ''}</div>` : ''}
</div></section>`);
      continue;
    }
    if (!sec) continue;
    const c = sec.cloneNode(true);
    c.querySelectorAll('.no-export,.bk-tools,.nb-ph').forEach((e) => e.remove());
    c.removeAttribute('id'); c.className = 'bk';
    if (c.textContent.trim() || c.querySelector('svg,img,.katex')) parts.push(c.outerHTML);
  }

  const title = d.title || 'Daftar yozuvi';
  const now = new Date(), OY = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const date = `${now.getDate()}-${OY[now.getMonth()]}, ${now.getFullYear()}`;
  const html = `<!DOCTYPE html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="generator" content="SATScholar Daftar"><title>${esc(title)}</title>
<style>${kcss}</style><style>${CSS}</style></head>
<body><main class="ex">
<p class="ex-k">SATScholar · Daftar</p>
<h1 class="ex-t">${esc(title)}</h1>
${(d.tags || []).length ? `<ul class="ex-tags">${d.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
${parts.join('\n')}
</main>
<footer class="ex-foot">${esc(date)} · sat.worddrop.uz/daftar · internetsiz ishlaydi</footer>
<script>${safeJs(kjs)}</script>
<script>window.SAT_VENDOR_BASE='';${safeJs(calc)}</script>
<script>${safeJs(viewer)}</script>
</body></html>`;
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = title.replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 60) + '.html';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return blob.size;
}
function CSS_ID(id) { return window.CSS && window.CSS.escape ? window.CSS.escape(id) : id; }

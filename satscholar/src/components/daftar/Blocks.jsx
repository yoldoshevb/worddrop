import { useRef, useState } from 'preact/hooks';
import { richText } from '../../lib/mdtext.js';
import { bid } from '../../lib/notes.js';
import GraphLab, { MathField } from '../plot/GraphLab.jsx';
import { DrawView, DrawEdit } from './Draw.jsx';

/* Daftar bloklari. Har blok o'z joyida tahrirlanadi (bosilganda), qolganlari ko'rinish holatida turadi.
   Matematika hamma joyda LaTeX: formula va jadval kataklari MathLive'da yoziladi, matndagi $…$ KaTeX bilan chiqadi. */

export const KINDS = [
  { t: 'text', l: 'Matn', d: 'Sarlavha, izoh, ichida formula', tex: '\\text{Aa}+\\sqrt{x}' },
  { t: 'tex', l: 'Formula', d: 'Katta formula, vizual yoziladi', tex: '\\frac{a}{b}' },
  { t: 'graph', l: 'Grafik', d: '2D va 3D: istalgan formula', tex: 'z=f(x,y)' },
  { t: 'table', l: 'Jadval', d: 'Har katak — formula', tex: 'x_i\\;|\\;y_i' },
  { t: 'prob', l: 'Masala', d: 'Savol, javob, yechim', tex: 'x=\\,?' },
  { t: 'draw', l: 'Chizma', d: 'Qo\'lda chizish', tex: '\\triangle ABC' },
];
const C0 = ['#5B3DF5', '#E5484D', '#0F8A55', '#E07A12'];
export function newBlock(t) {
  const id = bid();
  if (t === 'tex') return { id, t, tex: '', cap: '' };
  if (t === 'graph') return { id, t, rows: [{ id: bid(), tex: '', color: C0[0] }], params: {}, L: 3 };
  if (t === 'table') return { id, t, head: ['x', 'y'], rows: [['', ''], ['', ''], ['', '']] };
  if (t === 'draw') return { id, t, paths: [], grid: true, h: 300 };
  if (t === 'prob') return { id, t, q: '', opts: [], ans: '', sol: '' };
  return { id, t: 'text', md: '' };
}
// eski (1-versiya) grafik bloklarini yangisiga o'tkazish
const latexish = (s) => String(s || '').replace(/\*/g, '\\cdot ').replace(/sqrt\(/g, '\\sqrt(').replace(/\b(sin|cos|tan|ln|log|exp)\(/g, '\\$1(').replace(/\bpi\b/g, '\\pi ');
export function upgrade(b) {
  if (b.t === 'surf') return { id: b.id, t: 'graph', rows: [{ id: bid(), tex: 'z=' + latexish(b.expr), color: C0[0] }], params: {}, L: Math.max(Math.abs((b.xr || [])[0] || 2), Math.abs((b.xr || [])[1] || 2)) };
  if (b.t === 'graph' && !b.rows) return { id: b.id, t: 'graph', rows: (b.exprs || []).filter((e) => typeof e === 'string').map((e, i) => ({ id: bid(), tex: latexish(e), color: C0[i % 4] })), params: {}, L: 5 };
  return b;
}

/* ───────── matn ─────────
   Boshqa joydan (ChatGPT, Word, Overleaf) ko'chirilgan matnda formula \( … \), \[ … \], $$ … $$ yoki
   \begin{equation} … \end{equation} ko'rinishida keladi — hammasi bir xil LaTeX ko'rinishiga keltiriladi. */
export function normMath(src) {
  let s = String(src || '').replace(/\r/g, '');
  s = s.replace(/\\[ \t]*\n[ \t]*([(\[])/g, '\\$1');          // qatorga bo'linib qolgan \( yoki \[
  s = s.replace(/\\begin\{(equation|align|gather|displaymath)\*?\}([\s\S]*?)\\end\{\1\*?\}/g, (m, env, body) => `\n$$${env === 'align' ? `\\begin{aligned}${body}\\end{aligned}` : body.trim()}$$\n`);
  s = s.replace(/\\\[([\s\S]+?)\\\]/g, (m, f) => `\n$$${f.replace(/\s*\n\s*/g, ' ').trim()}$$\n`);
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (m, f, i, all) => { const before = all.slice(0, i), alone = /(^|\n)\s*$/.test(before); return alone ? m : `\n$$${f.trim()}$$\n`; });
  s = s.replace(/\\\(([\s\S]+?)\\\)/g, (m, f) => `$${f.replace(/\s*\n\s*/g, ' ').trim()}$`);
  // **… $x$ …** — qalin matn ichidagi formula ham qalin bo'lsin (aks holda yulduzchalar ko'rinib qoladi)
  s = s.split('\n').map((line) => {
    const parts = line.split('**');
    if (parts.length < 3 || !line.includes('$')) return line;
    return parts.map((p, i) => {
      if (i % 2 === 0 || i === parts.length - 1 && parts.length % 2 === 0) return i % 2 ? '**' + p : p;   // juftsiz ** — o'z holicha
      if (!p.includes('$')) return `**${p}**`;
      return p.split(/(\$[^$]+\$)/).map((q) => {
        if (/^\$[^$]+\$$/.test(q)) return `$\\boldsymbol{${q.slice(1, -1)}}$`;
        const t = q.match(/^(\s*)([\s\S]*?)(\s*)$/); return t[2] ? `${t[1]}**${t[2]}**${t[3]}` : q;
      }).join('');
    }).join('');
  }).join('\n');
  return s.replace(/\n{3,}/g, '\n\n');
}
// M.tx uchun: atrofidagi $ … $, \( … \), \[ … \] olib tashlanadi
export const bare = (t) => String(t || '').trim().replace(/^\$\$?([\s\S]*?)\$?\$$/, '$1').replace(/^\\[(\[]([\s\S]*?)\\[)\]]$/, '$1').trim();
export function noteHtml(M, src) {
  const lines = normMath(src).split('\n'), out = []; let buf = [];
  const flush = () => { if (buf.length) { out.push(richText(M, buf.join('\n'))); buf = []; } };
  for (const l of lines) {
    const h = l.match(/^(#{1,3})\s+(.*)$/), tip = l.match(/^>\s?(.*)$/);
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(l)) { flush(); out.push('<hr class="nb-hr">'); }
    else if (h) { flush(); out.push(`<h${h[1].length + 2} class="nb-h">${M.md(h[2])}</h${h[1].length + 2}>`); }
    else if (tip) { flush(); out.push(`<div class="nb-tip">${M.md(tip[1])}</div>`); }
    else buf.push(l);
  }
  flush();
  return out.join('');
}
function insertAt(el, set, ins, caret) {
  if (!el) { set(ins); return; }
  const a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a, v = el.value;
  set(v.slice(0, a) + ins + v.slice(b));
  requestAnimationFrame(() => { el.focus(); const c = a + (caret == null ? ins.length : caret); el.setSelectionRange(c, c); });
}
const noBlur = (e) => e.preventDefault();
function TextEdit({ M, WDCalc, b, set }) {
  const ref = useRef(null), [fx, setFx] = useState(null);   // formula oynasi: { tex, display }
  const put = (md) => set({ md });
  const commit = () => { if (fx && fx.tex) insertAt(ref.current, put, fx.display ? `\n$$${fx.tex}$$\n` : `$${fx.tex}$`); setFx(null); };
  return (
    <div class="nb-te">
      <div class="nb-tbar" role="toolbar" aria-label="Matn asboblari">
        <button type="button" class="nb-tb main" onPointerDown={noBlur} onClick={() => setFx({ tex: '', display: false })}><span dangerouslySetInnerHTML={{ __html: M.tx('\\sqrt{x}', false) }} />Formula</button>
        <button type="button" class="nb-tb" onPointerDown={noBlur} onClick={() => setFx({ tex: '', display: true })}>Alohida qatorda</button>
        <span class="nb-tsep" />
        <button type="button" class="nb-tb" onPointerDown={noBlur} onClick={() => insertAt(ref.current, put, '\n# ', 3)}>Sarlavha</button>
        <button type="button" class="nb-tb" onPointerDown={noBlur} onClick={() => insertAt(ref.current, put, '\n> ', 3)}>Eslatma</button>
        <button type="button" class="nb-tb" onPointerDown={noBlur} onClick={() => insertAt(ref.current, put, '\n- ', 3)}>Ro'yxat</button>
        <button type="button" class="nb-tb" onPointerDown={noBlur} onClick={() => { const el = ref.current, a = el.selectionStart, z = el.selectionEnd, sel = el.value.slice(a, z) || 'muhim'; insertAt(el, put, `**${sel}**`); }}><b>Qalin</b></button>
      </div>
      {fx && (
        <div class="nb-fx">
          <p>{fx.display ? 'Alohida qatordagi formula' : 'Matn ichidagi formula'}</p>
          <MathField WDCalc={WDCalc} value={fx.tex} onInput={(t) => setFx((f) => ({ ...f, tex: t }))} label="Formula" autoFocus onEnter={commit} cls="big" />
          <div class="nb-fx-b">
            <button type="button" class="btn btn-primary" disabled={!fx.tex} onClick={commit}>Qo'yish</button>
            <button type="button" class="btn btn-ghost" onClick={() => setFx(null)}>Bekor qilish</button>
          </div>
        </div>
      )}
      <textarea ref={ref} class="nb-ta" rows={Math.min(16, Math.max(4, (b.md || '').split('\n').length + 1))} value={b.md} placeholder="Yozing… Formula qo'yish uchun yuqoridagi «Formula» tugmasi" onInput={(e) => put(e.currentTarget.value)} autoFocus />
      {b.md && <div class="nb-pv rt nb-text" dangerouslySetInnerHTML={{ __html: noteHtml(M, b.md) }} />}
    </div>
  );
}

/* ───────── formula ───────── */
function TexBlock({ M, WDCalc, b, set, active }) {
  if (!active) return (
    <figure class="nb-tex">
      <div class="nb-tex-f" dangerouslySetInnerHTML={{ __html: b.tex ? M.tx(bare(b.tex), true) : '' }} />
      {!b.tex && <p class="nb-ph">Formula yozish uchun bosing…</p>}
      {b.cap && <figcaption dangerouslySetInnerHTML={{ __html: M.md(normMath(b.cap).replace(/\n/g, ' ')) }} />}
    </figure>
  );
  return (
    <div class="nb-texe">
      <MathField WDCalc={WDCalc} value={b.tex} onInput={(t) => set({ tex: t })} label="Formula" autoFocus cls="big" />
      <input class="nb-in" value={b.cap} onInput={(e) => set({ cap: e.currentTarget.value })} placeholder="Izoh: qachon ishlatiladi, shartlari (formula — $…$)" aria-label="Formula izohi" />
    </div>
  );
}

/* ───────── jadval: har katak LaTeX ───────── */
const isWords = (s) => /^[\p{L}\s,.'ʻ’-]+$/u.test(s) && /\p{L}{3,}/u.test(s) && !/\\/.test(s);
const cellHtml = (M, s) => { const t = String(s || '').trim(); if (!t) return ''; if (/\$|\\\(/.test(t)) return M.md(normMath(t)); return isWords(t) ? M.md(t) : M.tx(bare(t), false); };
function TableView({ M, b }) {
  return (
    <div class="nb-tbl-w"><table class="nb-tbl">
      {b.head && b.head.some((h) => h) && <thead><tr>{b.head.map((h) => <th dangerouslySetInnerHTML={{ __html: cellHtml(M, h) }} />)}</tr></thead>}
      <tbody>{(b.rows || []).map((r) => <tr>{r.map((c) => <td dangerouslySetInnerHTML={{ __html: cellHtml(M, c) }} />)}</tr>)}</tbody>
    </table></div>
  );
}
function TableEdit({ WDCalc, b, set }) {
  const cols = Math.max(1, b.head.length);
  const setCell = (ri, ci, v) => set((cur) => ({ rows: cur.rows.map((r, i) => (i === ri ? r.map((c, j) => (j === ci ? v : c)) : r)) }));
  return (
    <div class="nb-tbe">
      <div class="nb-tbl-w"><table class="nb-tbl edit">
        <thead><tr>{b.head.map((h, ci) => <th key={'h' + ci}><MathField WDCalc={WDCalc} value={h} onInput={(v) => set((cur) => ({ head: cur.head.map((x, j) => (j === ci ? v : x)) }))} label={`${ci + 1}-ustun sarlavhasi`} /></th>)}</tr></thead>
        <tbody>{b.rows.map((r, ri) => <tr key={'r' + ri}>{r.map((c, ci) => <td key={ri + ':' + ci}><MathField WDCalc={WDCalc} value={c} onInput={(v) => setCell(ri, ci, v)} label={`${ri + 1}-qator, ${ci + 1}-ustun`} /></td>)}</tr>)}</tbody>
      </table></div>
      <div class="nb-chips">
        <button type="button" class="nb-chip" onClick={() => set({ rows: [...b.rows, Array(cols).fill('')] })}>+ Qator</button>
        <button type="button" class="nb-chip" onClick={() => set({ head: [...b.head, ''], rows: b.rows.map((r) => [...r, '']) })} disabled={cols >= 8}>+ Ustun</button>
        <button type="button" class="nb-chip" onClick={() => set({ rows: b.rows.slice(0, -1) })} disabled={b.rows.length <= 1}>− Qator</button>
        <button type="button" class="nb-chip" onClick={() => set({ head: b.head.slice(0, -1), rows: b.rows.map((r) => r.slice(0, -1)) })} disabled={cols <= 1}>− Ustun</button>
      </div>
    </div>
  );
}

/* ───────── masala ───────── */
const L = 'ABCDE';
function ProbView({ M, b }) {
  const [open, setOpen] = useState(false), [pick, setPick] = useState(null);
  const ai = b.opts && b.opts.length ? L.indexOf(String(b.ans || '').replace(/\\text\{|\}|\\mathrm\{/g, '').trim().toUpperCase()) : -1;
  return (
    <div class="nb-prob">
      {b.q ? <div class="nb-pq rt" dangerouslySetInnerHTML={{ __html: noteHtml(M, b.q) }} /> : <p class="nb-ph">Masala yozish uchun bosing…</p>}
      {b.opts && b.opts.length > 0 && <ol class="nb-po">{b.opts.map((o, i) => (
        <li><button type="button" class={(pick === i ? 'on' : '') + (open && i === ai ? ' ok' : '') + (open && pick === i && i !== ai ? ' bad' : '')} onClick={(e) => { e.stopPropagation(); setPick(i); }} aria-pressed={pick === i}>
          <b>{L[i]}</b><span dangerouslySetInnerHTML={{ __html: M.tx(bare(o), false) }} /></button></li>))}</ol>}
      {(b.ans || b.sol) && (open
        ? <div class="nb-psol" onClick={(e) => e.stopPropagation()}>{b.ans && <p><b>Javob:</b> {/^\s*[A-E]\s*$/.test(bare(b.ans)) ? <b>{bare(b.ans).trim()}</b> : <span dangerouslySetInnerHTML={{ __html: M.tx(bare(b.ans), false) }} />}</p>}{b.sol && <div class="rt" dangerouslySetInnerHTML={{ __html: noteHtml(M, b.sol) }} />}
          <button type="button" class="nb-link" onClick={() => setOpen(false)}>Yashirish</button></div>
        : <button type="button" class="nb-reveal" onClick={(e) => { e.stopPropagation(); setOpen(true); }}>{pick != null ? 'Tekshirish va yechim' : 'Javob va yechimni ko\'rish'}</button>)}
    </div>
  );
}
function ProbEdit({ WDCalc, b, set }) {
  return (
    <div class="nb-pe">
      <label class="nb-lab">Savol — formula $…$ ichida</label>
      <textarea class="nb-ta" rows={3} value={b.q} onInput={(e) => set({ q: e.currentTarget.value })} autoFocus />
      <label class="nb-lab">Variantlar (ixtiyoriy)</label>
      <div class="nb-opts">
        {(b.opts || []).map((o, i) => (
          <div class="nb-opt" key={'o' + i}><b>{L[i]}</b><MathField WDCalc={WDCalc} value={o} onInput={(v) => set((cur) => ({ opts: cur.opts.map((x, j) => (j === i ? v : x)) }))} label={`${L[i]} varianti`} />
            <button type="button" class="gl-x" onClick={() => set({ opts: b.opts.filter((_, j) => j !== i) })} aria-label="Variantni o'chirish"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button></div>))}
        {(b.opts || []).length < 5 && <button type="button" class="nb-chip" onClick={() => set({ opts: [...(b.opts || []), ''] })}>+ Variant</button>}
      </div>
      <label class="nb-lab">Javob {b.opts && b.opts.length ? '(harf yoki qiymat)' : ''}</label>
      <MathField WDCalc={WDCalc} value={b.ans} onInput={(v) => set({ ans: v })} label="Javob" />
      <label class="nb-lab">Yechim — formula $…$ ichida</label>
      <textarea class="nb-ta" rows={4} value={b.sol} onInput={(e) => set({ sol: e.currentTarget.value })} />
    </div>
  );
}

/* ───────── umumiy ─────────
   set(patch) yoki set(cur => patch): yozuv eng so'nggi holat ustiga qo'shadi */
export function Block({ M, WDCalc, b, set, active }) {
  if (b.t === 'graph') return <GraphLab M={M} WDCalc={WDCalc} rows={b.rows || []} setRows={(rows) => set({ rows })} params0={b.params || {}} setParams={(params) => set({ params })} L0={b.L || 3} setL={(L2) => set({ L: L2 })} height={460} compact />;
  if (b.t === 'tex') return <TexBlock M={M} WDCalc={WDCalc} b={b} set={set} active={active} />;
  if (b.t === 'table') return active ? <TableEdit WDCalc={WDCalc} b={b} set={set} /> : <TableView M={M} b={b} />;
  if (b.t === 'draw') return active ? <DrawEdit b={b} set={set} /> : <DrawView b={b} />;
  if (b.t === 'prob') return active ? <ProbEdit WDCalc={WDCalc} b={b} set={set} /> : <ProbView M={M} b={b} />;
  if (b.t === 'vis') return null;
  if (active) return <TextEdit M={M} WDCalc={WDCalc} b={b} set={set} />;
  return b.md ? <div class="rt nb-text" dangerouslySetInnerHTML={{ __html: noteHtml(M, b.md) }} /> : <p class="nb-ph">Yozish uchun bosing…</p>;
}
// Qidiruv uchun blokdan matn
export function blockText(b) {
  if (b.t === 'text') return b.md || '';
  if (b.t === 'tex') return `${b.tex || ''} ${b.cap || ''}`;
  if (b.t === 'graph') return (b.rows || []).map((r) => r.tex).join(' ') + ' grafik';
  if (b.t === 'surf') return 'z=' + (b.expr || '');
  if (b.t === 'table') return [...(b.head || []), ...(b.rows || []).flat()].join(' ');
  if (b.t === 'prob') return `${b.q || ''} ${(b.opts || []).join(' ')} ${b.sol || ''}`;
  return '';
}
// Karta uchun LaTeX ko'rinishi
export function previewTex(n) {
  for (const b of n.data.blocks) {
    if (b.t === 'tex' && b.tex) return b.tex;
    if (b.t === 'graph' && b.rows && b.rows.find((r) => r.tex)) return b.rows.find((r) => r.tex).tex;
    if (b.t === 'text' && b.md) { const m = normMath(b.md).match(/\$\$?([^$]+)\$\$?/); if (m) return m[1].trim(); }
  }
  return '';
}

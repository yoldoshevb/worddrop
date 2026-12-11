import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { useTouch } from './GridInput.jsx';

/* Rasmdan yordam uchun javob klaviaturasi: raqamlardan tashqari ildiz, π, daraja, kasr, oraliq (;), nisbat (:),
   qavslar va tengsizlik belgilari. Telefonda tizim klaviaturasi chiqmaydi (inputMode="none"), lekin kursor ishlaydi —
   belgi kursor turgan joyga qo'yiladi. Kompyuterda oddiy klaviatura bilan ham yoziladi, ustida belgilar qatori turadi. */

const DEL = 'del', OK = 'ok', SW = 'sw', ABC = 'abc';
const NUM = ['7', '8', '9', '/', DEL, '4', '5', '6', '×', '√', '1', '2', '3', '−', 'π', '0', '.', '(', ')', '+', SW, ';', ':', OK];
const SYM = ['x', 'y', '^', '√', 'π', '(', ')', '[', ']', ';', '<', '>', '≤', '≥', '=', '°', '∞', '±', '|', ',', SW, ABC, DEL, OK];
const STRIP = ['√', 'π', '^', '/', ';', ':', '(', ')', '[', ']', '≤', '≥', '∞', '°'];
const LABEL = { '/': 'Kasr chizig\'i', '×': 'Ko\'paytirish', '√': 'Ildiz', '−': 'Minus', 'π': 'Pi', '.': 'Nuqta', ';': 'Nuqtali vergul (oraliq)', ':': 'Nisbat', '^': 'Daraja', '≤': 'Kichik yoki teng', '≥': 'Katta yoki teng', '∞': 'Cheksizlik', '±': 'Plyus-minus', '°': 'Gradus', '|': 'Modul', [DEL]: 'O\'chirish', [SW]: 'Belgilar', [ABC]: 'Harfli klaviatura' };

/* Matnni KaTeX uchun LaTeX'ga: √(…) → \sqrt{…}, a/b → \frac{a}{b}, ^x → ^{x} */
function group(s, i) {               // s[i] dan boshlanuvchi bitta "bo'lak": (…), √…, son, harf yoki π
  if (s[i] === '(' || s[i] === '[') { let d = 0; for (let j = i; j < s.length; j++) { if ('(['.includes(s[j])) d++; if (')]'.includes(s[j]) && --d === 0) return j + 1; } return s.length; }
  if (s[i] === '√') return group(s, i + 1);
  const m = s.slice(i).match(/^(\d*\.?\d+|[a-zπ])/i); return m ? i + m[0].length : i + 1;
}
function tex(s) {
  let out = '', i = 0;
  const piece = (a) => {                    // bitta bo'lakni LaTeX'ga
    if (a[0] === '√') { const inner = a.slice(1); return `\\sqrt{${tex(inner[0] === '(' && inner.endsWith(')') ? inner.slice(1, -1) : inner)}}`; }
    if (a[0] === '(' && a.endsWith(')')) return `\\left(${tex(a.slice(1, -1))}\\right)`;
    return tex1(a);
  };
  while (i < s.length) {
    const j = group(s, i), a = s.slice(i, j);
    if (s[j] === '/' && j + 1 < s.length && !/[\s;]/.test(s[j + 1])) {
      const k = group(s, j + 1), b = s.slice(j + 1, k);
      const strip = (x) => (x[0] === '(' && x.endsWith(')') ? x.slice(1, -1) : x);
      out += `\\frac{${tex(strip(a))}}{${tex(strip(b))}}`; i = k; continue;
    }
    if (s[j] === '^' && j + 1 < s.length) {
      const k = group(s, j + 1), b = s.slice(j + 1, k);
      out += `${piece(a)}^{${tex(b[0] === '(' && b.endsWith(')') ? b.slice(1, -1) : b)}}`; i = k; continue;
    }
    out += a.length > 1 && '(√'.includes(a[0]) ? piece(a) : tex1(a); i = j;
  }
  return out;
}
function tex1(c) {
  return c.replace(/π/g, '\\pi ').replace(/×/g, '\\times ').replace(/−/g, '-').replace(/≤/g, '\\le ').replace(/≥/g, '\\ge ').replace(/∞/g, '\\infty ')
    .replace(/±/g, '\\pm ').replace(/°/g, '^{\\circ}').replace(/;/g, ';\\,').replace(/√/g, '\\sqrt{\\,}').replace(/\[/g, '[').replace(/\|/g, '|');
}
export const answerTex = (s) => { try { return tex(String(s || '').replace(/\s+/g, '')); } catch (e) { return ''; } };

export default function MathPad({ M, value, onChange, onSubmit, onText, busy }) {
  const touch = useTouch();
  const [layer, setLayer] = useState('num');
  const ref = useRef(null);
  const sel = useRef([0, 0]);
  const v = value || '';
  const pending = useRef(null);
  useEffect(() => { sel.current = [v.length, v.length]; }, []);
  // Kursor qiymat yangilangandan KEYIN qo'yiladi (aks holda Preact qiymatni yozganda kursor oxiriga ketadi)
  useLayoutEffect(() => {
    const el = ref.current, c = pending.current;
    if (el && c != null) { pending.current = null; try { el.setSelectionRange(c, c); } catch (e) {} }
  }, [v]);

  const remember = () => { const el = ref.current; if (el) sel.current = [el.selectionStart ?? v.length, el.selectionEnd ?? v.length]; };
  function put(next, caret) {
    onChange(next);
    sel.current = [caret, caret];
    pending.current = caret;
  }
  function press(k) {
    if (k === OK) return v.trim() && onSubmit();
    if (k === SW) return setLayer((l) => (l === 'num' ? 'sym' : 'num'));
    if (k === ABC) return onText();
    let [a, b] = sel.current; a = Math.min(a, v.length); b = Math.min(b, v.length);
    if (k === DEL) {
      if (a !== b) return put(v.slice(0, a) + v.slice(b), a);
      if (!a) return;
      // «√(» va «()» juftini birga o'chiramiz
      const two = v.slice(a - 2, a + 1);
      if (two === '√()') return put(v.slice(0, a - 2) + v.slice(a + 1), a - 2);
      if (v[a - 1] === '(' && v[a] === ')') return put(v.slice(0, a - 1) + v.slice(a + 1), a - 1);
      return put(v.slice(0, a - 1) + v.slice(b), a - 1);
    }
    if (v.length >= 60) return;
    const ins = k === '√' ? '√()' : k;
    const caret = a + (k === '√' ? 2 : ins.length);
    put(v.slice(0, a) + ins + v.slice(b), caret);
  }
  const keys = layer === 'num' ? NUM : SYM;
  const t = answerTex(v);
  return (
    <div class="mp">
      <div class="mp-row">
        <input ref={ref} class="mp-in" value={v} inputMode={touch ? 'none' : 'text'} placeholder="Javob" aria-label="Javob" autoComplete="off" autoCapitalize="off" spellcheck={false}
          onInput={(e) => { onChange(e.currentTarget.value.slice(0, 60)); remember(); }} onSelect={remember} onClick={remember} onKeyUp={remember}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (v.trim()) onSubmit(); } }} />
      </div>
      {v && t && /[√π/^≤≥∞°±]/.test(v) && <div class="mp-prev" aria-label="Javobning ko'rinishi" dangerouslySetInnerHTML={{ __html: M.tx(t, false) }} />}
      {touch
        ? (
          <div class="mp-pad" role="group" aria-label="Javob klaviaturasi">
            {keys.map((k) => (
              <button type="button" class={'mp-k' + (k === OK ? ' ok' : '') + (/^[0-9]$/.test(k) ? '' : ' fn') + (k === SW || k === ABC ? ' sw' : '')}
                disabled={k === OK && (busy || !v.trim())} onPointerDown={(e) => e.preventDefault()} onClick={() => press(k)} aria-label={k === OK ? 'Tekshirish' : LABEL[k] || k}>
                {k === DEL ? <svg viewBox="0 0 24 24"><path d="M9 5h11v14H9l-6-7z" /><path d="M12.5 9.5l5 5M17.5 9.5l-5 5" /></svg>
                  : k === OK ? 'Tekshirish' : k === SW ? (layer === 'num' ? 'f(x)' : '123') : k === ABC ? 'Abc' : k}
              </button>))}
          </div>)
        : (
          <div class="mp-strip" role="group" aria-label="Maxsus belgilar">
            {STRIP.map((k) => <button type="button" class="mp-s" onPointerDown={(e) => e.preventDefault()} onClick={() => { ref.current?.focus(); press(k); }} aria-label={LABEL[k] || k}>{k}</button>)}
          </div>)}
      <p class="mp-help">Masalan: <b>2√3</b>, <b>3π</b>, <b>3/4</b>, oraliq <b>[2;5)</b>, nuqta <b>(1;−3)</b>, nisbat <b>2:3</b>, <b>x≥4</b>.</p>
    </div>
  );
}

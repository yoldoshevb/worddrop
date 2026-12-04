import { useEffect, useState } from 'preact/hooks';

/* Javobni o'zi yoziladigan (grid-in) savollar uchun kiritish: telefonda o'z klaviaturamiz — raqamlar, kasr chizig'i (/),
   o'nli nuqta va minus. Tizim klaviaturasi chiqmaydi (unda / va − yo'q edi). Kompyuterda oddiy klaviatura ham ishlaydi. */
const KEYS = ['7', '8', '9', 'del', '4', '5', '6', '/', '1', '2', '3', '.', '-', '0', 'ok'];
const clean = (s) => String(s || '').replace(/−/g, '-').replace(/[^0-9./-]/g, '').slice(0, 8);

export function useTouch() {
  const [t, setT] = useState(false);
  useEffect(() => { try { setT(window.matchMedia('(pointer: coarse)').matches); } catch (e) {} }, []);
  return t;
}

export default function GridInput({ value, onChange, onSubmit, disabled, state, preview, submitLabel = 'Tekshirish' }) {
  const touch = useTouch();
  const v = value || '';
  function press(k) {
    if (disabled) return;
    if (k === 'del') return onChange(v.slice(0, -1));
    if (k === 'ok') return v && onSubmit && onSubmit();
    if (k === '-') return onChange(v.startsWith('-') ? v.slice(1) : '-' + v);
    if ((k === '/' && (v.includes('/') || !/\d$/.test(v))) || (k === '.' && /\.\d*$/.test(v.split('/').pop()))) return;
    onChange(clean(v + k));
  }
  return (
    <div class={'gi' + (state ? ' ' + state : '')}>
      <div class="gi-row">
        <input class="gi-in" value={v.replace(/-/g, '−')} disabled={disabled} readOnly={touch} inputMode={touch ? 'none' : 'decimal'} placeholder="Javob" aria-label="Javob"
          onInput={(e) => onChange(clean(e.currentTarget.value))} onKeyDown={(e) => { if (e.key === 'Enter' && v && onSubmit) onSubmit(); }} />
        {preview && <div class="gi-prev" aria-hidden="true">{preview}</div>}
      </div>
      {!disabled && touch && (
        <div class="gi-pad" role="group" aria-label="Javob klaviaturasi">
          {KEYS.map((k) => (
            <button type="button" class={'gi-k' + (k === 'ok' ? ' ok' : '') + (k === 'del' ? ' del' : '') + (/[0-9]/.test(k) ? '' : ' fn')} disabled={k === 'ok' && (!v || !onSubmit)} onClick={() => press(k)}
              aria-label={{ del: "O'chirish", ok: submitLabel, '/': 'Kasr chizig\'i', '.': 'Nuqta', '-': 'Minus' }[k] || k}>
              {k === 'del' ? <svg viewBox="0 0 24 24"><path d="M9 5h11v14H9l-6-7z" /><path d="M12.5 9.5l5 5M17.5 9.5l-5 5" /></svg> : k === 'ok' ? submitLabel : k === '-' ? '−' : k === '/' ? 'a/b' : k}
            </button>))}
        </div>
      )}
      <p class="gi-help">Butun son, o'nli kasr (0.75) yoki oddiy kasr (3/4). Kasr uchun <b>a/b</b>, manfiy son uchun <b>−</b>.</p>
    </div>
  );
}

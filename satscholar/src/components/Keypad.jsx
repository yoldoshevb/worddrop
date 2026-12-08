import { useState } from 'preact/hooks';
import { Tex } from './SolveGraph.jsx';

/* Yechuvchi uchun SAT klaviaturasi (MathLive'ning umumiy klaviaturasi o'rniga).
   Tugma: [kiritiladigan LaTeX, yorliq (TeX yoki 'T:matn'), sinf]. Buyruqlar: bs, left, right, go. */
const k = (ins, label, cls = '') => ({ ins, label: label ?? ins, cls });
const D = (d) => k(d, 'T:' + d, 'd');
const F = (n, ins) => k(ins || `\\${n}\\left(#0\\right)`, 'T:' + n, 'f');
const BS = { cmd: 'bs', cls: 'n', aria: "O'chirish" }, LEFT = { cmd: 'left', cls: 'n', aria: 'Chapga' }, RIGHT = { cmd: 'right', cls: 'n', aria: "O'ngga" }, GO = { cmd: 'go', cls: 'go', aria: 'Yechish' };
const LAYOUTS = {
  '123': [
    [k('x'), k('y'), k('#@^{2}', '\\square^{2}'), k('#@^{#?}', '\\square^{\\square}'), D('7'), D('8'), D('9'), k('\\frac{#@}{#?}', '\\frac{\\square}{\\square}', 'o'), BS],
    [k('(', 'T:('), k(')', 'T:)'), k('<', 'T:<'), k('>', 'T:>'), D('4'), D('5'), D('6'), k('\\times', 'T:×', 'o'), LEFT],
    [k('\\left|#0\\right|', '|\\square|'), k('\\sqrt{#0}', '\\sqrt{\\square}'), k('\\le'), k('\\ge'), D('1'), D('2'), D('3'), k('-', 'T:−', 'o'), RIGHT],
    [k('\\pi'), k('\\%', 'T:%'), k(';', 'T:;'), k(',', 'T:,'), D('0'), D('.'), k('=', 'T:=', 'o'), k('+', 'T:+', 'o'), GO],
  ],
  'f(x)': [
    [F('sin'), F('cos'), F('tan'), k('\\theta'), F('ln'), F('log'), k('e^{#?}', 'e^{\\square}'), k('\\sqrt[#?]{#0}', '\\sqrt[n]{\\square}'), BS],
    [k('a'), k('b'), k('c'), k('t'), k('z'), k('#@!', 'n!'), k('\\ne'), k('\\div', 'T:÷', 'o'), LEFT],
    [k('m'), k('n'), k('k'), k('r'), k('h'), k('[', 'T:['), k(']', 'T:]'), k('#@^{3}', '\\square^{3}'), RIGHT],
  ],
  abc: [
    'qwertyuiop'.split('').map((c) => k(c)),
    [...'asdfghjkl'.split('').map((c) => k(c)), BS],
    [...'zxcvbnm'.split('').map((c) => k(c)), LEFT, RIGHT, GO],
  ],
};
const IC = {
  bs: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 5H9l-6 7 6 7h12z" /><path d="M17 9l-6 6M11 9l6 6" /></svg>,
  left: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>,
  right: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>,
  go: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 5v7a3 3 0 0 1-3 3H5" /><path d="M9 11l-4 4 4 4" /></svg>,
  hide: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>,
};

export default function Keypad({ field, onGo, onHide }) {
  const [lay, setLay] = useState('123');
  const press = (key) => (e) => {
    e.preventDefault();   // fokus maydondan ketmasin
    const f = field(); if (!f) return;
    if (key.cmd === 'go') { onGo(); return; }
    if (key.cmd === 'bs') f.executeCommand('deleteBackward');
    else if (key.cmd === 'left') f.executeCommand('moveToPreviousChar');
    else if (key.cmd === 'right') f.executeCommand('moveToNextChar');
    else f.executeCommand(['insert', key.ins, { insertionMode: 'replaceSelection', selectionMode: 'placeholder', format: 'latex' }]);
    f.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const rows = LAYOUTS[lay];
  return (
    <div class="kp" role="group" aria-label="Matematik klaviatura">
      <div class="kp-top">
        {Object.keys(LAYOUTS).map((n) => <button class={n === lay ? 'on' : ''} aria-pressed={n === lay} onPointerDown={(e) => { e.preventDefault(); setLay(n); }}>{n}</button>)}
        <button class="kp-hide" aria-label="Klaviaturani yopish" onPointerDown={(e) => { e.preventDefault(); onHide(); }}>{IC.hide}</button>
      </div>
      <div class={'kp-grid' + (lay === 'abc' ? ' abc' : '')}>
        {rows.map((r) => r.map((key) => (
          <button class={'kp-k ' + key.cls} aria-label={key.aria || (key.label.startsWith('T:') ? key.label.slice(2) : key.ins)} onPointerDown={press(key)}>
            {key.cmd ? IC[key.cmd] : key.label.startsWith('T:') ? key.label.slice(2) : <Tex t={key.label} />}
          </button>
        )))}
      </div>
    </div>
  );
}

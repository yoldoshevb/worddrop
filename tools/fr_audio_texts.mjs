#!/usr/bin/env node
/* Fransuz tili rejimidagi barcha ovoz chiqariladigan matnlarni yig'adi → JSON ro'yxat.
   Ishlatish: node tools/fr_audio_texts.mjs > /tmp/fr_texts.json
   Har bir yozuv: {t: "kanonik matn", h: "xesh", v: "ovoz roli"}  (v: f — ayol, m — erkak)
   Kanonik matn va xesh fronted/fr-audio.v1.js dagi frKey() bilan aynan bir xil bo'lishi shart. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const F = (p) => path.join(ROOT, 'fronted', p);

export function canon(t) {
  return String(t || '').replace(/[’ʼ]/g, "'").replace(/\s*\/\s*/g, ', ').replace(/\s+/g, ' ').trim();
}
export function fnv(s) {
  let h = 0x811c9dc5;
  const b = Buffer.from(s, 'utf8');
  for (const x of b) { h ^= x; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}

const ctx = { window: {}, document: { createElement: () => ({}), documentElement: { setAttribute() {} } }, location: { search: '', pathname: '/', hash: '' }, localStorage: { getItem: () => null, setItem() {} }, fetch: () => Promise.reject() };
ctx.window.__wdLearnLang = 'fr';
vm.createContext(ctx);
for (const f of fs.readdirSync(F('.')).filter((f) => /^fr-a1-u\d\.v\d+\.js$/.test(f)).sort()) vm.runInContext(fs.readFileSync(F(f), 'utf8'), ctx);
const ll = fs.readdirSync(F('.')).filter((f) => /^learnlang\.v\d+\.js$/.test(f)).sort().pop();
vm.runInContext(fs.readFileSync(F(ll), 'utf8'), ctx);
const tools = fs.readdirSync(F('.')).filter((f) => /^fr-tools\.v\d+\.js$/.test(f)).sort().pop();
const W = ctx.window;

const out = new Map();
/* Erkak qahramonlar: har biri doim bitta ovozda — m1 (Piper tom) yoki m2 (Piper pierre) */
const MALE_VOICE = { ali: 'm1', paul: 'm2', lucas: 'm1', jasur: 'm2', aziz: 'm1', bobur: 'm2', ofitsiant: 'm2', sotuvchi: 'm1', timur: 'm1', karim: 'm2' };
const MALE = { test: (n) => !!MALE_VOICE[String(n).toLowerCase()] };
const roleOf = (n) => MALE_VOICE[String(n).toLowerCase()] || 'f';
function add(t, v) { const c = canon(t); if (!c || !/[a-zàâçéèêëîïôûùüÿœ]/i.test(c)) return; const h = fnv(c); if (!out.has(h)) out.set(h, { t: c, h, v: v || 'f' }); }

/* Grammatika darslari */
for (const l of W.__WD_FR_A1 || []) {
  for (const s of l.steps) for (const b of s.b) {
    if (b.k === 'ex') b.items.forEach((e) => add(e[0]));
    if (b.k === 'grid') b.items.forEach((e) => add(e[1]));
    if (b.k === 'dialog') b.lines.forEach((d) => add(d[1], roleOf(d[0])));
  }
  for (const e of l.ex) {
    if (e.t === 'listen') add(e.say);
    if (e.t === 'order') add(e.a);
    if (e.t === 'fill') add(String(e.q).replace('___', e.a[0]));
    if (e.t === 'match') e.pairs.forEach((p) => add(p[0]));
    if (e.t === 'speak') add(e.say);
  }
  (l.speak || []).forEach((t) => add(t));
}
/* So'zlar to'plamlari va 1-bosqich */
for (const c of W.__WD_FR_CATS || []) c.words.forEach((w) => { add(w.term); add(w.ex); });
for (const w of W.__WD_FR_L1 || []) { add(w.term); add(w.ex); }
/* Raqamlar 0–100 va jins mashqi (fr-tools) */
const src = fs.readFileSync(F(tools), 'utf8');
const U = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const T = { 20: 'vingt', 30: 'trente', 40: 'quarante', 50: 'cinquante', 60: 'soixante' };
function frNum(n) {
  if (n <= 16) return U[n]; if (n < 20) return 'dix-' + U[n - 10];
  if (n < 70) { const t = Math.floor(n / 10) * 10, r = n - t; return r === 0 ? T[t] : (r === 1 ? T[t] + ' et un' : T[t] + '-' + U[r]); }
  if (n < 80) { const r = n - 60; return r === 11 ? 'soixante et onze' : 'soixante-' + frNum(r); }
  if (n === 80) return 'quatre-vingts'; if (n < 100) return 'quatre-vingt-' + frNum(n - 80); return 'cent';
}
for (let n = 0; n <= 100; n++) add(frNum(n));
const nounRe = /\['([^']+(?:\\'[^']*)*)','([mf])','/g;
let m;
const vow = (s) => /^[aeiouyéèêëàâîïôûùœh]/i.test(s);
while ((m = nounRe.exec(src))) {
  const w = m[1].replace(/\\'/g, "'"), g = m[2];
  if (vow(w)) { add((g === 'm' ? 'un ' : 'une ') + w); add("l'" + w); } else add((g === 'm' ? 'le ' : 'la ') + w);
}
/* A1 yakuniy testning tinglash matnlari (tinglash darslarining audiosi alohida: tools/fr_listen_build.py) */
for (const f of fs.readdirSync(F('.')).filter((f) => /^fr-a1-test\.v\d+\.js$/.test(f))) vm.runInContext(fs.readFileSync(F(f), 'utf8'), ctx);
for (const extra of (W.__WD_FR_AUDIO_EXTRA || [])) add(extra.t || extra, extra.v);

process.stdout.write(JSON.stringify([...out.values()], null, 0));
process.stderr.write(`matnlar: ${out.size}\n`);

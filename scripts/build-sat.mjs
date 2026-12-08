// sat-core'ni yig'adi va ikkala saytga tarqatadi.
//   node scripts/build-sat.mjs            — fronted/sat/core va satscholar/public/core ga yozadi
//   node scripts/build-sat.mjs --check    — yozmaydi, fronted/sat/core eskirgan bo'lsa xato bilan chiqadi
// JS fayllar kichraytiriladi va nomiga kontent hash'i qo'shiladi (masalan satm.3f9a1c2e.js):
// _headers ularni bir yilga keshlaydi, shuning uchun har o'zgarish yangi nom oladi.
// manifest.json esa hash'siz — saytlar qaysi faylni yuklashni shundan o'qiydi.
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CORE = join(ROOT, 'sat-core');
const OUTS = [join(ROOT, 'fronted/sat/core'), join(ROOT, 'satscholar/public/core')];
const CHECK = process.argv.includes('--check');

// esbuild satscholar/ ning bog'liqligi sifatida o'rnatiladi (Cloudflare Pages faqat o'sha papkani o'rnatadi).
const req = createRequire(join(ROOT, 'satscholar/package.json'));
const { transformSync } = req('esbuild');

const hash = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 8);
const files = {};
for (const name of ['satm', 'satcalc', 'satskill']) {
  const src = readFileSync(join(CORE, 'src', `${name}.js`), 'utf8');
  const { code } = transformSync(src, { minify: true, target: 'es2019', legalComments: 'none', charset: 'utf8' });
  files[name] = { file: `${name}.${hash(code)}.js`, body: code };
}
// Shakl tanish: ES modul manbasi → brauzer uchun window.WDShape (WordDrop qoralamasi uchun)
{
  const src = readFileSync(join(CORE, 'src', 'satshape.mjs'), 'utf8');
  const { code } = transformSync(src, { minify: true, target: 'es2019', legalComments: 'none', charset: 'utf8', format: 'iife', globalName: 'WDShape' });
  files.satshape = { file: `satshape.${hash(code)}.js`, body: code };
}
// Qadamli yechuvchi: sat-core/src/solve/*.mjs → bitta IIFE (window.WDSolve)
{
  const { buildSync } = req('esbuild');
  const out = buildSync({ entryPoints: [join(CORE, 'src', 'solve', 'index.mjs')], bundle: true, write: false, minify: true, format: 'iife', globalName: 'WDSolve', target: 'es2019', legalComments: 'none', charset: 'utf8' });
  const code = out.outputFiles[0].text;
  files.satsolve = { file: `satsolve.${hash(code)}.js`, body: code };
}
// Darslar: sat-core/src/learn/*.mjs → bitta IIFE (window.WDLearn), faqat SATScholar ishlatadi
{
  const { buildSync } = req('esbuild');
  const out = buildSync({ entryPoints: [join(CORE, 'src', 'learn', 'index.mjs')], bundle: true, write: false, minify: true, format: 'iife', globalName: 'WDLearn', target: 'es2019', legalComments: 'none', charset: 'utf8' });
  const code = out.outputFiles[0].text;
  files.satlearn = { file: `satlearn.${hash(code)}.js`, body: code };
}
for (const name of ['words', 'rules', 'reading']) {
  const raw = readFileSync(join(CORE, 'content', `${name}.json`), 'utf8');
  const body = JSON.stringify(JSON.parse(raw));
  files[name] = { file: `${name}.${hash(body)}.json`, body };
}
const manifest = { built: new Date().toISOString().slice(0, 10), ...Object.fromEntries(Object.entries(files).map(([k, v]) => [k, v.file])) };

if (CHECK) {
  const out = OUTS[0];
  const cur = existsSync(join(out, 'manifest.json')) ? JSON.parse(readFileSync(join(out, 'manifest.json'), 'utf8')) : {};
  const stale = Object.entries(files).filter(([k, v]) => cur[k] !== v.file).map(([k]) => k);
  if (stale.length) { console.error(`sat-core eskirgan (${stale.join(', ')}): node scripts/build-sat.mjs ni ishga tushiring`); process.exit(1); }
  const figDst = join(ROOT, 'backend/supabase/functions/sat-api/satfig.mjs');
  if (!existsSync(figDst) || !readFileSync(figDst, 'utf8').endsWith(readFileSync(join(CORE, 'src', 'satfig.mjs'), 'utf8'))) { console.error('sat-api/satfig.mjs eskirgan: node scripts/build-sat.mjs'); process.exit(1); }
  console.log('sat-core yangi'); process.exit(0);
}

for (const out of OUTS) {
  if (out.includes('satscholar') && !existsSync(join(ROOT, 'satscholar'))) continue;
  mkdirSync(out, { recursive: true });
  const keep = new Set(Object.values(files).map((f) => f.file).concat('manifest.json'));
  for (const f of readdirSync(out)) if (!keep.has(f)) rmSync(join(out, f));   // eski hash'li fayllarni tozalash
  for (const f of Object.values(files)) writeFileSync(join(out, f.file), f.body);
  writeFileSync(join(out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
}
// SATScholar uchun KaTeX va MathLive (WordDrop'dagi bilan bir xil nusxa)
const vendorSrc = join(ROOT, 'fronted/vendor');
const vendorDst = join(ROOT, 'satscholar/public/vendor');
if (existsSync(join(ROOT, 'satscholar'))) cpSync(vendorSrc, vendorDst, { recursive: true });
// Parametrik shakllar: sat-api (Deno) ham shu kodni ishlatadi — o'zgarmagan nusxa funksiya papkasiga
{
  const src = readFileSync(join(CORE, 'src', 'satfig.mjs'), 'utf8'), dst = join(ROOT, 'backend/supabase/functions/sat-api/satfig.mjs');
  const body = '// AVTOMATIK NUSXA: manba sat-core/src/satfig.mjs (node scripts/build-sat.mjs). Bu yerda tahrirlamang.\n' + src;
  writeFileSync(dst, body);
}
console.log('sat-core yig\'ildi:', manifest);

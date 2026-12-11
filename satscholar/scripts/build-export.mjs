// Daftar HTML eksporti uchun mustaqil ko'rsatgich skripti: public/export/viewer.js
import { build } from 'esbuild';
await build({
  entryPoints: ['src/export/viewer.jsx'], bundle: true, minify: true, format: 'iife', target: 'es2019', legalComments: 'none', charset: 'utf8',
  jsx: 'automatic', jsxImportSource: 'preact', outfile: 'public/export/viewer.js',
});
console.log('export viewer: public/export/viewer.js');

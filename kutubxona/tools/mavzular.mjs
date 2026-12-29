/* MAVZULAR.md ni mavzu fayllarining birinchi izohidan yasaydi: node tools/mavzular.mjs */
import fs from 'node:fs';import path from 'node:path';
const root=path.join(import.meta.dirname,'..'),d=path.join(root,'src/mavzu'),K=JSON.parse(fs.readFileSync(path.join(root,'src/katalog.json'),'utf8'));
let o='# Kitoblarning mavzulari\n\nHar kitobning o\'z joyi, o\'qigan sari o\'zgaradigan o\'z narsasi va o\'z yakuni bor. Bu fayl `node tools/mavzular.mjs` bilan mavzu fayllaridagi izohdan yasaladi, qo\'lda tahrir qilinmaydi.\n';
for(const b of K){const f=path.join(d,b.i+'.js'),m=fs.existsSync(f)&&/^\s*\/\*([\s\S]*?)\*\//.exec(fs.readFileSync(f,'utf8'));o+='\n## '+b.t+'\n\n`'+b.i+'`: '+(m?m[1].replace(/\s+/g,' ').trim().replace(/^[^:.]{2,60}: /,''):'mavzusi hali chizilmagan, umumiy ko\'rinishda ochiladi')+'.\n'}
fs.writeFileSync(path.join(root,'MAVZULAR.md'),o.replace(/\.\.\n/g,'.\n').replace(/\n: |\r/g,'\n'));console.log(K.length+' kitob');

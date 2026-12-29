/* content/adabiyot/*.json dan yengil katalog (src/katalog.json) yasaydi.
   Ilova ochilishi bilan shu ro'yxat ko'rinadi, keyin bazadagi jonli ro'yxat bilan yangilanadi.
   Diniy kitoblar bu yerga kirmaydi: ular bazada yashirilgan. */
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),src=path.resolve(root,'../content/adabiyot');
const A={'George Orwell':"Jorj Oruell",'Albert Camus':"Alber Kamyu",'Aldous Huxley':"Oldos Xaksli",'Herman Melville':"Herman Melvill",'Fyodor Dostoevsky':"Fyodor Dostoyevskiy",'Douglas R. Hofstadter':"Duglas Hofstadter",'Leo Tolstoy':"Lev Tolstoy",'Franz Kafka':"Frans Kafka",'Osamu Dazai':"Osamu Dazay",'Karel Čapek':"Karel Chapek",'Johann Wolfgang von Goethe':"Yohann Volfgang Gyote",'Nikolai Gogol':"Nikolay Gogol",'Edgar Allan Poe':"Edgar Allan Po",'E. T. A. Hoffmann':"E. T. A. Hoffmann",'Gaston Leroux':"Gaston Leru",'Frances Hodgson Burnett':"Frensis Xodjson Byornett",'Victor Hugo':"Viktor Gyugo",'Hermann Hesse':"Hermann Hesse",'Jean Webster':"Jin Vebster",'L. M. Montgomery':"Lyusi Mod Montgomeri",'Jane Austen':"Jeyn Ostin",'Yevgeny Zamyatin':"Yevgeniy Zamyatin",'Arthur Schopenhauer':"Artur Shopengauer",'Friedrich Nietzsche':"Fridrix Nitsshe",'Immanuel Kant':"Immanuil Kant",'Max Stirner':"Maks Shtirner",'Mary Shelley':"Meri Shelli"};
/* webp o'lchami (VP8/VP8L/VP8X) */
function ratio(f){const b=fs.readFileSync(f),t=b.toString('latin1',12,16);let w,h;if(t==='VP8X'){w=1+b.readUIntLE(24,3);h=1+b.readUIntLE(27,3)}else if(t==='VP8L'){const v=b.readUInt32LE(21);w=1+(v&0x3fff);h=1+((v>>14)&0x3fff)}else{w=b.readUInt16LE(26)&0x3fff;h=b.readUInt16LE(28)&0x3fff}return +(h/w).toFixed(3)}
const fix=s=>String(s||'').replace(/\s*—\s*/g,', ');
const words=c=>c.paras.reduce((n,p)=>n+(String(p.en).match(/[A-Za-zÀ-ÿ’']+/g)||[]).length,0);
const out=[];
for(const f of fs.readdirSync(src).filter(f=>f.endsWith('.json')&&!f.startsWith('holy-bible')).sort()){
 const d=JSON.parse(fs.readFileSync(path.join(src,f),'utf8'));if(!d.published)continue;
 const c=path.join(root,'public/c',d.id+'.webp');if(!fs.existsSync(c)){console.warn('muqova yo\'q:',d.id);continue}
 out.push({i:d.id,e:d.title,t:d.meta.title_uz||d.title,a:A[d.author]||d.author,o:d.author,y:d.year,l:d.level,g:d.orig_lang,n:d.chapters.length,w:d.chapters.reduce((n,x)=>n+words(x),0),s:d.edition==='study'?1:0,h:ratio(c),r:d.sort||0,k:[d.cover.bg,d.cover.accent],b:fix(d.meta.blurb_uz),q:fix(d.meta.why_uz)});
}
out.sort((a,b)=>a.r-b.r);
fs.writeFileSync(path.join(root,'src/katalog.json'),'['+out.map(x=>JSON.stringify(x)).join(',\n')+']\n');
console.log(out.length+' ta asar');

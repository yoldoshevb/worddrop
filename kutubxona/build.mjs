/* Kutubxona yig'uvchisi. Paketsiz ishlaydi: node build.mjs [--out papka] [--namuna]
   --namuna: qidiruv tizimlari ko'rmaydigan sinov nusxasi. */
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url)),a=process.argv,out=path.resolve(a.includes('--out')?a[a.indexOf('--out')+1]:path.join(root,'dist')),demo=a.includes('--namuna');
const NOM=process.env.NOM||'Bookshelf';
const rd=f=>fs.readFileSync(path.join(root,f),'utf8'),h8=s=>crypto.createHash('sha256').update(s).digest('hex').slice(0,8);
const ls=(d,e)=>fs.readdirSync(path.join(root,d)).filter(f=>f.endsWith(e)).sort();
if(fs.existsSync(out)){if(out===root||!fs.existsSync(path.join(out,'.kutubxona')))throw new Error('Bu papka yig\'uvchiniki emas: '+out);fs.rmSync(out,{recursive:true})}
fs.mkdirSync(path.join(out,'m'),{recursive:true});fs.writeFileSync(path.join(out,'.kutubxona'),'');
fs.cpSync(path.join(root,'public'),out,{recursive:true});
import {takror} from './tools/takror.mjs';import {sinflar} from './tools/sinflar.mjs';{const t=sinflar(import.meta.dirname);if(t.length){console.error('Mavzu sinfi umumiy CSS bilan bir xil:\n'+t.join('\n'));process.exit(1)}}{const t=takror(path.join(import.meta.dirname,'src/js'));if(t.length){console.error('Bir nom ikki joyda:\n'+t.join('\n'));process.exit(1)}}
/* mavzular alohida fayl: faqat o'sha kitob ochilganda yuklanadi */
const MV={};for(const f of ls('src/mavzu','.js')){const s=rd('src/mavzu/'+f),id=f.slice(0,-3),n=id+'.'+h8(s)+'.js';fs.writeFileSync(path.join(out,'m',n),s);MV[id]='m/'+n}
let js=ls('src/js','.js').map(f=>rd('src/js/'+f)).join('\n');
js=js.replace('/*KATALOG*/[]',()=>rd('src/katalog.json').trim().replace(/\n/g,'')).replace('/*MAVZU*/{}',()=>JSON.stringify(MV)).replace(/\/\*NOM\*\//g,()=>NOM.replace(/'/g,"\\'"));
/* mushuk ovozlari: har gapning fayli borligi tekshiriladi, manzilga nusxa belgisi qo'shiladi */
{const m=js.match(/^var VO=(\{.*\});?$/m)||js.match(/^var VO=(\{.*?\]\});/ms);if(!m)throw new Error('VO topilmadi');const q=Object.keys(JSON.parse(m[1])).filter(k=>!fs.existsSync(path.join(root,'public/v',k+'.mp3')));if(q.length)throw new Error('Ovoz fayli yo\'q: '+q.join(', '));
const u=Object.keys(JSON.parse(js.match(/^var VU=(\{.*\});$/m)[1])).map(k=>'uz-'+k+'.mp3').sort(),w=ls('public/v','.mp3').filter(f=>f.startsWith('uz-'));if(u.join()!==w.join())throw new Error('O\'zbekcha ovozlar fayllarga mos emas: '+u.filter(x=>!w.includes(x)).concat(w.filter(x=>!u.includes(x))));
const h=crypto.createHash('sha256');for(const f of ls('public/v','.mp3'))h.update(f).update(fs.readFileSync(path.join(root,'public/v',f)));js=js.replace('/*OVOZ*/',()=>h.digest('hex').slice(0,8))}
/* kutubxona tovushlari: public/t/<nom>.mp3, src/tovush.json da [balandligi, "nusxalari", 1 = kuy, balandligi buzilmaydi] */
{const T={},J=JSON.parse(rd('src/tovush.json'));for(const k of Object.keys(J)){const[v,n,z]=J[k],q=n.split(' ').map(x=>{const f=path.join(root,'public/t',x+'.mp3');if(!fs.existsSync(f))throw new Error('Tovush fayli yo\'q: '+x);return[x,h8(fs.readFileSync(f))]});T[k]=z?[v,q,z]:[v,q]}js=js.replace('/*TOVUSH*/{}',()=>JSON.stringify(T))}
js='(function(){\n'+js+'\n})();\n';
const css=ls('src/css','.css').map(f=>rd('src/css/'+f)).join('\n');
const J='ilova.'+h8(js+'/*2*/')+'.js',C='ilova.'+h8(css)+'.css';fs.writeFileSync(path.join(out,J),js);fs.writeFileSync(path.join(out,C),css);
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
fs.writeFileSync(path.join(out,'index.html'),rd('src/index.html').replace('"ilova.js"','"'+J+'"').replace('"ilova.css"','"'+C+'"').replace(/\/\*NOM\*\//g,()=>esc(NOM)).replace('<!--ROBOTS-->',demo?'<meta name="robots" content="noindex,nofollow">':'<link rel="canonical" href="./">'));
/* sinov nusxasida sahnalar ko'rigi: korik?k=kitob-id/bob/nechta */
if(demo){const lit=path.join(root,'../content/adabiyot'),N={};for(const id of Object.keys(MV)){const f=path.join(lit,id+'.json');if(fs.existsSync(f))N[id]=JSON.parse(fs.readFileSync(f,'utf8')).chapters.map(c=>(c.gloss||[]).length)}fs.writeFileSync(path.join(out,'korik.js'),rd('test/korik.js').replace('/*SONLAR*/{}',()=>JSON.stringify(N)));fs.writeFileSync(path.join(out,'korik.html'),fs.readFileSync(path.join(out,'index.html'),'utf8').replace('</body>',()=>'<style>body>:not(#kor):not(#ktl){visibility:hidden}</style><button id="ktl">Sahnalar</button><script src="korik.js?'+h8(rd('test/korik.js'))+'"></script></body>'))}
/* sinov nusxasida ovoz ko'rigi: ovoz#mushuk */
if(demo)fs.writeFileSync(path.join(out,'bosish.html'),fs.readFileSync(path.join(out,'index.html'),'utf8').replace('</body>',()=>'<script>'+rd('test/bosish.js')+'</script></body>'));
/* sinov nusxasida hisob sahifasining holatlari: profil?h=yangi */
if(demo)fs.writeFileSync(path.join(out,'profil.html'),fs.readFileSync(path.join(out,'index.html'),'utf8').replace('</body>',()=>'<script>'+rd('test/profil.js')+'</script></body>'));
if(demo)fs.writeFileSync(path.join(out,'ovoz.html'),fs.readFileSync(path.join(out,'index.html'),'utf8').replace('</body>',()=>'<script>'+rd('test/ovoz.js').replace('/*OV*/[]',()=>JSON.stringify(ls('public/v','.mp3')))+'</script></body>'));
/* sinov nusxasida hamma tovushni bir-bir eshitish sahifasi */
if(demo){const q=rd('src/js/40-mushuk.js'),[,V3,U3]=/var V3=(\{.*?\}),U3=(\{.*?\]\})/.exec(q).map((x,i)=>i?JSON.parse(x):0);
 fs.writeFileSync(path.join(out,'tovush.html'),rd('test/tovush.html').replace('/*T*/{}',()=>JSON.stringify(JSON.parse(rd('src/tovush.json')))).replace('/*U*/[]',()=>JSON.stringify(Object.entries(JSON.parse(rd('src/js/39-ozbekcha.js').match(/^var VU=(\{.*\});$/m)[1])).map(([k,x])=>['uz-'+k,x[0]]))).replace('/*M*/[]',()=>JSON.stringify(Object.keys(V3).map(k=>[k,U3[k].join(' ').trim(),V3[k][0]]))))}
if(!demo){fs.writeFileSync(path.join(out,'_headers'),`/ilova.*
  Cache-Control: public, max-age=31536000, immutable
/m/*
  Cache-Control: public, max-age=31536000, immutable
/l/*
  Cache-Control: public, max-age=31536000, immutable
/c/*
  Cache-Control: public, max-age=604800
/v/*
  Cache-Control: public, max-age=604800
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: frame-ancestors 'self' https://web.telegram.org https://*.telegram.org
`);fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\n')}
console.log(path.relative(process.cwd(),out)||'.',J,Math.round(js.length/1024)+' KB',C,Math.round(css.length/1024)+' KB',Object.keys(MV).length+' mavzu');

/* Mavzu ichidagi sinf nomi umumiy CSS dagi nom bilan bir xil chiqib qolsa, begona qoida chizmani buzadi. */
import fs from 'fs';import path from 'path';
const UM=new Set('on oc pop sg btn dn hop fly wk rev s1 s2 s3 s4 s5 s6 ok no fz oz yu1 yu2 yq1 yq2 yt1 yt2 zpu zko zyo zch zon zoc zoo zte zpa zka zos zes'.split(' '));
const cls=s=>new Set([...s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\{[^{}]*\}/g,'{}').matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m=>m[1]));
export function sinflar(root){const C=new Set();for(const f of fs.readdirSync(path.join(root,'src/css')))cls(fs.readFileSync(path.join(root,'src/css',f),'utf8')).forEach(c=>C.add(c));const bad=[];
 for(const f of fs.readdirSync(path.join(root,'src/mavzu')).filter(x=>/\.js$/.test(x))){const s=fs.readFileSync(path.join(root,'src/mavzu',f),'utf8'),N=new Set();for(const m of s.matchAll(/class="([^"]*)"/g))m[1].replace(/'\+.*?\+'/g,' ').split(/\s+/).forEach(c=>/^[a-zA-Z][\w-]*$/.test(c)&&N.add(c));for(const m of s.matchAll(/\bk\('([a-zA-Z][\w -]*)'/g))m[1].split(/\s+/).forEach(c=>c&&N.add(c));N.forEach(c=>{if(C.has(c)&&!UM.has(c))bad.push(f+': .'+c)})}
 return bad}

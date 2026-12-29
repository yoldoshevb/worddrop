/* Hamma src/js fayllar bitta funksiya ichida birlashadi: bir nom ikki joyda e'lon qilinsa, biri ikkinchisini jimgina bosib ketadi. Shuni topadi. */
import fs from 'fs';
export function takror(dir){const N={},bad=[];for(const f of fs.readdirSync(dir).filter(x=>/\.js$/.test(x)).sort()){const s=fs.readFileSync(dir+'/'+f,'utf8');let d=0,i=0,q='',top='';/* faqat 0-chuqurlikdagi matnni qoldiramiz */
 while(i<s.length){const c=s[i],n=s[i+1];if(q){if(c==='\\'){i+=2;continue}if(c===q)q='';i++;continue}
  if(c==='/'&&n==='*'){i=s.indexOf('*/',i)+2;continue}if(c==='/'&&n==='/'){i=s.indexOf('\n',i);if(i<0)break;continue}
  if(c==='/'&&/[(,=:[!&|?{};\n]\s*$|return\s*$/.test(s.slice(Math.max(0,i-12),i))){let j=i+1,b=0;for(;j<s.length;j++){if(s[j]==='\\'){j++;continue}if(s[j]==='[')b=1;else if(s[j]===']')b=0;else if(s[j]==='/'&&!b)break}i=j+1;continue}
  if(c==='"'||c==="'"||c==='`'){q=c;if(!d)top+='0';i++;continue}
  if('{(['.includes(c)){d++;if(d===1)top+=c;i++;continue}if('})]'.includes(c)){d--;if(!d)top+=c;i++;continue}if(!d)top+=c;i++}
 const add=n=>{if(N[n]&&N[n]!==f)bad.push(n+': '+N[n]+', '+f);else if(N[n])bad.push(n+': '+f+' ichida ikki marta');N[n]=f};
 for(const m of top.matchAll(/function\s+([A-Za-z_$][\w$]*)/g))add(m[1]);
 for(const m of top.matchAll(/(?:^|[;}\n])\s*var\s+([^;]+)/g))for(const p of m[1].split(',')){const x=/^\s*([A-Za-z_$][\w$]*)\s*(=|$)/.exec(p);if(x)add(x[1])}}
 return bad}
if(process.argv[1]&&import.meta.url.endsWith(process.argv[1].split('/').pop()))console.log(takror(process.argv[2]||'src/js').join('\n')||'takror nom yo\'q');

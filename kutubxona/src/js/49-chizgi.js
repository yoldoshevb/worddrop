/* Mavzular uchun chizish asboblari: qisqa yozuv, bir xil kontur. Rang "--nom" bo'lsa, qog'oz rangiga qarab o'zgaradi. */
var CZ=(function(){
function n1(x){return Math.round(x*10)/10}
function A(f,w,e){return(f==null?' fill="none"':f.charAt(0)==='-'?' style="fill:var('+f+')"':' fill="'+f+'"')+(w===0?' stroke="none"':w?' stroke-width="'+w+'"':'')+(e?' '+e:'')}
function p(d,f,w,e){return '<path d="'+d+'"'+A(f,w,e)+'/>'}
function c(x,y,r,f,w,e){return '<circle cx="'+n1(x)+'" cy="'+n1(y)+'" r="'+r+'"'+A(f,w,e)+'/>'}
function el(x,y,a,b,f,w,e){return '<ellipse cx="'+n1(x)+'" cy="'+n1(y)+'" rx="'+a+'" ry="'+b+'"'+A(f,w,e)+'/>'}
function r(x,y,w,h,f,s,q,e){return '<rect x="'+n1(x)+'" y="'+n1(y)+'" width="'+n1(w)+'" height="'+n1(h)+'"'+(q?' rx="'+q+'"':'')+A(f,s,e)+'/>'}
/* rangli chiziq */
function l(d,col,w,e){return '<path d="'+d+'" fill="none"'+(col?col.charAt(0)==='-'?' style="stroke:var('+col+')"':' stroke="'+col+'"':'')+(w?' stroke-width="'+w+'"':'')+(e?' '+e:'')+'/>'}
/* joylash (tashqi) va harakatlanadigan qism (ichki): SVG qoidasi shu ikkisi bilan saqlanadi */
function g(x,y,s,a,k){return '<g transform="translate('+n1(x)+' '+n1(y)+')'+(a?' rotate('+n1(a)+')':'')+(k&&k!==1?' scale('+k+')':'')+'">'+s+'</g>'}
function k(cl,s,st){return '<g class="'+cl+'"'+(st?' style="'+st+'"':'')+'>'+s+'</g>'}
/* lentadagi so'z joyi va o'tganda chiqadigan bezak */
function w(i,x,y,s,a,q){return g(x,y,'<g class="pop" data-w="'+i+'">'+s+'</g>',a,q)}
function x(at,px,y,s,a,q){return g(px,y,'<g class="sg" data-x="'+n1(at)+'"><g class="pop">'+s+'</g></g>',a,q)}
/* yakuniy sahnadagi so'z tugmasi: (x,y) o'rtasi, vb "x y w h", kengligi sahna birligida */
function f(i,cx,cy,W,vb,s,nm,cl){var v=vb.split(' '),H=W*v[3]/v[2];return '<button class="fz'+(cl?' '+cl:'')+'" data-f="'+i+'" style="left:'+n1((cx-W/2)/3.6)+'%;top:'+n1((cy-H/2)/4.4)+'%;width:'+n1(W/3.6)+'%" aria-label="'+nm+'"><svg viewBox="'+vb+'" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg></button>'}
function sc(s){return '<svg viewBox="0 0 360 440" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>'}
function ov(s,cl){return '<svg class="oz'+(cl?' '+cl:'')+'" viewBox="0 0 360 440" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>'}
function st(W,s){return '<svg viewBox="0 0 '+W+' 112" width="'+W+'" height="112" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>'}
function wk(vb,s,cl){return '<svg'+(cl?' class="'+cl+'"':'')+' viewBox="'+vb+'" aria-hidden="true" stroke="#2B1B3D" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>'}
function mix(h,q,t){function H(z){if(z.length===4)z='#'+z[1]+z[1]+z[2]+z[2]+z[3]+z[3];return[1,3,5].map(function(i){return parseInt(z.substr(i,2),16)})}var a=H(h),b=H(q);return'#'+a.map(function(v,i){v=Math.round(v+(b[i]-v)*t).toString(16);return v.length<2?'0'+v:v}).join('')}
/* ranglar: {nom:'#och'} yoki {nom:['#och','#tun']}. Tungi rang berilmasa, o'zi to'qartiriladi */
function pal(o){var a='',b='',n;for(n in o){var v=o[n],z=typeof v==='string';a+='--'+n+':'+(z?v:v[0])+';';b+='--'+n+':'+(z?mix(v,'#1E1830',.5):v[1])+';'}return 'body[data-pp]{'+a+'}body[data-pp=tun]{'+b+'}\n'}
/* W kenglikda takror: oraliq g atrofida bir tekis */
function rep(W,g0,F){var n=Math.max(1,Math.round(W/g0)),d=W/n,i,s='';for(i=0;i<n;i++)s+=F(d*(i+.5),i,d);return s}
return{n1:n1,p:p,c:c,el:el,r:r,l:l,g:g,k:k,w:w,x:x,f:f,sc:sc,ov:ov,st:st,wk:wk,mix:mix,pal:pal,rep:rep}})();

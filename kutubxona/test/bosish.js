/* Faqat sinov nusxasida: bosish#sahifa. "m" tugmasi muzlatadi: bosilgan narsa bosilganicha qoladi va hech narsa ochilmaydi. Tepadagi qator bosiladigan narsalarni sanaydi va brauzer to'rtburchagi qolganini aytadi. */
(function(){if(/[?&]tun/.test(location.search))document.documentElement.setAttribute('data-theme','dark');var muz=0,d=document,o=d.createElement('div'),s=d.createElement('style');o.style.cssText='position:fixed;left:0;top:0;z-index:99999;background:#111;color:#fff;font:12px/1.4 monospace;padding:2px 6px;pointer-events:none';
[].forEach.call(d.styleSheets,function(S){try{[].forEach.call(S.cssRules,function(r){if(r.selectorText&&r.selectorText.indexOf(':active')>0)s.textContent+=r.cssText.replace(/:active/g,'.bosil')+'\n'})}catch(e){}});
d.head.appendChild(s);d.body.appendChild(o);
function san(){var n=0,x=[];[].forEach.call(d.body.querySelectorAll('*'),function(e){var c=getComputedStyle(e),t=c.webkitTapHighlightColor;if(c.cursor==='pointer'||e.closest('a,button'))n++;if(t&&!/, 0\)$|transparent/.test(t))x.push(e.className||e.tagName)});var f=d.activeElement,k=f&&f!==d.body&&getComputedStyle(f);
 o.textContent='bosiladigan '+n+', qutili '+x.length+(x.length?' '+x.slice(0,3):'')+(muz?' | muz':'')+(k?' | fokus '+(f.className||f.tagName)+' '+(k.outlineStyle==='none'?'belgisiz':'belgili'):'')}
setInterval(san,1000);
d.addEventListener('keydown',function(e){if(e.key==='m'){muz=!muz;san()}});
d.addEventListener('pointerdown',function(e){[].forEach.call(d.querySelectorAll('.bosil'),function(x){x.classList.remove('bosil')});if(muz)for(var t=e.target;t&&t.classList;t=t.parentNode)t.classList.add('bosil')},true);
d.addEventListener('click',function(e){if(muz){e.preventDefault();e.stopImmediatePropagation()}},true)})();

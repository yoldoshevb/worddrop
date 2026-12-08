/* ========== FRANSUZ TILI · A1 GRAMMATIKA (interaktiv) + FRANSUZ ASBOBLARI ==========
   Faqat o'rganish tili fransuz bo'lganda ishlaydi. Ingliz tilidagi "Shablonlar" o'zgarmaydi.
   Progress: completedPatterns (fransuz holatida = tugatilgan darslar raqamlari).
   Mazmun: fr-a1-data.v1.js (window.__WD_FR_A1). */
(function(){
  if(window.__wdLearnLang!=='fr') return;
  var L=window.__WD_FR_A1||[], UNITS=window.__WD_FR_UNITS||{};

  /* ---------- yordamchilar ---------- */
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function norm(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’ʼ`]/g,"'").replace(/œ/g,'oe').replace(/[.,!?;:«»"]/g,' ').replace(/\s*'\s*/g,"'").replace(/\s+/g,' ').trim(); }
  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function say(t){ try{ if(window.__wdSpeakNative) window.__wdSpeakNative(String(t).replace(/\s*—.*$/,'')); }catch(e){} }
  function sfx(n){ try{ if(window.__wdSoundOn!==false && typeof SFX!=='undefined') SFX.play(n); }catch(e){} }
  function toast(m){ try{ showToast(m, (IC&&(IC.check||IC.info))||''); }catch(e){} }
  function done(){ try{ return completedPatterns; }catch(e){ return new Set(); } }
  function isAdmin(){ try{ return /^bexruzyoldoshev@yahoo\.com$/i.test((window.__wdAuthEmail&&window.__wdAuthEmail())||''); }catch(e){ return false; } }
  function unlocked(id){ if(id===1||done().has(id-1)) return true; try{ if(typeof promoActive==='function'&&promoActive()) return true; }catch(e){} return isAdmin(); }
  function nextId(){ for(var i=0;i<L.length;i++){ if(!done().has(L[i].id)) return L[i].id; } return 0; }
  var SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18.2 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  var CHK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="10.5" width="13" height="9.5" rx="2.4"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>';
  var BACK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var CLOSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  /* Tab nomi: Shablonlar → Grammatika */
  try{ var tb=document.querySelector('.tab-btn[data-tab="patterns"] span'); if(tb) tb.textContent='Grammatika'; }catch(e){}

  /* ================= DARSLAR RO'YXATI ================= */
  function renderList(){
    var sec=screens.patterns; if(!sec) return;
    var sc=0; try{ var o=sec.querySelector('.sscroll'); if(o) sc=o.scrollTop; }catch(e){}
    var n=0; L.forEach(function(l){ if(done().has(l.id)) n++; });
    var nx=nextId(), cur=nx?L.filter(function(l){return l.id===nx;})[0]:null;
    var pct=Math.round(n/L.length*100);
    var hero='<div class="fa-hero card">'+
      '<div class="fa-hero-top"><span class="ll-flag ll-fr" aria-hidden="true"><i></i><i></i><i></i></span><span class="fa-hero-k">A1 · Boshlang\'ich</span></div>'+
      '<h3>'+(cur?esc(cur.t):'A1 kursi tugadi')+'</h3>'+
      '<p>'+(cur?esc(cur.goal):'Barcha 16 darsni yakunladingiz. Xohlagan darsni takrorlashingiz mumkin.')+'</p>'+
      '<div class="fa-bar"><i style="width:'+pct+'%"></i></div>'+
      '<div class="fa-hero-b"><span>'+n+' / '+L.length+' dars</span>'+(cur?'<button class="fa-cta" data-open="'+cur.id+'" type="button">'+(n?'Davom etish':'Boshlash')+'</button>':'')+'</div></div>';
    var rows='', lastU=0;
    L.forEach(function(l){
      if(l.u!==lastU){ lastU=l.u; rows+='<div class="fa-unit"><b>'+l.u+'-bo\'lim</b><span>'+esc(UNITS[l.u]||'')+'</span></div>'; }
      var d=done().has(l.id), ul=unlocked(l.id), isNext=(l.id===nx);
      rows+='<button type="button" class="card fa-row '+(d?'done':ul?'open':'locked')+(isNext?' next':'')+'" data-open="'+l.id+'">'+
        '<span class="fa-idx">'+(d?CHK:ul?l.id:LOCK)+'</span>'+
        '<span class="fa-rt"><b>'+esc(l.t)+'</b><i lang="fr">'+esc(l.fr)+'</i></span>'+
        '<span class="fa-min">'+l.mins+' daq</span></button>';
    });
    sec.innerHTML='<div class="shd"><div><h1>Grammatika</h1><p>Fransuz tili · noldan A1 gacha</p></div>'+(window.__wdLangChipHtml?window.__wdLangChipHtml():'')+'</div>'+
      '<div class="sscroll fa-list">'+hero+rows+'<div style="height:18px"></div></div>';
    sec.querySelectorAll('[data-open]').forEach(function(b){ b.addEventListener('click',function(){ openLesson(Number(b.getAttribute('data-open'))); }); });
    var ch=sec.querySelector('#llChip'); if(ch) ch.addEventListener('click',function(){ if(window.__wdOpenLangSheet) window.__wdOpenLangSheet(); });
    if(sc){ try{ sec.querySelector('.sscroll').scrollTop=sc; }catch(e){} }
  }
  try{ renderPatterns=renderList; }catch(e){}
  window.renderPatterns=renderList;
  window.__wdFrRenderList=renderList;

  /* ================= DARS OYNASI ================= */
  var V=null; // joriy dars holati
  function openLesson(id){
    if(!unlocked(id)){ toast("Avval oldingi darsni yakunlang"); return; }
    var l=L.filter(function(x){return x.id===id;})[0]; if(!l) return;
    closeView(true);
    var el=document.createElement('div'); el.className='fa-view'; el.setAttribute('role','dialog'); el.setAttribute('aria-label',l.t);
    document.body.appendChild(el); document.body.classList.add('fa-open');
    V={l:l, el:el, phase:'theory', q:[], i:0, firstOk:0, total:0, wrongOnce:{}, retried:{}, answered:false, mistakes:[]};
    renderTheory();
    requestAnimationFrame(function(){ el.classList.add('on'); });
    try{ sfx('tap'); }catch(e){}
  }
  function closeView(instant){
    if(!V||!V.el) { V=null; return; }
    var el=V.el; V=null; document.body.classList.remove('fa-open');
    try{ speechSynthesis.cancel(); }catch(e){}
    if(instant){ el.remove(); return; }
    el.classList.remove('on'); setTimeout(function(){ el.remove(); },300);
    renderList();
  }
  function head(title, prog){
    return '<div class="fa-head"><button class="fa-x" type="button" data-act="close" aria-label="Yopish">'+(prog==null?BACK:CLOSE)+'</button>'+
      (prog==null?'<h2>'+esc(title)+'</h2>':'<div class="fa-prog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(prog*100)+'"><i style="width:'+Math.round(prog*100)+'%"></i></div>')+'</div>';
  }
  function exRow(e){ return '<div class="fa-exr"><button type="button" class="fa-spk" data-say="'+esc(e[0])+'" aria-label="Eshitish">'+SPK+'</button><div><b lang="fr">'+esc(e[0])+'</b><span>'+esc(e[1])+'</span></div></div>'; }
  function table(t){
    var h=t.h.some(function(x){return x;})?'<thead><tr>'+t.h.map(function(x){return '<th>'+esc(x)+'</th>';}).join('')+'</tr></thead>':'';
    return '<div class="fa-tbw"><table class="fa-tb">'+h+'<tbody>'+t.r.map(function(r){ return '<tr>'+r.map(function(c){ return '<td>'+esc(c)+'</td>'; }).join('')+'</tr>'; }).join('')+'</tbody></table></div>';
  }
  function renderTheory(){
    var l=V.l, d=done().has(l.id);
    var cards=l.th.map(function(s,k){
      return '<section class="fa-th card"><h4><span>'+(k+1)+'</span>'+esc(s.h)+'</h4>'+
        (s.p?'<p>'+s.p+'</p>':'')+(s.tb?table(s.tb):'')+(s.ex?'<div class="fa-exs">'+s.ex.map(exRow).join('')+'</div>':'')+
        (s.tip?'<div class="fa-tip"><b>Eslatma</b><p>'+s.tip+'</p></div>':'')+'</section>';
    }).join('');
    V.el.innerHTML=head(l.id+'-dars')+
      '<div class="fa-body"><div class="fa-in">'+
        '<div class="fa-title"><i lang="fr">'+esc(l.fr)+'</i><h1>'+esc(l.t)+'</h1><p>'+esc(l.goal)+'</p>'+
        '<div class="fa-meta"><span>'+l.th.length+' qism</span><span>'+l.ex.length+' mashq</span><span>'+l.mins+' daqiqa</span>'+(d?'<span class="ok">Yakunlangan</span>':'')+'</div></div>'+
        cards+'</div></div>'+
      '<div class="fa-foot"><button type="button" class="fa-main" data-act="start">Mashqlarni boshlash</button></div>';
    bindCommon();
  }
  function bindCommon(){
    V.el.querySelectorAll('[data-act="close"]').forEach(function(b){ b.addEventListener('click',function(){ closeView(); }); });
    V.el.querySelectorAll('[data-say]').forEach(function(b){ b.addEventListener('click',function(ev){ ev.stopPropagation(); say(b.getAttribute('data-say')); }); });
    var st=V.el.querySelector('[data-act="start"]'); if(st) st.addEventListener('click',startEx);
  }

  /* ---------- Mashqlar ---------- */
  function startEx(){
    V.phase='ex'; V.q=V.l.ex.map(function(e,k){ return {e:e,k:k}; }); V.i=0; V.firstOk=0; V.wrongOnce={}; V.retried={}; V.mistakes=[];
    V.total=V.l.ex.filter(function(e){return e.t!=='write';}).length;
    renderEx();
  }
  function renderEx(){
    if(!V) return;
    if(V.i>=V.q.length){ return finish(); }
    var it=V.q[V.i], e=it.e; V.answered=false; V.cur=it;
    var prog=V.i/V.q.length, again=V.retried[it.k]?'<span class="fa-again">Takrorlash</span>':'';
    var label={mc:"To'g'ri javobni tanlang",fill:"Bo'sh joyni to'ldiring",order:"Gapni tuzing",match:"Juftlarini toping",listen:"Eshiting va tanlang",write:"O'zingiz yozing"}[e.t]||'';
    var body='';
    if(e.t==='mc'){
      body='<div class="fa-q">'+e.q+'</div><div class="fa-opts">'+shuffle(e.o.map(function(o,j){return j;})).map(function(j){ return '<button type="button" class="fa-opt" data-j="'+j+'" lang="fr">'+esc(e.o[j])+'</button>'; }).join('')+'</div>';
    }else if(e.t==='listen'){
      body='<button type="button" class="fa-play" data-act="play" aria-label="Qayta eshitish">'+SPK+'<span>Qayta eshitish</span></button><div class="fa-opts">'+shuffle(e.o.map(function(o,j){return j;})).map(function(j){ return '<button type="button" class="fa-opt" data-j="'+j+'" lang="fr">'+esc(e.o[j])+'</button>'; }).join('')+'</div>';
    }else if(e.t==='fill'){
      var parts=String(e.q).split('___');
      body='<div class="fa-q fa-fillq" lang="fr">'+esc(parts[0])+'<input class="fa-in-f" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Javob" size="'+Math.max(4,(e.a[0]||'').length+1)+'">'+esc(parts.slice(1).join('___'))+'</div>'+
        '<div class="fa-keys" aria-label="Fransuzcha harflar">'+['é','è','ê','à','â','ç','ù','û','î','ô','ë','œ',"'"].map(function(c){ return '<button type="button" class="fa-key" data-k="'+esc(c)+'">'+esc(c)+'</button>'; }).join('')+'</div>';
    }else if(e.t==='order'){
      var words=e.a.split(' ').concat(e.d||[]);
      body='<div class="fa-q">'+esc(e.uz)+'</div><div class="fa-ans" aria-label="Sizning javobingiz"></div><div class="fa-tiles">'+shuffle(words.map(function(w,j){return j;})).map(function(j){ return '<button type="button" class="fa-tile" data-w="'+esc(words[j])+'" lang="fr">'+esc(words[j])+'</button>'; }).join('')+'</div>';
    }else if(e.t==='match'){
      var left=shuffle(e.pairs.map(function(p,j){return j;})), right=shuffle(e.pairs.map(function(p,j){return j;}));
      body='<div class="fa-match"><div>'+left.map(function(j){ return '<button type="button" class="fa-m l" data-p="'+j+'" lang="fr">'+esc(e.pairs[j][0])+'</button>'; }).join('')+'</div><div>'+right.map(function(j){ return '<button type="button" class="fa-m r" data-p="'+j+'">'+esc(e.pairs[j][1])+'</button>'; }).join('')+'</div></div>';
    }else if(e.t==='write'){
      body='<div class="fa-q">'+esc(e.task)+'</div><textarea class="fa-ta" rows="3" lang="fr" spellcheck="false" placeholder="Fransuzcha yozing..." aria-label="Javobingiz"></textarea>'+
        '<div class="fa-keys">'+['é','è','ê','à','ç','ù','ô',"'"].map(function(c){ return '<button type="button" class="fa-key" data-k="'+esc(c)+'">'+esc(c)+'</button>'; }).join('')+'</div>';
    }
    var needCheck=(e.t==='fill'||e.t==='order'||e.t==='write');
    V.el.innerHTML=head('',prog)+
      '<div class="fa-body"><div class="fa-in fa-exw"><div class="fa-lbl">'+label+again+'</div>'+body+'</div></div>'+
      '<div class="fa-foot" id="faFoot">'+(needCheck?'<button type="button" class="fa-main" data-act="check" disabled>Tekshirish</button>':(e.t==='write'?'':'<div class="fa-hint">'+(e.t==='match'?'Chapdan so\'zni, o\'ngdan tarjimasini bosing':'Javobni bosing')+'</div>'))+
      (e.t==='write'?'<button type="button" class="fa-skip" data-act="skipw">O\'tkazib yuborish</button>':'')+'</div>';
    bindCommon(); bindEx(e);
  }
  function bindEx(e){
    var el=V.el, chk=el.querySelector('[data-act="check"]');
    if(e.t==='mc'||e.t==='listen'){
      el.querySelectorAll('.fa-opt').forEach(function(b){ b.addEventListener('click',function(){
        if(V.answered) return;
        var j=Number(b.getAttribute('data-j')), ok=(j===e.a);
        b.classList.add(ok?'ok':'bad');
        if(!ok){ var r=el.querySelector('.fa-opt[data-j="'+e.a+'"]'); if(r) r.classList.add('ok'); }
        el.querySelectorAll('.fa-opt').forEach(function(x){ x.disabled=true; });
        if(e.t==='listen') say(e.say);
        result(ok, ok?'':('To\'g\'ri javob: <b lang="fr">'+esc(e.o[e.a])+'</b>'), e.why);
      }); });
      if(e.t==='listen'){ var p=el.querySelector('[data-act="play"]'); if(p) p.addEventListener('click',function(){ say(e.say); }); setTimeout(function(){ if(V&&V.cur&&V.cur.e===e) say(e.say); },350); }
    }else if(e.t==='fill'){
      var inp=el.querySelector('.fa-in-f');
      var upd=function(){ chk.disabled=!inp.value.trim(); };
      inp.addEventListener('input',upd);
      inp.addEventListener('keydown',function(ev){ if(ev.key==='Enter' && !chk.disabled){ ev.preventDefault(); chk.click(); } });
      keys(el, inp, upd);
      setTimeout(function(){ try{ inp.focus({preventScroll:true}); }catch(_){} },320);
      chk.addEventListener('click',function(){
        if(V.answered){ return; }
        var v=norm(inp.value), ok=e.a.some(function(a){ return norm(a)===v; });
        inp.disabled=true; inp.classList.add(ok?'ok':'bad');
        var exact=ok && e.a.some(function(a){ return a.trim().toLowerCase()===inp.value.trim().toLowerCase().replace(/[’]/g,"'"); });
        var note=ok&&!exact?('Yozilishi: <b lang="fr">'+esc(e.a[0])+'</b>'):'';
        result(ok, ok?note:('To\'g\'ri javob: <b lang="fr">'+esc(e.a[0])+'</b>'), e.why);
      });
    }else if(e.t==='order'){
      var ans=el.querySelector('.fa-ans'), tiles=el.querySelector('.fa-tiles');
      var upd2=function(){ chk.disabled=!ans.children.length; };
      var move=function(t){ if(V.answered) return; (t.parentNode===tiles?ans:tiles).appendChild(t); sfx('tap'); upd2(); };
      el.querySelectorAll('.fa-tile').forEach(function(t){ t.addEventListener('click',function(){ move(t); }); });
      chk.addEventListener('click',function(){
        if(V.answered) return;
        var got=[].map.call(ans.children,function(t){ return t.getAttribute('data-w'); }).join(' ');
        var ok=norm(got)===norm(e.a);
        ans.classList.add(ok?'ok':'bad');
        result(ok, ok?'':('To\'g\'ri gap: <b lang="fr">'+esc(e.a)+'</b>'), e.why);
        if(ok) say(e.a);
      });
    }else if(e.t==='match'){
      var sel=null, left=e.pairs.length, miss=false;
      el.querySelectorAll('.fa-m').forEach(function(b){ b.addEventListener('click',function(){
        if(b.classList.contains('ok')) return;
        if(b.classList.contains('l')){ el.querySelectorAll('.fa-m.l.sel').forEach(function(x){ x.classList.remove('sel'); }); b.classList.add('sel'); sel=b; say(b.textContent); return; }
        if(!sel){ b.classList.add('shake'); setTimeout(function(){ b.classList.remove('shake'); },380); return; }
        if(sel.getAttribute('data-p')===b.getAttribute('data-p')){
          sel.classList.remove('sel'); sel.classList.add('ok'); b.classList.add('ok'); sel.disabled=true; b.disabled=true; sel=null; left--; sfx('tap');
          if(!left) result(!miss, miss?'Juftlar topildi, lekin xato ham bo\'ldi.':'', '');
        }else{
          miss=true; b.classList.add('bad'); sel.classList.add('bad'); var s=sel;
          setTimeout(function(){ b.classList.remove('bad'); s.classList.remove('bad'); },420); sfx('wrong');
        }
      }); });
    }else if(e.t==='write'){
      var ta=el.querySelector('.fa-ta'), foot=el.querySelector('#faFoot');
      foot.insertAdjacentHTML('afterbegin','<button type="button" class="fa-main" data-act="wcheck" disabled>Tekshirish</button>');
      var wb=foot.querySelector('[data-act="wcheck"]');
      ta.addEventListener('input',function(){ wb.disabled=ta.value.trim().length<4; });
      keys(el, ta, function(){ wb.disabled=ta.value.trim().length<4; });
      foot.querySelector('[data-act="skipw"]').addEventListener('click',function(){ V.i++; renderEx(); });
      wb.addEventListener('click',async function(){
        if(V.answered) return;
        wb.disabled=true; wb.innerHTML='<span class="fa-spin"></span>Tekshirilmoqda';
        var r=null; try{ r=await (window.__wdAI?window.__wdAI({mode:'fr_grammar_check',task:e.task,sentence:ta.value.trim().slice(0,300)}):null); }catch(_){}
        if(!V) return;
        if(!r || r.__error || typeof r.correct!=='boolean'){
          resultWrite(null, '', 'AI hozir tekshira olmadi. Namuna javob bilan solishtiring: <b lang="fr">'+esc(e.model)+'</b>');
        }else{
          resultWrite(r.correct, r.correction||'', (r.tip?esc(r.tip):'')+(r.correct?'':'<br>Namuna: <b lang="fr">'+esc(e.model)+'</b>'));
        }
      });
    }
  }
  function keys(el, inp, cb){
    el.querySelectorAll('.fa-key').forEach(function(k){ k.addEventListener('mousedown',function(ev){ ev.preventDefault(); }); k.addEventListener('click',function(){
      if(inp.disabled) return;
      var c=k.getAttribute('data-k'), s=inp.selectionStart==null?inp.value.length:inp.selectionStart, en=inp.selectionEnd==null?s:inp.selectionEnd;
      inp.value=inp.value.slice(0,s)+c+inp.value.slice(en); try{ inp.setSelectionRange(s+c.length,s+c.length); inp.focus({preventScroll:true}); }catch(_){} cb&&cb();
    }); });
  }
  function result(ok, msg, why){
    if(!V||V.answered) return; V.answered=true;
    var it=V.cur;
    if(ok){ if(!V.wrongOnce[it.k]) V.firstOk++; sfx('correct'); }
    else{
      sfx('wrong'); try{ navigator.vibrate&&navigator.vibrate(30); }catch(_){}
      if(!V.wrongOnce[it.k]){ V.wrongOnce[it.k]=1; V.mistakes.push(it.e); }
      if(!V.retried[it.k]){ V.retried[it.k]=1; V.q.push(it); }   // xato mashq oxirida yana bir marta beriladi
    }
    var foot=V.el.querySelector('#faFoot');
    foot.className='fa-foot fb '+(ok?'ok':'bad');
    foot.innerHTML='<div class="fa-fb"><b>'+(ok?['Barakalla!','To\'g\'ri!','Zo\'r!','Aynan shunday!'][Math.floor(Math.random()*4)]:'Unchalik emas')+'</b>'+
      (msg?'<p>'+msg+'</p>':'')+(why?'<p class="why">'+esc(why)+'</p>':'')+'</div><button type="button" class="fa-main" data-act="next">Davom etish</button>';
    var nb=foot.querySelector('[data-act="next"]'); nb.addEventListener('click',function(){ V.i++; renderEx(); });
    setTimeout(function(){ try{ nb.focus({preventScroll:true}); }catch(_){} },50);
  }
  function resultWrite(ok, corr, tip){
    if(!V) return; V.answered=true;
    if(ok===true) sfx('correct'); else if(ok===false) sfx('wrong');
    var foot=V.el.querySelector('#faFoot');
    foot.className='fa-foot fb '+(ok===false?'bad':'ok');
    foot.innerHTML='<div class="fa-fb"><b>'+(ok===true?'Ajoyib, to\'g\'ri yozdingiz!':ok===false?'Kichik tuzatish bor':'Solishtiring')+'</b>'+
      (corr?'<p>To\'g\'ri variant: <b lang="fr">'+esc(corr)+'</b></p>':'')+(tip?'<p class="why">'+tip+'</p>':'')+'</div><button type="button" class="fa-main" data-act="next">Davom etish</button>';
    foot.querySelector('[data-act="next"]').addEventListener('click',function(){ V.i++; renderEx(); });
  }

  /* ---------- Yakun ---------- */
  function finish(){
    var l=V.l, first=!done().has(l.id), score=V.total?Math.round(V.firstOk/V.total*100):100;
    var xp=first?(20+2*V.firstOk):5, coins=first?10:0;
    try{ if(first){ completedPatterns.add(l.id); } }catch(e){}
    try{ addXP(xp); }catch(e){}
    if(coins){ try{ if(window.__wdAddCoins) window.__wdAddCoins(coins,true); }catch(e){} }
    try{ if(first && window.__wdDailyProgress) window.__wdDailyProgress('pattern'); }catch(e){}
    try{ saveState(); }catch(e){}
    try{ sfx(score>=80?'victory':'reward'); }catch(e){}
    if(score>=80){ try{ if(typeof fireConfetti==='function') fireConfetti(); }catch(e){} }
    var nx=L.filter(function(x){ return x.id===l.id+1; })[0];
    var C=2*Math.PI*52, off=C*(1-score/100);
    var mis=V.mistakes.filter(function(e){ return e.t!=='write'&&e.t!=='match'; }).slice(0,4).map(function(e){
      var q=e.t==='order'?esc(e.uz):e.t==='listen'?'Eshitish':String(e.q||'').replace(/<[^>]+>/g,'');
      var a=e.t==='mc'||e.t==='listen'?e.o[e.a]:e.t==='fill'?e.a[0]:e.a;
      return '<li><span>'+esc(q)+'</span><b lang="fr">'+esc(a)+'</b></li>';
    }).join('');
    V.el.innerHTML=head(l.id+'-dars')+
      '<div class="fa-body"><div class="fa-in fa-res">'+
        '<div class="fa-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="t"/><circle cx="60" cy="60" r="52" class="v" style="stroke-dasharray:'+C.toFixed(1)+';stroke-dashoffset:'+off.toFixed(1)+'"/></svg><div><b>'+score+'%</b><span>aniqlik</span></div></div>'+
        '<h1>'+(score>=90?'Mukammal!':score>=70?'Yaxshi natija!':'Dars tugadi')+'</h1>'+
        '<p>'+esc(l.t)+' — '+(first?'yakunlandi.':'takrorlandi.')+(nx&&first?' Keyingi dars ochildi.':'')+'</p>'+
        '<div class="fa-rw"><div><b>+'+xp+'</b><span>XP</span></div>'+(coins?'<div><b>+'+coins+'</b><span>WordCoin</span></div>':'')+'<div><b>'+V.firstOk+'/'+V.total+'</b><span>birinchi urinishda</span></div></div>'+
        (mis?'<div class="fa-mis card"><h4>Yana bir bor qarab chiqing</h4><ul>'+mis+'</ul></div>':'')+
      '</div></div>'+
      '<div class="fa-foot">'+(nx?'<button type="button" class="fa-main" data-act="nextl">Keyingi dars: '+esc(nx.t)+'</button>':'')+
      '<button type="button" class="fa-sec" data-act="close">Ro\'yxatga qaytish</button></div>';
    bindCommon();
    var b=V.el.querySelector('[data-act="nextl"]'); if(b) b.addEventListener('click',function(){ var id=nx.id; closeView(true); renderList(); openLesson(id); });
    try{ renderList(); }catch(e){}
  }
  window.__wdFrOpenLesson=openLesson;

  /* ================= BOSH SAHIFA: FRANSUZ BLOKI ================= */
  window.__wdFrHomeHtml=function(){
    var n=0; L.forEach(function(l){ if(done().has(l.id)) n++; });
    var nx=nextId(), cur=nx?L.filter(function(l){return l.id===nx;})[0]:null;
    return '<button type="button" class="fa-home card" id="faHome">'+
      '<span class="fa-home-ic" aria-hidden="true"><span class="ll-flag big ll-fr"><i></i><i></i><i></i></span></span>'+
      '<span class="fa-home-t"><small>Grammatika · A1</small><b>'+(cur?esc(cur.id+'. '+cur.t):'A1 kursi tugadi')+'</b><span>'+n+' / '+L.length+' dars · '+(cur?cur.mins+' daqiqa':'takrorlash mumkin')+'</span>'+
      '<span class="fa-bar"><i style="width:'+Math.round(n/L.length*100)+'%"></i></span></span>'+
      '<span class="fa-home-go">'+(n?'Davom':'Boshlash')+'</span></button>'+
      '<div class="hub-lbl">Fransuz asboblari</div>'+
      '<div class="hub3 fa-tools">'+
        '<button class="hubt" id="faConj" type="button"><div class="hubt-ic fa-c1"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h10M4 18h7"/><path d="M17 15l2 2 3-4"/></svg></div><b>Fe\'l tuslash</b><span>Istalgan fe\'l jadvali</span></button>'+
        '<button class="hubt" id="faNum" type="button"><div class="hubt-ic fa-c2"><svg viewBox="0 0 24 24"><path d="M7 5v14M4 8l3-3M12 8a2.5 2.5 0 1 1 4.5 1.5L12 15h5M15 19h0"/></svg></div><b>Raqamlar</b><span>Eshitib yozish</span></button>'+
        '<button class="hubt" id="faGender" type="button"><div class="hubt-ic fa-c3"><svg viewBox="0 0 24 24"><circle cx="8" cy="10" r="4"/><circle cx="16" cy="14" r="4"/></svg></div><b>le yoki la?</b><span>Jinsni topish</span></button>'+
        '<button class="hubt" id="faListen" type="button"><div class="hubt-ic fa-c4"><svg viewBox="0 0 24 24"><path d="M5 13v-1a7 7 0 0 1 14 0v1"/><rect x="3.5" y="13" width="4" height="7" rx="1.6"/><rect x="16.5" y="13" width="4" height="7" rx="1.6"/></svg></div><b>Tinglash</b><span>'+((window.__WD_FR_LISTEN||[]).length?(window.__WD_FR_LISTEN.length+' dars'):'Tez orada')+'</span></button>'+
      '</div>';
  };
  window.__wdFrHomeBind=function(sec){
    var h=sec.querySelector('#faHome'); if(h) h.addEventListener('click',function(){ var id=nextId()||1; openLesson(id); });
    var c=sec.querySelector('#faConj'); if(c) c.addEventListener('click',function(){ if(window.__wdFrConj) window.__wdFrConj(); });
    var nm=sec.querySelector('#faNum'); if(nm) nm.addEventListener('click',function(){ if(window.__wdFrNumbers) window.__wdFrNumbers(); });
    var g=sec.querySelector('#faGender'); if(g) g.addEventListener('click',function(){ if(window.__wdFrGender) window.__wdFrGender(); });
    var ls=sec.querySelector('#faListen'); if(ls) ls.addEventListener('click',function(){
      if((window.__WD_FR_LISTEN||[]).length && window.__wdOpenListening) window.__wdOpenListening(0);
      else toast("Fransuzcha tinglash darslari tayyorlanmoqda");
    });
  };

  /* Agar patterns ekrani ochiq bo'lsa yoki keyin ochilsa — yangi ro'yxat */
  try{ renderList(); }catch(e){}
})();

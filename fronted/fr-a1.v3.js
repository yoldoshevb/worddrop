/* ========== FRANSUZ TILI · A1 GRAMMATIKA v3 (bosqichli darslar, takrorlash, gapirish, yakuniy test) ==========
   Faqat o'rganish tili fransuz bo'lganda ishlaydi. Ingliz tilidagi "Shablonlar" o'zgarmaydi.
   Mazmun: fr-a1-u1..u5.v2.js (window.__WD_FR_A1). Progress: completedPatterns (dars id: 101–120).
   Dars oqimi: kirish → nazariya bosqichlari (har ekranda bitta tushuncha) → konspekt → mashqlar → natija. */
(function(){
  if(window.__wdLearnLang!=='fr') return;
  var L=(window.__WD_FR_A1||[]).slice().sort(function(a,b){return a.id-b.id;}), UNITS=window.__WD_FR_UNITS||{};

  /* ---------- yordamchilar ---------- */
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function norm(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’ʼ`]/g,"'").replace(/œ/g,'oe').replace(/[.,!?;:«»"]/g,' ').replace(/\s*'\s*/g,"'").replace(/\s+/g,' ').trim(); }
  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function say(t){ try{ if(window.__wdSpeakNative) window.__wdSpeakNative(String(t).replace(/\s*\/\s*/g,', ')); }catch(e){} }
  function sfx(n){ try{ if(window.__wdSoundOn!==false && typeof SFX!=='undefined') SFX.play(n); }catch(e){} }
  function toast(m){ try{ showToast(m, (IC&&(IC.check||IC.info))||''); }catch(e){} }
  function done(){ try{ return completedPatterns; }catch(e){ return new Set(); } }
  function isAdmin(){ try{ return /^bexruzyoldoshev@yahoo\.com$/i.test((window.__wdAuthEmail&&window.__wdAuthEmail())||''); }catch(e){ return false; } }
  function idx(id){ for(var i=0;i<L.length;i++) if(L[i].id===id) return i; return -1; }
  function unlocked(id){
    var i=idx(id); if(i<=0) return true;
    if(done().has(id)||done().has(L[i-1].id)) return true;
    try{ if(typeof promoActive==='function'&&promoActive()) return true; }catch(e){}
    return isAdmin();
  }
  /* ---------- Takrorlash jadvali (oraliqli takrorlash): {darsId:{s:bosqich, due:vaqt}} ---------- */
  var DAY=864e5, INT=[1,3,7,21,60];
  function rev(){
    if(!window.__wdGrRev){
      try{ window.__wdGrRev=(typeof SAVED_STATE!=='undefined' && SAVED_STATE && SAVED_STATE.grRev && typeof SAVED_STATE.grRev==='object')?SAVED_STATE.grRev:{}; }catch(e){ window.__wdGrRev={}; }
    }
    return window.__wdGrRev;
  }
  function seedRev(){
    var r=rev(), now=Date.now(), i=0, ch=false;
    L.forEach(function(l){ if(done().has(l.id) && !r[l.id]){ r[l.id]={s:0,due:now+((i++%3)+1)*DAY}; ch=true; } });
    return ch;
  }
  function dueIds(){
    var r=rev(), now=Date.now();
    return Object.keys(r).filter(function(k){ return /^\d+$/.test(k) && r[k] && r[k].due<=now && idx(Number(k))>=0; })
      .sort(function(a,b){ return r[a].due-r[b].due; }).map(Number);
  }
  window.__wdFrDueCount=function(){ return dueIds().length; };
  rev();   // saqlashdan oldin jadval holatdan o'qilgan bo'lsin (aks holda bo'sh yozib yuborilardi)
  function nextId(){ for(var i=0;i<L.length;i++){ if(!done().has(L[i].id)) return L[i].id; } return 0; }
  var I={
    spk:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18.2 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
    chk:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
    lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="10.5" width="13" height="9.5" rx="2.4"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
    back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    bulb:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
    alert:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17.2v.1"/></svg>',
    link:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>',
    book:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/></svg>',
    pen:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
    rep:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15"/><path d="M4 20v-5h5"/></svg>',
    mic:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
    flag:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>'
  };

  /* Tab nomi: Shablonlar → Grammatika */
  try{ var tb=document.querySelector('.tab-btn[data-tab="patterns"] span'); if(tb) tb.textContent='Grammatika'; }catch(e){}

  /* ---------- v1 progressini ko'chirish (1–16 → 101–120) ---------- */
  function migrate(){
    try{
      var cp=done(); if(!cp || !cp.size) return;
      var MAP={1:[101,102],2:[103],3:[104],4:[105],5:[106],6:[107],7:[113],8:[114],9:[112],10:[115],11:[108,109,110],12:[116],13:[117],14:[118],15:[119],16:[120]};
      var ch=false;
      Object.keys(MAP).forEach(function(k){ var o=Number(k); if(cp.has(o)){ cp.delete(o); MAP[k].forEach(function(n){ cp.add(n); }); ch=true; } });
      if(seedRev()) ch=true;
      if(ch){ try{ saveState(); }catch(e){} }
    }catch(e){}
  }
  migrate();

  /* ================= DARSLAR RO'YXATI ================= */
  function reviewCard(){
    var d=dueIds().length; if(!d) return '';
    return '<button type="button" class="card fa-revc" data-rev="1"><span class="fa-revc-ic">'+I.rep+'</span><span class="fa-revc-t"><b>Takrorlash vaqti keldi</b><span>'+d+' ta dars · 5 daqiqa · unutmaslik uchun</span></span><span class="fa-revc-go">Boshlash</span></button>';
  }
  function testCard(){
    var T=window.__WD_FR_TEST; if(!T) return '';
    var best=(rev().__test||{}).best, n=0; L.forEach(function(l){ if(done().has(l.id)) n++; });
    return '<div class="fa-unit"><span class="fa-unit-n">'+I.flag+'</span><div><b>Yakuniy test</b><small>DELF A1 uslubida · '+T.mins+' daqiqa</small></div></div>'+
      '<button type="button" class="card fa-testc" data-test="1"><span class="fa-testc-t"><b>'+esc(T.title)+'</b><span>Tinglash, o\'qish, grammatika va yozish. '+(n<L.length?'Kurs oxirida topshirish tavsiya etiladi, lekin hozir ham sinab ko\'rishingiz mumkin.':'Kursni tugatdingiz — bilimingizni sinang!')+'</span></span>'+
      (best!=null?'<span class="fa-testc-s"><b>'+best+'</b><i>eng yaxshi</i></span>':'<span class="fa-revc-go">Boshlash</span>')+'</button>';
  }
  function renderList(){
    migrate();   // bulutdan eski (v1) holat kelsa ham
    var sec=screens.patterns; if(!sec) return;
    var sc=0; try{ var o=sec.querySelector('.sscroll'); if(o) sc=o.scrollTop; }catch(e){}
    var n=0; L.forEach(function(l){ if(done().has(l.id)) n++; });
    var nx=nextId(), cur=nx?L[idx(nx)]:null;
    var pct=Math.round(n/L.length*100);
    var hero='<div class="fa-hero card">'+
      '<div class="fa-hero-top"><span class="ll-flag ll-fr" aria-hidden="true"><i></i><i></i><i></i></span><span class="fa-hero-k">A1 · noldan boshlab</span><span class="fa-hero-n">'+n+'/'+L.length+'</span></div>'+
      (cur?'<small class="fa-hero-s">'+(n?'Keyingi dars':'Birinchi dars')+' · '+cur.u+'-bo\'lim</small>':'')+
      '<h3>'+(cur?esc(cur.t):'A1 kursi tugadi')+'</h3>'+
      '<p>'+(cur?esc(cur.goal):'Barcha '+L.length+' darsni yakunladingiz. Istalgan darsni takrorlashingiz mumkin.')+'</p>'+
      '<div class="fa-bar"><i style="width:'+pct+'%"></i></div>'+
      '<div class="fa-hero-b"><span>'+(cur?cur.steps.length+' bosqich · '+cur.ex.length+' mashq · '+cur.mins+' daqiqa':'Barakalla!')+'</span>'+(cur?'<button class="fa-cta" data-open="'+cur.id+'" type="button">'+(n?'Davom etish':'Boshlash')+'</button>':'')+'</div></div>';
    var rows='', lastU=0;
    L.forEach(function(l){
      if(l.u!==lastU){
        lastU=l.u;
        var inU=L.filter(function(x){return x.u===l.u;}), dU=inU.filter(function(x){return done().has(x.id);}).length;
        rows+='<div class="fa-unit"><span class="fa-unit-n">'+l.u+'</span><div><b>'+esc(UNITS[l.u]||'')+'</b><small>'+dU+' / '+inU.length+' dars</small></div>'+
          '<span class="fa-unit-ring" style="--p:'+Math.round(dU/inU.length*100)+'"></span></div>';
      }
      var d=done().has(l.id), ul=unlocked(l.id), isNext=(l.id===nx), num=idx(l.id)+1;
      rows+='<button type="button" class="card fa-row '+(d?'done':ul?'open':'locked')+(isNext?' next':'')+'" data-open="'+l.id+'"'+(ul?'':' aria-disabled="true"')+'>'+
        '<span class="fa-idx">'+(d?I.chk:ul?num:I.lock)+'</span>'+
        '<span class="fa-rt"><b>'+esc(l.t)+'</b><i lang="fr">'+esc(l.fr)+'</i></span>'+
        '<span class="fa-min">'+l.mins+' daq</span></button>';
    });
    sec.innerHTML='<div class="shd"><div><h1>Grammatika</h1><p>Fransuz tili · noldan A1 gacha</p></div>'+(window.__wdLangChipHtml?window.__wdLangChipHtml():'')+'</div>'+
      '<div class="sscroll fa-list">'+hero+
      reviewCard()+
      '<div class="fa-legend card"><span class="fa-pr-demo">boŋjur</span><p>Har bir fransuzcha so\'z ostida uning <b>o\'qilishi</b> o\'zbek harflarida yozilgan. <b>ö, ü, ŋ</b> belgilari 1-darsda tushuntiriladi.</p></div>'+
      rows+testCard()+'<div style="height:18px"></div></div>';
    sec.querySelectorAll('[data-open]').forEach(function(b){ b.addEventListener('click',function(){ openLesson(Number(b.getAttribute('data-open'))); }); });
    sec.querySelectorAll('[data-rev]').forEach(function(b){ b.addEventListener('click',startReview); });
    sec.querySelectorAll('[data-test]').forEach(function(b){ b.addEventListener('click',openTest); });
    var ch=sec.querySelector('#llChip'); if(ch) ch.addEventListener('click',function(){ if(window.__wdOpenLangSheet) window.__wdOpenLangSheet(); });
    if(sc){ try{ sec.querySelector('.sscroll').scrollTop=sc; }catch(e){} }
  }
  try{ renderPatterns=renderList; }catch(e){}
  window.renderPatterns=renderList;
  window.__wdFrRenderList=renderList;

  /* ================= BLOKLAR ================= */
  function glossHtml(g){
    if(!g) return '';
    return '<div class="fa-gl">'+String(g).split('|').map(function(p){ var a=p.split('='); return '<span><b lang="fr">'+esc(a[0])+'</b><i>'+esc(a.slice(1).join('='))+'</i></span>'; }).join('')+'</div>';
  }
  function exItem(e){
    return '<div class="fa-exr"><button type="button" class="fa-spk" data-say="'+esc(e[0])+'" aria-label="Eshitish: '+esc(e[0])+'">'+I.spk+'</button>'+
      '<div><b lang="fr">'+esc(e[0])+'</b>'+(e[1]?'<span class="fa-pr">'+esc(e[1])+'</span>':'')+'<span class="fa-tr">'+esc(e[2]||'')+'</span>'+glossHtml(e[3])+'</div></div>';
  }
  function block(b){
    switch(b.k){
      case 'p': return '<p class="fa-p">'+b.t+'</p>';
      case 'ex': return '<div class="fa-exs">'+b.items.map(exItem).join('')+'</div>';
      case 'tb':
        var h=b.h&&b.h.some(function(x){return x;})?'<thead><tr>'+b.h.map(function(x){return '<th>'+esc(x)+'</th>';}).join('')+'</tr></thead>':'';
        return '<div class="fa-tbw"><table class="fa-tb">'+h+'<tbody>'+b.r.map(function(r){ return '<tr>'+r.map(function(c,ci){ return '<td'+(ci===0?' lang="fr"':'')+'>'+esc(c)+'</td>'; }).join('')+'</tr>'; }).join('')+'</tbody></table></div>';
      case 'grid': return '<div class="fa-grid">'+b.items.map(function(it){ return '<button type="button" class="fa-gc" data-say="'+esc(it[1])+'" aria-label="'+esc(it[0]+' — '+it[1])+'"><b>'+esc(it[0])+'</b><span lang="fr">'+esc(it[1])+'</span><i>'+esc(it[2])+'</i></button>'; }).join('')+'</div>';
      case 'formula': return '<div class="fa-fx">'+b.parts.map(function(p){ return '<span class="fx-'+(p[1]||'o')+'">'+esc(p[0])+'</span>'; }).join('')+'</div>';
      case 'dialog': return '<div class="fa-dlg">'+b.lines.map(function(l,i){
        return '<div class="fa-dl '+(i%2?'r':'l')+'"><small>'+esc(l[0])+'</small><button type="button" class="fa-bub" data-say="'+esc(l[1])+'"><b lang="fr">'+esc(l[1])+'</b><span class="fa-pr">'+esc(l[2])+'</span><span class="fa-tr">'+esc(l[3])+'</span><em>'+I.spk+'</em></button></div>'; }).join('')+'</div>';
      case 'tip': return '<div class="fa-call tip">'+I.bulb+'<div><b>Eslatma</b><p>'+b.t+'</p></div></div>';
      case 'uz': return '<div class="fa-call uz">'+I.link+'<div><b>O\'zbek tili bilan solishtiring</b><p>'+b.t+'</p></div></div>';
      case 'memo': return '<div class="fa-call memo">'+I.star+'<div><b>Yodlash usuli</b><p>'+b.t+'</p></div></div>';
      case 'warn': return '<div class="fa-warn"><div class="fa-wh">'+I.alert+'<b>Ko\'p uchraydigan xato</b></div>'+
        '<div class="fa-wr bad">'+I.x+'<span lang="fr">'+esc(b.bad)+'</span></div><div class="fa-wr good">'+I.chk+'<span lang="fr">'+esc(b.good)+'</span></div>'+(b.t?'<p>'+esc(b.t)+'</p>':'')+'</div>';
      case 'chk': return '<div class="fa-chk" data-a="'+b.a+'"><div class="fa-chk-h">'+I.pen+'<b>O\'zingizni tekshiring</b></div><p>'+b.q+'</p><div class="fa-chk-o">'+
        b.o.map(function(o,j){ return '<button type="button" data-j="'+j+'" lang="fr">'+esc(o)+'</button>'; }).join('')+'</div><div class="fa-chk-r" aria-live="polite" data-why="'+esc(b.why||'')+'"></div></div>';
    }
    return '';
  }
  function bindBlocks(root){
    root.querySelectorAll('[data-say]').forEach(function(b){ b.addEventListener('click',function(ev){ ev.stopPropagation(); say(b.getAttribute('data-say')); b.classList.add('play'); setTimeout(function(){ b.classList.remove('play'); },600); }); });
    root.querySelectorAll('.fa-chk').forEach(function(c){
      var a=Number(c.getAttribute('data-a'));
      c.querySelectorAll('.fa-chk-o button').forEach(function(btn){ btn.addEventListener('click',function(){
        if(c.classList.contains('answered')) return;
        var j=Number(btn.getAttribute('data-j')), ok=j===a; c.classList.add('answered');
        btn.classList.add(ok?'ok':'bad'); if(!ok){ var r=c.querySelector('[data-j="'+a+'"]'); if(r) r.classList.add('ok'); }
        sfx(ok?'correct':'wrong');
        var why=c.querySelector('.fa-chk-r').getAttribute('data-why');
        c.querySelector('.fa-chk-r').innerHTML='<b class="'+(ok?'ok':'bad')+'">'+(ok?'To\'g\'ri!':'Unchalik emas')+'</b>'+(why?' '+esc(why):'');
      }); });
    });
  }

  /* ================= DARS OYNASI ================= */
  var V=null, PASS=60;   // darsni yakunlash uchun kamida 60% to'g'ri javob
  function openLesson(id){
    if(!unlocked(id)){ toast("Avval oldingi darsni yakunlang"); return; }
    var l=L[idx(id)]; if(!l) return;
    closeView(true);
    var el=document.createElement('div'); el.className='fa-view'; el.setAttribute('role','dialog'); el.setAttribute('aria-label',l.t);
    document.body.appendChild(el); document.body.classList.add('fa-open');
    V={l:l, el:el, si:-1, q:[], i:0, firstOk:0, total:0, wrongOnce:{}, retried:{}, answered:false, mistakes:[]};
    renderIntro();
    requestAnimationFrame(function(){ el.classList.add('on'); });
  }
  function closeView(instant){
    if(!V||!V.el){ V=null; return; }
    if(V.stopRec){ try{ V.stopRec(); }catch(e){} }
    try{ if(window.__wdFrStop) window.__wdFrStop(); }catch(e){}
    var el=V.el; V=null; TS=null; document.body.classList.remove('fa-open');
    try{ speechSynthesis.cancel(); }catch(e){}
    if(instant){ el.remove(); return; }
    el.classList.remove('on'); setTimeout(function(){ el.remove(); },300);
    renderList();
  }
  function headBar(title, segs, cur, closeIcon){
    var bar='';
    if(segs){ bar='<div class="fa-segs" role="progressbar" aria-valuemin="0" aria-valuemax="'+segs+'" aria-valuenow="'+(cur+1)+'">'; for(var i=0;i<segs;i++) bar+='<i class="'+(i<cur?'d':i===cur?'c':'')+'"></i>'; bar+='</div>'; }
    return '<div class="fa-head"><button class="fa-x" type="button" data-act="close" aria-label="Yopish">'+(closeIcon?I.close:I.back)+'</button>'+
      (title?'<h2>'+esc(title)+'</h2>':'')+bar+'</div>';
  }
  function bindClose(){ V.el.querySelectorAll('[data-act="close"]').forEach(function(b){ b.addEventListener('click',function(){ closeView(); }); }); }

  function renderIntro(){
    var l=V.l, d=done().has(l.id), num=idx(l.id)+1;
    V.el.innerHTML=headBar(num+'-dars')+
      '<div class="fa-body"><div class="fa-in">'+
        '<div class="fa-title"><span class="fa-uk">'+l.u+'-bo\'lim · '+esc(UNITS[l.u]||'')+'</span><h1>'+esc(l.t)+'</h1><i lang="fr">'+esc(l.fr)+'</i>'+
        '<div class="fa-meta"><span>'+l.steps.length+' bosqich</span><span>'+l.ex.length+' mashq</span><span>'+l.mins+' daqiqa</span>'+(d?'<span class="ok">Yakunlangan</span>':'')+'</div></div>'+
        '<div class="fa-goal card"><b>Bu darsda</b><p>'+esc(l.goal)+'</p>'+(l.why?'<b>Nega kerak</b><p>'+esc(l.why)+'</p>':'')+'</div>'+
        '<ol class="fa-plan">'+l.steps.map(function(s,i){ return '<li><button type="button" data-step="'+i+'"><span>'+(i+1)+'</span>'+esc(s.h)+'</button></li>'; }).join('')+
          '<li><button type="button" data-step="sum"><span>'+I.book+'</span>Konspekt</button></li><li><button type="button" data-step="ex"><span>'+I.pen+'</span>'+l.ex.length+' ta mashq</button></li></ol>'+
      '</div></div>'+
      '<div class="fa-foot"><button type="button" class="fa-main" data-act="go">'+(d?'Darsni qayta o\'tish':'Darsni boshlash')+'</button>'+(d?'<button type="button" class="fa-sec" data-act="exonly">Faqat mashqlar</button>':'')+'</div>';
    bindClose();
    V.el.querySelector('[data-act="go"]').addEventListener('click',function(){ step(0); });
    var eo=V.el.querySelector('[data-act="exonly"]'); if(eo) eo.addEventListener('click',startEx);
    V.el.querySelectorAll('[data-step]').forEach(function(b){ b.addEventListener('click',function(){ var s=b.getAttribute('data-step'); if(s==='sum') summary(); else if(s==='ex') startEx(); else step(Number(s)); }); });
  }
  function step(i){
    var l=V.l, s=l.steps[i]; V.si=i;
    V.el.innerHTML=headBar('', l.steps.length+1, i, true)+
      '<div class="fa-body"><div class="fa-in fa-stepw">'+
        '<div class="fa-sk">'+(i+1)+' / '+l.steps.length+'</div><h2 class="fa-sh">'+esc(s.h)+'</h2>'+
        s.b.map(block).join('')+
      '</div></div>'+
      '<div class="fa-foot row"><button type="button" class="fa-ghost" data-act="prev">'+(i?'Orqaga':'Kirish')+'</button><button type="button" class="fa-main" data-act="next">'+(i<l.steps.length-1?'Keyingisi':'Konspekt')+'</button></div>';
    bindClose(); bindBlocks(V.el);
    V.el.querySelector('[data-act="prev"]').addEventListener('click',function(){ if(i) step(i-1); else renderIntro(); });
    V.el.querySelector('[data-act="next"]').addEventListener('click',function(){ if(i<l.steps.length-1) step(i+1); else summary(); });
    try{ V.el.querySelector('.fa-body').scrollTop=0; }catch(e){}
  }
  function summary(){
    var l=V.l;
    V.el.innerHTML=headBar('', l.steps.length+1, l.steps.length, true)+
      '<div class="fa-body"><div class="fa-in fa-stepw">'+
        '<div class="fa-sk">Konspekt</div><h2 class="fa-sh">Yodda tuting</h2>'+
        '<div class="fa-sum card"><ul>'+l.sum.map(function(s){ return '<li>'+I.chk+'<span>'+esc(s)+'</span></li>'; }).join('')+'</ul></div>'+
        '<p class="fa-p fa-sum-n">Endi '+l.ex.length+' ta mashq: tanlash, to\'ldirish, gap tuzish, juftlash va tinglash. Xato qilgan savolingiz oxirida yana bir marta beriladi.</p>'+
      '</div></div>'+
      '<div class="fa-foot row"><button type="button" class="fa-ghost" data-act="prev">Orqaga</button><button type="button" class="fa-main" data-act="start">Mashqlarni boshlash</button></div>';
    bindClose();
    V.el.querySelector('[data-act="prev"]').addEventListener('click',function(){ step(l.steps.length-1); });
    V.el.querySelector('[data-act="start"]').addEventListener('click',startEx);
  }

  /* ---------- Mashqlar ---------- */
  /* Darsning o'z misollaridan 2 ta gapirish mashqi */
  function speakItems(l){
    var c=[];
    l.steps.forEach(function(s){ s.b.forEach(function(b){ if(b.k==='ex') b.items.forEach(function(e){
      var t=String(e[0]); if(t.length>=4 && t.length<=46 && t.indexOf('/')<0 && t.indexOf('→')<0 && /[a-zà-ÿ]{2}/i.test(t)) c.push({t:'speak',say:t,pr:e[1],uz:e[2]});
    }); }); });
    return shuffle(c).slice(0,2);
  }
  function startEx(){
    V.mode=V.mode||'lesson';
    var list=V.l.ex.slice();
    if(V.mode==='lesson'){
      var sp=speakItems(V.l);
      if(sp[0]) list.splice(Math.floor(list.length/3),0,sp[0]);
      if(sp[1]) list.splice(Math.floor(list.length*2/3),0,sp[1]);
    }
    V.list=list;
    V.q=list.map(function(e,k){ return {e:e,k:k}; }); V.i=0; V.firstOk=0; V.wrongOnce={}; V.retried={}; V.mistakes=[]; V.spokeOk=0;
    V.total=list.filter(function(e){return e.t!=='write'&&e.t!=='speak';}).length;
    renderEx();
  }
  function renderEx(){
    if(!V) return;
    if(V.stopRec){ try{ V.stopRec(); }catch(e){} V.stopRec=null; }
    if(V.i>=V.q.length){ return finish(); }
    var it=V.q[V.i], e=it.e; V.answered=false; V.cur=it;
    var prog=Math.round(V.i/V.q.length*100), again=V.retried[it.k]?'<span class="fa-again">Takrorlash</span>':'';
    var label={mc:"To'g'ri javobni tanlang",fill:"Bo'sh joyni to'ldiring",order:"Fransuzcha gap tuzing",match:"Juftlarini toping",listen:"Eshiting va tanlang",write:"O'zingiz yozing",speak:"Ovoz chiqarib ayting"}[e.t]||'';
    if(V.mode==='rev' && V.src && V.src[it.k]){ var sl=L[idx(V.src[it.k])]; if(sl) label+='<span class="fa-src">'+esc(sl.t)+'</span>'; }
    var body='';
    if(e.t==='mc'){
      body='<div class="fa-q">'+e.q+'</div><div class="fa-opts">'+shuffle(e.o.map(function(o,j){return j;})).map(function(j){ return '<button type="button" class="fa-opt" data-j="'+j+'" lang="fr">'+esc(e.o[j])+'</button>'; }).join('')+'</div>';
    }else if(e.t==='listen'){
      body='<button type="button" class="fa-play" data-act="play" aria-label="Qayta eshitish">'+I.spk+'<span>Qayta eshitish</span></button><div class="fa-opts">'+shuffle(e.o.map(function(o,j){return j;})).map(function(j){ return '<button type="button" class="fa-opt" data-j="'+j+'" lang="fr">'+esc(e.o[j])+'</button>'; }).join('')+'</div>';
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
    }else if(e.t==='speak'){
      body='<div class="fa-spc"><b lang="fr">'+esc(e.say)+'</b>'+(e.pr?'<span class="fa-pr">'+esc(e.pr)+'</span>':'')+'<span class="fa-tr">'+esc(e.uz||'')+'</span>'+
        '<button type="button" class="fa-ghost fa-sp-l" data-act="play">'+I.spk+'Avval eshiting</button></div>'+
        '<button type="button" class="fa-mic" data-act="mic" aria-label="Gapirish">'+I.mic+'</button><div class="fa-mic-s" aria-live="polite">Mikrofonni bosing va iborani ayting</div><div class="fa-heard"></div>';
    }else if(e.t==='write'){
      body='<div class="fa-q">'+esc(e.task)+'</div><textarea class="fa-ta" rows="3" lang="fr" spellcheck="false" placeholder="Fransuzcha yozing..." aria-label="Javobingiz"></textarea>'+
        '<div class="fa-keys">'+['é','è','ê','à','ç','ù','ô',"'"].map(function(c){ return '<button type="button" class="fa-key" data-k="'+esc(c)+'">'+esc(c)+'</button>'; }).join('')+'</div>'+
        '<details class="fa-model"><summary>Namunani ko\'rish</summary><p lang="fr">'+esc(e.model)+'</p></details>';
    }
    var needCheck=(e.t==='fill'||e.t==='order');
    V.el.innerHTML='<div class="fa-head"><button class="fa-x" type="button" data-act="close" aria-label="Yopish">'+I.close+'</button><div class="fa-prog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+prog+'"><i style="width:'+prog+'%"></i></div><span class="fa-cnt">'+(V.i+1)+'/'+V.q.length+'</span></div>'+
      '<div class="fa-body"><div class="fa-in fa-exw"><div class="fa-lbl">'+label+again+'</div>'+body+'</div></div>'+
      '<div class="fa-foot" id="faFoot">'+(needCheck?'<button type="button" class="fa-main" data-act="check" disabled>Tekshirish</button>':(e.t==='write'||e.t==='speak'?'':'<div class="fa-hint">'+(e.t==='match'?'Chapdan fransuzcha so\'zni, o\'ngdan tarjimasini bosing':'Javobni bosing')+'</div>'))+
      (e.t==='write'||e.t==='speak'?'<button type="button" class="fa-skip" data-act="skipw">O\'tkazib yuborish</button>':'')+'</div>';
    bindClose(); bindEx(e);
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
        if(V.answered) return;
        var v=norm(inp.value), ok=e.a.some(function(a){ return norm(a)===v; });
        inp.disabled=true; inp.classList.add(ok?'ok':'bad');
        var full=String(e.q).replace('___',e.a[0]);
        var exact=ok && e.a.some(function(a){ return a.trim().toLowerCase()===inp.value.trim().toLowerCase().replace(/[’]/g,"'"); });
        result(ok, (ok&&exact?'':'To\'liq gap: ')+'<b lang="fr">'+esc(full)+'</b>', e.why, full);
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
        result(ok, (ok?'':'To\'g\'ri gap: ')+'<b lang="fr">'+esc(e.a)+'</b>', e.why, e.a);
        say(e.a);
      });
    }else if(e.t==='match'){
      var sel=null, left=e.pairs.length, miss=false;
      el.querySelectorAll('.fa-m').forEach(function(b){ b.addEventListener('click',function(){
        if(b.classList.contains('ok')) return;
        if(b.classList.contains('l')){ el.querySelectorAll('.fa-m.l.sel').forEach(function(x){ x.classList.remove('sel'); }); b.classList.add('sel'); sel=b; say(b.textContent); return; }
        if(!sel){ b.classList.add('shake'); setTimeout(function(){ b.classList.remove('shake'); },380); return; }
        if(sel.getAttribute('data-p')===b.getAttribute('data-p')){
          sel.classList.remove('sel'); sel.classList.add('ok'); b.classList.add('ok'); sel.disabled=true; b.disabled=true; sel=null; left--; sfx('tap');
          if(!left) result(!miss, miss?'Hammasi topildi, lekin xato ham bo\'ldi.':'', '');
        }else{
          miss=true; b.classList.add('bad'); sel.classList.add('bad'); var s=sel;
          setTimeout(function(){ b.classList.remove('bad'); s.classList.remove('bad'); },420); sfx('wrong');
        }
      }); });
    }else if(e.t==='speak'){
      bindSpeak(e, el);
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
        if(!r || r.__error || typeof r.correct!=='boolean') resultWrite(null, '', 'AI hozir tekshira olmadi. Namuna bilan solishtiring: <b lang="fr">'+esc(e.model)+'</b>');
        else resultWrite(r.correct, r.correction||'', (r.tip?esc(r.tip):'')+(r.correct?'':'<br>Namuna: <b lang="fr">'+esc(e.model)+'</b>'));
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
  function result(ok, msg, why, sayTxt){
    if(!V||V.answered) return; V.answered=true;
    var it=V.cur;
    if(ok){ if(!V.wrongOnce[it.k]) V.firstOk++; sfx('correct'); }
    else{
      sfx('wrong'); try{ navigator.vibrate&&navigator.vibrate(30); }catch(_){}
      if(!V.wrongOnce[it.k]){ V.wrongOnce[it.k]=1; V.mistakes.push(it.e); }
      if(!V.retried[it.k]){ V.retried[it.k]=1; V.q.push(it); }
    }
    var foot=V.el.querySelector('#faFoot');
    foot.className='fa-foot fb '+(ok?'ok':'bad');
    foot.innerHTML='<div class="fa-fb"><div class="fa-fb-h">'+(ok?I.chk:I.x)+'<b>'+(ok?['Barakalla!','To\'g\'ri!','Zo\'r!','Aynan shunday!'][Math.floor(Math.random()*4)]:'Unchalik emas')+'</b>'+
      (sayTxt?'<button type="button" class="fa-fb-s" data-say="'+esc(sayTxt)+'" aria-label="Eshitish">'+I.spk+'</button>':'')+'</div>'+
      (msg?'<p>'+msg+'</p>':'')+(why?'<p class="why">'+esc(why)+'</p>':'')+(ok||!V.retried[it.k]?'':'<p class="why">Bu savol oxirida yana bir marta beriladi.</p>')+'</div><button type="button" class="fa-main" data-act="next">Davom etish</button>';
    bindBlocks(foot);
    var nb=foot.querySelector('[data-act="next"]'); nb.addEventListener('click',function(){ V.i++; renderEx(); });
    setTimeout(function(){ try{ nb.focus({preventScroll:true}); }catch(_){} },50);
  }
  function resultWrite(ok, corr, tip){
    if(!V) return; V.answered=true;
    if(ok===true) sfx('correct'); else if(ok===false) sfx('wrong');
    var foot=V.el.querySelector('#faFoot');
    foot.className='fa-foot fb '+(ok===false?'bad':'ok');
    foot.innerHTML='<div class="fa-fb"><div class="fa-fb-h">'+(ok===false?I.x:I.chk)+'<b>'+(ok===true?'Ajoyib, to\'g\'ri yozdingiz!':ok===false?'Kichik tuzatish bor':'Solishtiring')+'</b></div>'+
      (corr?'<p>To\'g\'ri variant: <b lang="fr">'+esc(corr)+'</b></p>':'')+(tip?'<p class="why">'+tip+'</p>':'')+'</div><button type="button" class="fa-main" data-act="next">Davom etish</button>';
    foot.querySelector('[data-act="next"]').addEventListener('click',function(){ V.i++; renderEx(); });
  }


  /* ================= GAPIRISH MASHQI ================= */
  function spTok(x){ return norm(x).replace(/'/g,' ').replace(/-/g,' ').split(' ').filter(Boolean); }
  function spScore(target, said){
    var t=spTok(target), w=spTok(said), pool={};
    w.forEach(function(x){ pool[x]=(pool[x]||0)+1; });
    var hit=t.map(function(x){ if(pool[x]){ pool[x]--; return true; } return false; });
    return {hit:hit, toks:t, ratio:t.length?hit.filter(Boolean).length/t.length:0};
  }
  function bindSpeak(e, el){
    var foot=el.querySelector('#faFoot'), st=el.querySelector('.fa-mic-s'), heard=el.querySelector('.fa-heard'), mic=el.querySelector('[data-act="mic"]');
    var SRC=window.SpeechRecognition||window.webkitSpeechRecognition, tries=0, rec=null, busy=false;
    function stopRec(){ try{ if(rec) rec.abort(); }catch(_){} }
    V.stopRec=stopRec;
    foot.querySelector('[data-act="skipw"]').addEventListener('click',function(){ stopRec(); V.i++; renderEx(); });
    el.querySelector('[data-act="play"]').addEventListener('click',function(){ say(e.say); });
    setTimeout(function(){ if(V&&V.cur&&V.cur.e===e) say(e.say); },350);
    function selfMode(msg){
      mic.style.display='none'; st.innerHTML=msg;
      if(!foot.querySelector('[data-act="self"]')){
        foot.insertAdjacentHTML('afterbegin','<button type="button" class="fa-main" data-act="self">Ovoz chiqarib aytdim</button>');
        foot.querySelector('[data-act="self"]').addEventListener('click',function(){ V.i++; renderEx(); });
      }
    }
    if(!SRC){ selfMode("Bu qurilmada ovozni tekshirib bo'lmaydi. Iborani eshiting va <b>3 marta ovoz chiqarib</b> takrorlang."); return; }
    mic.addEventListener('click',function(){
      if(V.answered) return;
      if(busy){ try{ rec.stop(); }catch(_){} return; }
      try{ if(window.__wdFrStop) window.__wdFrStop(); if('speechSynthesis' in window) speechSynthesis.cancel(); }catch(_){}
      try{ rec=new SRC(); }catch(_){ selfMode("Mikrofon ishga tushmadi. Iborani <b>3 marta ovoz chiqarib</b> takrorlang."); return; }
      rec.lang='fr-FR'; rec.interimResults=false; rec.maxAlternatives=4; rec.continuous=false;
      busy=true; mic.classList.add('on'); st.textContent="Tinglayapman... gapiring"; heard.innerHTML='';
      var got=false;
      rec.onresult=function(ev){
        got=true; var alts=[];
        try{ var r=ev.results[0]; for(var i=0;i<r.length;i++) if(r[i]&&r[i].transcript) alts.push(r[i].transcript); }catch(_){}
        var best=null;
        alts.forEach(function(a){ var sc=spScore(e.say,a); if(!best||sc.ratio>best.ratio){ best=sc; best.said=a; } });
        if(!best) return;
        tries++;
        heard.innerHTML='<div class="fa-hw" lang="fr">'+best.toks.map(function(t,i){ return '<span class="'+(best.hit[i]?'ok':'miss')+'">'+esc(t)+'</span>'; }).join(' ')+'</div><p>Eshitildi: «'+esc(best.said)+'»</p>';
        if(best.ratio>=0.7){ V.spokeOk++; sfx('correct'); speakDone(true, Math.round(best.ratio*100)); }
        else{
          sfx('wrong');
          if(tries>=3) speakDone(false, Math.round(best.ratio*100));
          else st.textContent="Qizil so'zlarga e'tibor bering va yana urinib ko'ring ("+tries+"/3)";
        }
      };
      rec.onerror=function(ev){
        var er=ev&&ev.error; busy=false; mic.classList.remove('on');
        if(er==='not-allowed'||er==='service-not-allowed') selfMode("Mikrofonga ruxsat berilmadi. Iborani <b>3 marta ovoz chiqarib</b> takrorlang.");
        else if(er==='network') selfMode("Ovozni tekshirish uchun internet va WordDrop hisobiga kirish kerak. Hozircha iborani <b>3 marta ovoz chiqarib</b> takrorlang.");
        else if(er==='no-speech'||er==='audio-capture') st.textContent="Ovoz eshitilmadi. Mikrofonni bosib, balandroq ayting.";
      };
      rec.onend=function(){ busy=false; mic.classList.remove('on'); if(!got && /^Tinglayapman/.test(st.textContent)) st.textContent="Mikrofonni bosing va iborani ayting"; };
      try{ rec.start(); }catch(_){ busy=false; mic.classList.remove('on'); }
    });
  }
  function speakDone(ok, pct){
    if(!V||V.answered) return; V.answered=true;
    var foot=V.el.querySelector('#faFoot');
    foot.className='fa-foot fb '+(ok?'ok':'bad');
    foot.innerHTML='<div class="fa-fb"><div class="fa-fb-h">'+(ok?I.chk:I.x)+'<b>'+(ok?'Zo\'r talaffuz!':'Keyingi safar albatta chiqadi')+'</b></div><p>'+pct+'% so\'z tanildi.'+(ok?'':' Iborani yana bir necha marta eshitib, takrorlang.')+'</p></div><button type="button" class="fa-main" data-act="next">Davom etish</button>';
    foot.querySelector('[data-act="next"]').addEventListener('click',function(){ V.i++; renderEx(); });
  }

  /* ================= TAKRORLASH SESSIYASI ================= */
  function mkView(label){
    closeView(true);
    var el=document.createElement('div'); el.className='fa-view'; el.setAttribute('role','dialog'); el.setAttribute('aria-label',label);
    document.body.appendChild(el); document.body.classList.add('fa-open');
    requestAnimationFrame(function(){ el.classList.add('on'); });
    return el;
  }
  function startReview(){
    var ids=dueIds().slice(0,4);
    if(!ids.length){ toast("Hozircha takrorlash kerak emas"); return; }
    var el=mkView('Takrorlash'), ex=[], src=[];
    var per=ids.length<=1?8:ids.length===2?5:3;
    ids.forEach(function(id){ var l=L[idx(id)]; shuffle(l.ex.filter(function(e){ return e.t!=='write'; })).slice(0,per).forEach(function(e){ ex.push(e); src.push(id); }); });
    var order=shuffle(ex.map(function(e,i){ return i; })), ex2=[], src2={};
    order.forEach(function(i,j){ ex2.push(ex[i]); src2[j]=src[i]; });
    V={l:{id:0,t:'Takrorlash',ex:ex2,steps:[],sum:[]}, el:el, mode:'rev', src:src2, ids:ids, q:[], i:0, firstOk:0, total:0, wrongOnce:{}, retried:{}, answered:false, mistakes:[]};
    startEx();
  }
  function finishReview(){
    var r=rev(), now=Date.now(), per={}, rows='';
    Object.keys(V.src).forEach(function(k){ var id=V.src[k]; per[id]=per[id]||{n:0,bad:0}; per[id].n++; if(V.wrongOnce[k]) per[id].bad++; });
    V.ids.forEach(function(id){
      var p=per[id]||{n:0,bad:0}, cur=r[id]||{s:0}, ok=p.bad===0;
      var st=ok?Math.min((cur.s||0)+1,INT.length-1):0;
      r[id]={s:st,due:now+INT[st]*DAY};
      rows+='<li><span>'+esc(L[idx(id)].t)+'</span><b class="'+(ok?'ok':'bad')+'">'+(ok?'Mustahkam. Keyingi takrorlash '+INT[st]+' kundan keyin':'Xato bor edi — ertaga yana takrorlaymiz')+'</b></li>';
    });
    var xp=V.firstOk*2;
    try{ if(xp) addXP(xp); }catch(e){}
    try{ if(window.__wdDailyProgress) window.__wdDailyProgress('pattern'); }catch(e){}
    try{ saveState(); }catch(e){}
    var score=V.total?Math.round(V.firstOk/V.total*100):100, C=2*Math.PI*52, off=C*(1-score/100), more=dueIds().length;
    sfx(score>=80?'victory':'reward');
    V.el.innerHTML=headBar('Takrorlash')+
      '<div class="fa-body"><div class="fa-in fa-res">'+
        '<div class="fa-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="t"/><circle cx="60" cy="60" r="52" class="v" style="stroke-dasharray:'+C.toFixed(1)+';stroke-dashoffset:'+off.toFixed(1)+'"/></svg><div><b>'+score+'%</b><span>esda qolgan</span></div></div>'+
        '<h1>Takrorlash yakunlandi</h1><p>+'+xp+' XP. Har bir dars uchun keyingi takrorlash vaqti belgilandi.</p>'+
        '<div class="fa-mis card fa-revl"><h4>Darslar holati</h4><ul>'+rows+'</ul></div>'+
      '</div></div>'+
      '<div class="fa-foot">'+(more?'<button type="button" class="fa-main" data-act="more">Yana takrorlash ('+more+' ta dars)</button>':'')+'<button type="button" class="fa-sec" data-act="close">Ro\'yxatga qaytish</button></div>';
    bindClose();
    var m=V.el.querySelector('[data-act="more"]'); if(m) m.addEventListener('click',startReview);
    try{ renderList(); }catch(e){}
  }

  /* ================= A1 YAKUNIY TEST ================= */
  var TS=null;
  function optBtns(e){ return '<div class="fa-opts">'+shuffle(e.o.map(function(o,j){return j;})).map(function(j){ return '<button type="button" class="fa-opt" data-j="'+j+'" lang="fr">'+esc(e.o[j])+'</button>'; }).join('')+'</div>'; }
  function openTest(){
    var T=window.__WD_FR_TEST; if(!T) return;
    var el=mkView(T.title), items=[];
    T.sections.forEach(function(sc){ sc.items.forEach(function(it){ items.push({sec:sc,e:it}); }); });
    V={el:el, mode:'test', l:{id:0,t:T.title}};
    TS={T:T, items:items, i:0, ans:[], plays:{}};
    el.innerHTML=headBar(T.title)+'<div class="fa-body"><div class="fa-in">'+
      '<div class="fa-title"><span class="fa-uk">DELF A1 uslubida</span><h1>'+esc(T.title)+'</h1><div class="fa-meta"><span>'+items.length+' ta savol</span><span>'+T.mins+' daqiqa</span></div></div>'+
      '<div class="fa-goal card"><b>Qanday o\'tadi</b><p>4 qism: tinglash, o\'qish, grammatika va lug\'at, yozish. Test paytida to\'g\'ri javob ko\'rsatilmaydi — natija va xatolar tahlili oxirida chiqadi.</p>'+
      '<b>Baholash</b><p>Har bir qism 25 ball, jami 100. 80 va undan yuqori — A1 darajasi egallangan. Haqiqiy DELF A1 imtihonida o\'tish bali 50.</p></div>'+
      '<ol class="fa-plan">'+T.sections.map(function(sc,i){ return '<li><div class="fa-plan-r"><span>'+(i+1)+'</span>'+esc(sc.t)+' · '+sc.items.length+' ta</div></li>'; }).join('')+'</ol></div></div>'+
      '<div class="fa-foot"><button type="button" class="fa-main" data-act="go">Testni boshlash</button></div>';
    bindClose();
    el.querySelector('[data-act="go"]').addEventListener('click',testItem);
  }
  function testItem(){
    if(!V||!TS) return;
    if(TS.i>=TS.items.length) return testFinish();
    var it=TS.items[TS.i], e=it.e, el=V.el, n=TS.items.length, prog=Math.round(TS.i/n*100);
    var first=(TS.i===0||TS.items[TS.i-1].sec!==it.sec), body='';
    body+='<div class="fa-lbl">'+esc(it.sec.t)+'<span class="fa-src">'+(TS.i+1)+' / '+n+'</span></div>'+(first?'<p class="fa-p fa-secd">'+esc(it.sec.d)+'</p>':'');
    if(e.t==='lq') body+='<button type="button" class="fa-play" data-act="play">'+I.spk+'<span>Eshitish</span></button><div class="fa-plays" aria-live="polite">2 martagacha eshitish mumkin</div><div class="fa-q">'+esc(e.q)+'</div>'+optBtns(e);
    else if(e.t==='rq') body+='<div class="fa-ctx card" lang="fr">'+esc(e.ctx).replace(/\n/g,'<br>')+'</div><div class="fa-q">'+esc(e.q)+'</div>'+optBtns(e);
    else if(e.t==='mc') body+='<div class="fa-q" lang="fr">'+esc(e.q)+'</div>'+optBtns(e);
    else if(e.t==='fill'){ var parts=String(e.q).split('___'); body+='<div class="fa-q fa-fillq" lang="fr">'+esc(parts[0])+'<input class="fa-in-f" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Javob" size="'+Math.max(5,(e.a[0]||'').length+1)+'">'+esc(parts.slice(1).join('___'))+'</div>'+
      '<div class="fa-keys">'+['é','è','ê','à','ç','ù','ô',"'"].map(function(c){ return '<button type="button" class="fa-key" data-k="'+esc(c)+'">'+esc(c)+'</button>'; }).join('')+'</div>'; }
    else if(e.t==='write') body+='<div class="fa-q">'+esc(e.task)+'</div><textarea class="fa-ta" rows="6" lang="fr" spellcheck="false" placeholder="Fransuzcha yozing..." aria-label="Javobingiz"></textarea>'+
      '<div class="fa-keys">'+['é','è','ê','à','ç','ù','ô',"'"].map(function(c){ return '<button type="button" class="fa-key" data-k="'+esc(c)+'">'+esc(c)+'</button>'; }).join('')+'</div>';
    el.innerHTML='<div class="fa-head"><button class="fa-x" type="button" data-act="close" aria-label="Testni to\'xtatish">'+I.close+'</button><div class="fa-prog" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+prog+'"><i style="width:'+prog+'%"></i></div><span class="fa-cnt">'+(TS.i+1)+'/'+n+'</span></div>'+
      '<div class="fa-body"><div class="fa-in fa-exw">'+body+'</div></div>'+
      '<div class="fa-foot" id="faFoot"><button type="button" class="fa-main" data-act="nx" disabled>'+(TS.i===n-1?'Testni yakunlash':'Keyingisi')+'</button>'+(e.t==='write'?'<button type="button" class="fa-skip" data-act="skipw">Yozmasdan yakunlash</button>':'')+'</div>';
    bindClose();
    var nx=el.querySelector('[data-act="nx"]'), val=null;
    el.querySelectorAll('.fa-opt').forEach(function(b){ b.addEventListener('click',function(){
      el.querySelectorAll('.fa-opt.sel').forEach(function(x){ x.classList.remove('sel'); }); b.classList.add('sel'); val=Number(b.getAttribute('data-j')); nx.disabled=false; sfx('tap');
    }); });
    if(e.t==='lq'){
      var pb=el.querySelector('[data-act="play"]'), pl=el.querySelector('.fa-plays');
      pb.addEventListener('click',function(){
        var c=(TS.plays[TS.i]||0); if(c>=2) return;
        TS.plays[TS.i]=c+1; say(e.say);
        pl.textContent=c+1>=2?'Ikki marta eshitildi':'Yana 1 marta eshitish mumkin';
        if(c+1>=2) pb.disabled=true;
      });
    }
    var inp=el.querySelector('.fa-in-f, .fa-ta');
    if(inp){
      var upd=function(){ val=inp.value; nx.disabled=!inp.value.trim(); };
      inp.addEventListener('input',upd); keys(el,inp,upd);
      if(e.t==='fill') inp.addEventListener('keydown',function(ev){ if(ev.key==='Enter'&&!nx.disabled){ ev.preventDefault(); nx.click(); } });
    }
    var sk=el.querySelector('[data-act="skipw"]'); if(sk) sk.addEventListener('click',function(){ TS.ans[TS.i]=''; TS.i++; testItem(); });
    nx.addEventListener('click',function(){ TS.ans[TS.i]=val; TS.i++; testItem(); });
  }
  async function testFinish(){
    var T=TS.T, items=TS.items, sec={}, mis=[];
    V.el.innerHTML=headBar(T.title)+'<div class="fa-body"><div class="fa-in fa-res"><div class="fa-load"><span class="fa-spin big"></span><p>Natija hisoblanmoqda...</p></div></div></div>';
    bindClose();
    var wItem=null, wAns='';
    items.forEach(function(x,i){
      var e=x.e, a=TS.ans[i], ok=false;
      sec[x.sec.id]=sec[x.sec.id]||{t:x.sec.t,n:0,ok:0};
      if(e.t==='write'){ wItem=e; wAns=String(a||'').trim(); return; }
      if(e.t==='fill') ok=e.a.some(function(z){ return norm(z)===norm(a); });
      else ok=(a===e.a);
      sec[x.sec.id].n++; if(ok) sec[x.sec.id].ok++;
      else mis.push({q:e.t==='lq'?('Tinglash: «'+e.say+'» — '+e.q):e.t==='rq'?e.q:String(e.q), a:e.t==='fill'?String(e.q).replace('___',e.a[0]):e.o[e.a]});
    });
    var wScore=0, wNote='';
    if(wItem){
      sec.W={t:'Yozish',n:1,ok:0,pts:0};
      if(wAns.length<4){ wScore=0; wNote='Yozma qism bajarilmadi.'; }
      else{
        var r=null; try{ r=await (window.__wdAI?window.__wdAI({mode:'fr_grammar_check',task:wItem.task,sentence:wAns.slice(0,300)}):null); }catch(_){}
        if(!V||!TS) return;
        var longEnough=wAns.length>=(wItem.min||20);
        if(!r||r.__error||typeof r.correct!=='boolean'){ wScore=longEnough?15:8; wNote='AI hozir tekshira olmadi — ball taxminiy. Namuna bilan solishtiring: '+wItem.model; }
        else if(r.correct){ wScore=longEnough?25:18; wNote=(r.tip||'Yaxshi yozilgan.')+(longEnough?'':' Javob qisqaroq — to\'liq ball uchun 4–5 gap yozing.'); }
        else{ wScore=longEnough?14:8; wNote=(r.tip||'')+(r.correction?' To\'g\'ri variant: '+r.correction:''); }
      }
      sec.W.pts=wScore;
    }
    var total=0, bars='';
    T.sections.forEach(function(sc){
      var x=sec[sc.id]; if(!x) return;
      var pts=sc.id==='W'?x.pts:Math.round(x.ok/x.n*25);
      total+=pts;
      bars+='<div class="fa-sb"><div><b>'+esc(x.t)+'</b><span>'+pts+' / 25'+(sc.id!=='W'?' · '+x.ok+'/'+x.n:'')+'</span></div><i><em style="width:'+Math.round(pts/25*100)+'%"></em></i></div>';
    });
    var r2=rev(), prev=r2.__test||{}, firstPass=!prev.rewarded && total>=60;
    r2.__test={best:Math.max(prev.best||0,total), last:total, at:Date.now(), rewarded:!!(prev.rewarded||firstPass)};
    if(firstPass){ try{ addXP(50); }catch(e){} try{ if(window.__wdAddCoins) window.__wdAddCoins(30,true); }catch(e){} }
    try{ saveState(); }catch(e){}
    sfx(total>=80?'victory':'reward'); if(total>=80){ try{ if(typeof fireConfetti==='function') fireConfetti(); }catch(e){} }
    var verdict=total>=80?['A1 darajasi egallangan!','Asosiy fransuz tilini ishonchli bilasiz. Endi A2 ga tayyorsiz.']:
      total>=60?['A1 ga juda yaqin','Asos bor. Pastdagi xatolar bo\'yicha darslarni takrorlang va testni yana topshiring.']:
      total>=40?['Yaxshi boshlanish','Darslarni ketma-ket o\'tib, takrorlash bo\'limidan foydalaning — keyin natija ancha oshadi.']:
      ['Asoslardan boshlaymiz','Bu normal: test butun A1 kursini qamrab oladi. Darslarni birma-bir o\'tib, keyin qayta urinib ko\'ring.'];
    var C=2*Math.PI*52, off=C*(1-total/100);
    V.el.innerHTML=headBar(T.title)+
      '<div class="fa-body"><div class="fa-in fa-res">'+
        '<div class="fa-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="t"/><circle cx="60" cy="60" r="52" class="v" style="stroke-dasharray:'+C.toFixed(1)+';stroke-dashoffset:'+off.toFixed(1)+'"/></svg><div><b>'+total+'</b><span>100 dan</span></div></div>'+
        '<h1>'+verdict[0]+'</h1><p>'+verdict[1]+(firstPass?' +50 XP, +30 WordCoin.':'')+'</p>'+
        '<div class="fa-sbs card">'+bars+'</div>'+
        (wNote?'<div class="fa-mis card"><h4>Yozma qism</h4><p class="fa-wn" lang="fr">'+esc(wNote)+'</p></div>':'')+
        (mis.length?'<div class="fa-mis card"><h4>Xatolar tahlili ('+mis.length+')</h4><ul>'+mis.map(function(m){ return '<li><span>'+esc(m.q)+'</span><b lang="fr">'+esc(m.a)+'</b></li>'; }).join('')+'</ul></div>':'')+
      '</div></div>'+
      '<div class="fa-foot"><button type="button" class="fa-main" data-act="again">Testni qayta topshirish</button><button type="button" class="fa-sec" data-act="close">Ro\'yxatga qaytish</button></div>';
    bindClose();
    V.el.querySelector('[data-act="again"]').addEventListener('click',openTest);
    try{ renderList(); }catch(e){}
  }
  window.__wdFrOpenTest=openTest;
  window.__wdFrStartReview=startReview;

  /* Tinglash darslari ro'yxati */
  function openListenSheet(){
    var A=window.__WD_FR_LISTEN||[];
    if(!A.length || typeof openSheet!=='function'){ toast("Fransuzcha tinglash darslari yuklanmoqda"); return; }
    var layer=openSheet('<h2>Tinglash darslari</h2><p class="desc">Dialog va e\'lonlarni tinglab, bo\'sh joylarni to\'ldiring.</p><div class="ll-opts">'+
      A.map(function(l,i){ return '<button class="ll-opt" type="button" data-li="'+i+'"><span class="fa-idx">'+(i+1)+'</span><span class="ll-opt-t"><b lang="fr">'+esc(l.title)+'</b><span>'+esc(l.subtitle||'')+'</span></span><svg class="ll-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6 L15 12 L9 18"/></svg></button>'; }).join('')+'</div>');
    try{ layer.querySelectorAll('[data-li]').forEach(function(b){ b.addEventListener('click',function(){ if(typeof closeSheet==='function') closeSheet(); if(window.__wdOpenListening) window.__wdOpenListening(Number(b.getAttribute('data-li'))); }); }); }catch(e){}
  }

  /* ---------- Yakun ---------- */
  function finish(){
    if(V.mode==='rev') return finishReview();
    var l=V.l, wasDone=done().has(l.id), score=V.total?Math.round(V.firstOk/V.total*100):100;
    var pass=score>=PASS, first=!wasDone && pass;
    var xp=(first?(20+2*V.firstOk):5)+2*(V.spokeOk||0), coins=first?10:0;
    try{ if(first){ completedPatterns.add(l.id); rev()[l.id]={s:0,due:Date.now()+DAY}; } }catch(e){}
    try{ addXP(xp); }catch(e){}
    if(coins){ try{ if(window.__wdAddCoins) window.__wdAddCoins(coins,true); }catch(e){} }
    try{ if(first && window.__wdDailyProgress) window.__wdDailyProgress('pattern'); }catch(e){}
    try{ saveState(); }catch(e){}
    sfx(score>=80?'victory':'reward');
    if(score>=80){ try{ if(typeof fireConfetti==='function') fireConfetti(); }catch(e){} }
    var nx=L[idx(l.id)+1];
    var C=2*Math.PI*52, off=C*(1-score/100);
    var mis=V.mistakes.filter(function(e){ return e.t!=='write'&&e.t!=='match'; }).slice(0,5).map(function(e){
      var q=e.t==='order'?esc(e.uz):e.t==='listen'?'Eshitish':esc(String(e.q||'').replace(/<[^>]+>/g,''));
      var a=e.t==='mc'||e.t==='listen'?e.o[e.a]:e.t==='fill'?String(e.q).replace('___',e.a[0]):e.a;
      return '<li><span>'+q+'</span><b lang="fr">'+esc(a)+'</b></li>';
    }).join('');
    V.el.innerHTML=headBar(idx(l.id)+1+'-dars')+
      '<div class="fa-body"><div class="fa-in fa-res">'+
        '<div class="fa-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" class="t"/><circle cx="60" cy="60" r="52" class="v" style="stroke-dasharray:'+C.toFixed(1)+';stroke-dashoffset:'+off.toFixed(1)+'"/></svg><div><b>'+score+'%</b><span>aniqlik</span></div></div>'+
        '<h1>'+(score>=90?'Mukammal!':score>=70?'Yaxshi natija!':pass?'Dars yakunlandi':'Yana bir urinib ko\'ring')+'</h1>'+
        '<p>'+esc(l.t)+' — '+(first?'yakunlandi.':wasDone?'takrorlandi.':'hali yakunlanmadi.')+(nx&&first?' Keyingi dars ochildi.':'')+'</p>'+
        (!pass&&!wasDone?'<div class="fa-retry"><b>Darsni yakunlash uchun kamida '+PASS+'% kerak.</b> Konspektni qayta ko\'rib chiqing, keyin mashqlarni yana bir bor ishlang — bu safar osonroq bo\'ladi.</div>':'')+
        '<div class="fa-rw"><div><b>+'+xp+'</b><span>XP</span></div>'+(coins?'<div><b>+'+coins+'</b><span>WordCoin</span></div>':'')+'<div><b>'+V.firstOk+'/'+V.total+'</b><span>birinchi urinishda</span></div>'+(V.spokeOk?'<div><b>'+V.spokeOk+'</b><span>talaffuz</span></div>':'')+'</div>'+
        (first?'<p class="fa-revn">'+I.rep+'<span>Bu dars ertaga, keyin 3, 7 va 21 kundan keyin qisqa takrorlashga chiqadi — shunda unutilmaydi.</span></p>':'')+
        (mis?'<div class="fa-mis card"><h4>Shularni yana bir bor ko\'ring</h4><ul>'+mis+'</ul></div>':'')+
      '</div></div>'+
      '<div class="fa-foot">'+(!pass&&!wasDone?'<button type="button" class="fa-main" data-act="again">Mashqlarni qayta ishlash</button><button type="button" class="fa-sec" data-act="review">Konspektni ko\'rish</button>':(nx&&unlocked(nx.id)?'<button type="button" class="fa-main" data-act="nextl">Keyingi dars: '+esc(nx.t)+'</button>':''))+
      '<button type="button" class="fa-sec" data-act="close">Ro\'yxatga qaytish</button></div>';
    bindClose();
    var b=V.el.querySelector('[data-act="nextl"]'); if(b) b.addEventListener('click',function(){ var id=nx.id; closeView(true); renderList(); openLesson(id); });
    var ag=V.el.querySelector('[data-act="again"]'); if(ag) ag.addEventListener('click',startEx);
    var rv=V.el.querySelector('[data-act="review"]'); if(rv) rv.addEventListener('click',summary);
    try{ renderList(); }catch(e){}
  }
  window.__wdFrOpenLesson=openLesson;

  /* ================= BOSH SAHIFA: FRANSUZ BLOKI ================= */
  window.__wdFrHomeHtml=function(){
    var n=0; L.forEach(function(l){ if(done().has(l.id)) n++; });
    var nx=nextId(), cur=nx?L[idx(nx)]:null;
    var due=dueIds().length;
    return (due?'<button type="button" class="card fa-revc fa-revh" id="faRev"><span class="fa-revc-ic">'+I.rep+'</span><span class="fa-revc-t"><b>Grammatikani takrorlash</b><span>'+due+' ta dars · 5 daqiqa</span></span><span class="fa-revc-go">Boshlash</span></button>':'')+
      '<button type="button" class="fa-home card" id="faHome">'+
      '<span class="fa-home-ic" aria-hidden="true"><span class="ll-flag big ll-fr"><i></i><i></i><i></i></span></span>'+
      '<span class="fa-home-t"><small>Grammatika · A1</small><b>'+(cur?esc((idx(cur.id)+1)+'. '+cur.t):'A1 kursi tugadi')+'</b><span>'+n+' / '+L.length+' dars · '+(cur?cur.mins+' daqiqa':'takrorlash mumkin')+'</span>'+
      '<span class="fa-bar"><i style="width:'+Math.round(n/L.length*100)+'%"></i></span></span>'+
      '<span class="fa-home-go">'+(n?'Davom':'Boshlash')+'</span></button>'+
      '<div class="hub-lbl">Fransuz asboblari</div>'+
      '<div class="hub3 fa-tools">'+
        '<button class="hubt" id="faConj" type="button"><div class="hubt-ic fa-c1"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h10M4 18h7"/><path d="M17 15l2 2 3-4"/></svg></div><b>Fe\'l tuslash</b><span>Istalgan fe\'l jadvali</span></button>'+
        '<button class="hubt" id="faNum" type="button"><div class="hubt-ic fa-c2"><svg viewBox="0 0 24 24"><path d="M7 5v14M4 8l3-3M12 8a2.5 2.5 0 1 1 4.5 1.5L12 15h5"/></svg></div><b>Raqamlar</b><span>Eshitib yozish</span></button>'+
        '<button class="hubt" id="faGender" type="button"><div class="hubt-ic fa-c3"><svg viewBox="0 0 24 24"><circle cx="8" cy="10" r="4"/><circle cx="16" cy="14" r="4"/></svg></div><b>le yoki la?</b><span>Jinsni topish</span></button>'+
        '<button class="hubt" id="faListen" type="button"><div class="hubt-ic fa-c4"><svg viewBox="0 0 24 24"><path d="M5 13v-1a7 7 0 0 1 14 0v1"/><rect x="3.5" y="13" width="4" height="7" rx="1.6"/><rect x="16.5" y="13" width="4" height="7" rx="1.6"/></svg></div><b>Tinglash</b><span>'+((window.__WD_FR_LISTEN||[]).length?(window.__WD_FR_LISTEN.length+' dars'):'Tez orada')+'</span></button>'+
      '</div>';
  };
  window.__wdFrHomeBind=function(sec){
    var h=sec.querySelector('#faHome'); if(h) h.addEventListener('click',function(){ openLesson(nextId()||L[0].id); });
    var c=sec.querySelector('#faConj'); if(c) c.addEventListener('click',function(){ if(window.__wdFrConj) window.__wdFrConj(); });
    var nm=sec.querySelector('#faNum'); if(nm) nm.addEventListener('click',function(){ if(window.__wdFrNumbers) window.__wdFrNumbers(); });
    var g=sec.querySelector('#faGender'); if(g) g.addEventListener('click',function(){ if(window.__wdFrGender) window.__wdFrGender(); });
    var ls=sec.querySelector('#faListen'); if(ls) ls.addEventListener('click',openListenSheet);
    var rv=sec.querySelector('#faRev'); if(rv) rv.addEventListener('click',startReview);
  };

  try{ renderList(); }catch(e){}
})();

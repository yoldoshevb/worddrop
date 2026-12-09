/* ========== FRANSUZ ASBOBLARI: fe'l tuslash, raqamlar, le yoki la ==========
   Faqat o'rganish tili fransuz bo'lganda. Oynalar fr-a1 dars oynasi uslubida (.fa-view). */
(function(){
  if(window.__wdLearnLang!=='fr') return;
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function norm(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’]/g,"'").trim(); }
  function say(t){ try{ if(window.__wdSpeakNative) window.__wdSpeakNative(t); }catch(e){} }
  function sfx(n){ try{ if(window.__wdSoundOn!==false && typeof SFX!=='undefined') SFX.play(n); }catch(e){} }
  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  var SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18.2 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  var BACK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';

  var VIEW=null;
  function open(title, html){
    close(true);
    var el=document.createElement('div'); el.className='fa-view'; el.setAttribute('role','dialog'); el.setAttribute('aria-label',title);
    el.innerHTML='<div class="fa-head"><button class="fa-x" type="button" data-x aria-label="Orqaga">'+BACK+'</button><h2>'+esc(title)+'</h2></div>'+html;
    document.body.appendChild(el); VIEW=el; document.body.classList.add('fa-open');
    el.querySelector('[data-x]').addEventListener('click',function(){ close(); });
    requestAnimationFrame(function(){ el.classList.add('on'); });
    return el;
  }
  function close(instant){ if(!VIEW) return; var el=VIEW; VIEW=null; document.body.classList.remove('fa-open'); try{ speechSynthesis.cancel(); }catch(e){} if(instant){ el.remove(); return; } el.classList.remove('on'); setTimeout(function(){ el.remove(); },300); }
  function bindSay(root){ root.querySelectorAll('[data-say]').forEach(function(b){ b.addEventListener('click',function(){ say(b.getAttribute('data-say')); }); }); }

  /* ================= FE'L TUSLASH ================= */
  var PR=['je','tu','il / elle','nous','vous','ils / elles'];
  var IRR={
    'être':['suis','es','est','sommes','êtes','sont','été'],
    'avoir':['ai','as','a','avons','avez','ont','eu'],
    'aller':['vais','vas','va','allons','allez','vont','allé'],
    'faire':['fais','fais','fait','faisons','faites','font','fait'],
    'vouloir':['veux','veux','veut','voulons','voulez','veulent','voulu'],
    'pouvoir':['peux','peux','peut','pouvons','pouvez','peuvent','pu'],
    'devoir':['dois','dois','doit','devons','devez','doivent','dû'],
    'venir':['viens','viens','vient','venons','venez','viennent','venu'],
    'revenir':['reviens','reviens','revient','revenons','revenez','reviennent','revenu'],
    'devenir':['deviens','deviens','devient','devenons','devenez','deviennent','devenu'],
    'tenir':['tiens','tiens','tient','tenons','tenez','tiennent','tenu'],
    'prendre':['prends','prends','prend','prenons','prenez','prennent','pris'],
    'apprendre':['apprends','apprends','apprend','apprenons','apprenez','apprennent','appris'],
    'comprendre':['comprends','comprends','comprend','comprenons','comprenez','comprennent','compris'],
    'voir':['vois','vois','voit','voyons','voyez','voient','vu'],
    'savoir':['sais','sais','sait','savons','savez','savent','su'],
    'dire':['dis','dis','dit','disons','dites','disent','dit'],
    'boire':['bois','bois','boit','buvons','buvez','boivent','bu'],
    'mettre':['mets','mets','met','mettons','mettez','mettent','mis'],
    'partir':['pars','pars','part','partons','partez','partent','parti'],
    'sortir':['sors','sors','sort','sortons','sortez','sortent','sorti'],
    'dormir':['dors','dors','dort','dormons','dormez','dorment','dormi'],
    'lire':['lis','lis','lit','lisons','lisez','lisent','lu'],
    'écrire':['écris','écris','écrit','écrivons','écrivez','écrivent','écrit'],
    'connaître':['connais','connais','connaît','connaissons','connaissez','connaissent','connu'],
    'croire':['crois','crois','croit','croyons','croyez','croient','cru'],
    'ouvrir':['ouvre','ouvres','ouvre','ouvrons','ouvrez','ouvrent','ouvert'],
    'offrir':['offre','offres','offre','offrons','offrez','offrent','offert'],
    'recevoir':['reçois','reçois','reçoit','recevons','recevez','reçoivent','reçu'],
    'vivre':['vis','vis','vit','vivons','vivez','vivent','vécu'],
    'courir':['cours','cours','court','courons','courez','courent','couru'],
    'mourir':['meurs','meurs','meurt','mourons','mourez','meurent','mort'],
    'naître':['nais','nais','naît','naissons','naissez','naissent','né'],
    'acheter':['achète','achètes','achète','achetons','achetez','achètent','acheté'],
    'jeter':['jette','jettes','jette','jetons','jetez','jettent','jeté'],
    'rappeler':['rappelle','rappelles','rappelle','rappelons','rappelez','rappellent','rappelé'],
    'appeler':['appelle','appelles','appelle','appelons','appelez','appellent','appelé'],
    'préférer':['préfère','préfères','préfère','préférons','préférez','préfèrent','préféré'],
    'payer':['paie','paies','paie','payons','payez','paient','payé'],
    'envoyer':['envoie','envoies','envoie','envoyons','envoyez','envoient','envoyé'],
    'falloir':['','','faut','','','','fallu'],
    'pleuvoir':['','','pleut','','','','plu']
  };
  var ETRE=['aller','venir','revenir','devenir','arriver','partir','entrer','rentrer','sortir','rester','tomber','naître','mourir','monter','descendre','retourner','passer'];
  var TR={'être':'bo\'lmoq','avoir':'ega bo\'lmoq','aller':'bormoq','faire':'qilmoq','vouloir':'xohlamoq','pouvoir':'qila olmoq','devoir':'majbur bo\'lmoq','venir':'kelmoq','prendre':'olmoq','voir':'ko\'rmoq','savoir':'bilmoq','dire':'aytmoq','boire':'ichmoq','mettre':'qo\'ymoq','partir':'ketmoq','sortir':'chiqmoq','dormir':'uxlamoq','lire':'o\'qimoq','écrire':'yozmoq','parler':'gapirmoq','manger':'yemoq','aimer':'yaxshi ko\'rmoq','habiter':'yashamoq','travailler':'ishlamoq','finir':'tugatmoq','choisir':'tanlamoq','attendre':'kutmoq','vendre':'sotmoq','apprendre':'o\'rganmoq','comprendre':'tushunmoq','connaître':'tanimoq','acheter':'sotib olmoq','appeler':'chaqirmoq','regarder':'qaramoq','écouter':'tinglamoq','jouer':'o\'ynamoq','arriver':'yetib kelmoq','rester':'qolmoq','entrer':'kirmoq'};
  var RIR=['finir','choisir','réussir','grandir','remplir','réfléchir','obéir','punir','rougir','maigrir','grossir','vieillir','agir','bâtir','nourrir','guérir','applaudir','établir','fournir','saisir','unir','accomplir','envahir','rajeunir','ralentir','ravir'];
  function vow(s){ return /^[aeiouyéèêëàâîïôûùœh]/i.test(s); }
  function conj(raw){
    var v=String(raw||'').trim().toLowerCase().replace(/\s+/g,' ').replace(/[’]/g,"'");
    var refl=false;
    if(/^se /.test(v)){ refl=true; v=v.slice(3); } else if(/^s'/.test(v)){ refl=true; v=v.slice(2); }
    if(!/^[a-zàâäçéèêëîïôöûùüÿœ]+$/.test(v)) return {err:"Fe'lni infinitiv shaklida yozing: parler, finir, prendre, se lever..."};
    var p=null, pp='', kind='';
    if(IRR[v]){ p=IRR[v].slice(0,6); pp=IRR[v][6]; kind='noto\'g\'ri fe\'l'; }
    else if(/er$/.test(v) && v.length>2){
      var s=v.slice(0,-2), sn=s;
      if(/g$/.test(s)) sn=s+'e'; else if(/c$/.test(s)) sn=s.slice(0,-1)+'ç';
      /* lever → je lève, espérer → j'espère: e/é + bitta undosh bo'lsa je/tu/il/ils da è */
      var m=s.match(/^(.*)([eé])([^aeiouyéèê]|br|tr|vr|gl|gn)$/), sc=s;
      if(m && m[1].length) sc=m[1]+'è'+m[3];
      p=[sc+'e',sc+'es',sc+'e',sn+'ons',s+'ez',sc+'ent']; pp=s+'é'; kind='-er guruhi (to\'g\'ri)';
    }
    else if(/ir$/.test(v) && (RIR.indexOf(v)>=0)){
      var s2=v.slice(0,-2); p=[s2+'is',s2+'is',s2+'it',s2+'issons',s2+'issez',s2+'issent']; pp=s2+'i'; kind='-ir guruhi (finir kabi)';
    }
    else if(/re$/.test(v) && /[dt]re$/.test(v)){
      var s3=v.slice(0,-2); p=[s3+'s',s3+'s',s3,s3+'ons',s3+'ez',s3+'ent']; pp=s3+'u'; kind='-re guruhi (vendre kabi)';
    }
    else if(/ir$/.test(v)) return {err:"Bu -ir fe'li ro'yxatimda yo'q. Ko'p -ir fe'llari noto'g'ri tuslanadi — lug'atdan tekshiring."};
    else return {err:"Bu fe'lni taniy olmadim. Infinitiv -er, -ir yoki -re bilan tugaydi."};
    var aux=(refl||ETRE.indexOf(v)>=0)?'être':'avoir';
    var RP=['me','te','se','nous','vous','se'];
    var pres=PR.map(function(pr,i){
      if(!p[i]) return null;
      var f=p[i], sub=pr.split(' / ')[0];
      if(refl){ var r=RP[i]; if(i<3||i===5){ if(vow(f)) r=r[0]+"'"; } return [pr.replace(/^je$/,'je'), (r.slice(-1)==="'"?r:r+' ')+f]; }
      if(i===0 && vow(f)) return ["j'", f];
      return [pr, f];
    }).filter(Boolean);
    var AUXP=aux==='être'?['suis','es','est','sommes','êtes','sont']:['ai','as','a','avons','avez','ont'];
    var agr=aux==='être'?['(e)','(e)','(e)','(e)s','(e)(s)','(e)s']:['','','','','',''];
    var pc=PR.map(function(pr,i){
      if(!p[i] && v!=='falloir' && v!=='pleuvoir') return null;
      if((v==='falloir'||v==='pleuvoir') && i!==2) return null;
      var a=AUXP[i], pre=pr;
      if(refl){ var r=['me','te','se','nous','vous','se'][i]; r=((i<3||i===5)&&vow(a))?r[0]+"'":r+' '; return [pr, r+a+' '+pp+agr[i]]; }
      if(i===0 && vow(a)) pre="j'";
      return [pre, a+' '+pp+agr[i]];
    }).filter(Boolean);
    var ALLER=['vais','vas','va','allons','allez','vont'];
    var fp=PR.map(function(pr,i){
      if((v==='falloir'||v==='pleuvoir') && i!==2) return null;
      var inf=refl?(['me','te','se','nous','vous','se'][i]+' ')+v:v;
      if(refl && (i<3||i===5) && vow(v)) inf=['m','t','s','','','s'][i]+"'"+v;
      return [pr, ALLER[i]+' '+inf];
    }).filter(Boolean);
    if(v==='falloir'||v==='pleuvoir'){ [pres,pc,fp].forEach(function(t){ t.forEach(function(r){ r[0]='il'; }); }); }
    return {v:(refl?(vow(v)?"s'":'se ')+v:v), kind:kind, aux:aux, pp:pp, pres:pres, pc:pc, fp:fp, tr:TR[v]||''};
  }
  function tbl(rows){ return '<div class="ft-tb">'+rows.map(function(r){ var full=(r[0].slice(-1)==="'"?r[0]:r[0].split(' / ')[0]+' ')+r[1]; return '<button type="button" class="ft-r" data-say="'+esc(full)+'"><span>'+esc(r[0])+'</span><b lang="fr">'+esc(r[1])+'</b>'+SPK+'</button>'; }).join('')+'</div>'; }
  window.__wdFrConj=function(start){
    var chips=['être','avoir','aller','faire','parler','finir','prendre','vouloir','pouvoir','venir','attendre','se lever'];
    var el=open("Fe'l tuslash",'<div class="fa-body"><div class="fa-in">'+
      '<form class="ft-search" autocomplete="off"><input type="text" class="ft-inp" placeholder="Fe\'l: parler, finir, se lever..." aria-label="Fe\'l" spellcheck="false" autocapitalize="off"><button type="submit" class="fa-main">Tuslash</button></form>'+
      '<div class="ft-chips">'+chips.map(function(c){ return '<button type="button" class="ft-chip" data-v="'+esc(c)+'" lang="fr">'+esc(c)+'</button>'; }).join('')+'</div>'+
      '<div class="ft-out" aria-live="polite"></div></div></div>');
    var inp=el.querySelector('.ft-inp'), out=el.querySelector('.ft-out');
    function run(v){
      var r=conj(v); inp.value=v;
      if(r.err){ out.innerHTML='<div class="fa-tip"><b>Topilmadi</b><p>'+esc(r.err)+'</p></div>'; return; }
      out.innerHTML='<div class="ft-hd"><h3 lang="fr">'+esc(r.v)+'</h3>'+(r.tr?'<span>'+esc(r.tr)+'</span>':'')+'<small>'+esc(r.kind)+' · o\'tgan zamonda <b>'+r.aux+'</b> bilan</small></div>'+
        '<section class="fa-th card"><h4>Présent — hozirgi zamon</h4>'+tbl(r.pres)+'</section>'+
        '<section class="fa-th card"><h4>Passé composé — o\'tgan zamon</h4>'+tbl(r.pc)+(r.aux==='être'?'<p class="ft-n">être bilan participe egaga moslashadi: ayol jinsi +e, ko\'plik +s.</p>':'')+'</section>'+
        '<section class="fa-th card"><h4>Futur proche — yaqin kelasi zamon</h4>'+tbl(r.fp)+'</section>';
      bindSay(out);
    }
    el.querySelector('.ft-search').addEventListener('submit',function(ev){ ev.preventDefault(); if(inp.value.trim()) run(inp.value); });
    el.querySelectorAll('.ft-chip').forEach(function(c){ c.addEventListener('click',function(){ run(c.getAttribute('data-v')); }); });
    run(start||'être');
  };
  window.__wdFrConjugate=conj;

  /* ================= RAQAMLAR TRENAJYORI ================= */
  var U=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize'];
  var T={20:'vingt',30:'trente',40:'quarante',50:'cinquante',60:'soixante'};
  function frNum(n){
    n=Math.floor(n);
    if(n<=16) return U[n];
    if(n<20) return 'dix-'+U[n-10];
    if(n<70){ var t=Math.floor(n/10)*10, r=n-t; return r===0?T[t]:(r===1?T[t]+' et un':T[t]+'-'+U[r]); }
    if(n<80){ var r2=n-60; return r2===11?'soixante et onze':'soixante-'+frNum(r2); }
    if(n===80) return 'quatre-vingts';
    if(n<100) return 'quatre-vingt-'+frNum(n-80);
    return 'cent';
  }
  window.__wdFrNum=frNum;
  /* Sonning fransuzcha mantig'i: 97 = 4 × 20 + 17 */
  function why(n){
    if(n<=16||n===20||n===30||n===40||n===50||n===60||n===100) return '';
    if(n<20) return '10 + '+(n-10);
    if(n<70){ var t=Math.floor(n/10)*10; return t+' + '+(n-t)+(n%10===1?' («et» bilan)':''); }
    if(n<80) return '60 + '+(n-60);
    if(n===80) return '4 × 20';
    return '4 × 20 + '+(n-80);
  }
  window.__wdFrNumbers=function(){
    var LV=[['0–20',0,20],['21–69',21,69],['70–100',70,100],['Aralash',0,100]];
    var el=open('Raqamlar','<div class="fa-body"><div class="fa-in ft-num"></div></div><div class="fa-foot" id="ftFoot"></div>');
    var box=el.querySelector('.ft-num'), foot=el.querySelector('#ftFoot');
    function menu(){
      box.innerHTML='<div class="fa-title"><h1>Eshiting va yozing</h1><p>Raqam fransuzcha aytiladi — siz uni raqam bilan yozasiz. 10 ta savol.</p></div>'+
        '<div class="ft-lv">'+LV.map(function(l,i){ return '<button type="button" class="card ft-lvb" data-i="'+i+'"><b>'+l[0]+'</b><span>'+(i===2?'eng qiyin: 70, 80, 90':i===3?'hammasi birga':i===0?'boshlang\'ich':'o\'nliklar')+'</span></button>'; }).join('')+'</div>'+
        '<button type="button" class="card ft-tab" data-act="table"><b>Raqamlar jadvali</b><span>0 dan 100 gacha: bosing — eshiting, mantig\'ini ko\'ring</span></button>';
      foot.innerHTML='';
      box.querySelectorAll('.ft-lvb').forEach(function(b){ b.addEventListener('click',function(){ game(LV[Number(b.getAttribute('data-i'))]); }); });
      box.querySelector('[data-act="table"]').addEventListener('click',table);
    }
    function table(){
      var cells=''; for(var n=0;n<=100;n++){ cells+='<button type="button" class="ft-tc" data-n="'+n+'"><b>'+n+'</b></button>'; }
      box.innerHTML='<div class="ft-tinfo card" aria-live="polite"><b>Raqamni bosing</b><span>Fransuzcha yozilishi, o\'qilishi va mantig\'i shu yerda chiqadi.</span></div><div class="ft-tg">'+cells+'</div>';
      foot.className='fa-foot'; foot.innerHTML='<button type="button" class="fa-sec" data-act="menu">Mashqqa qaytish</button>';
      foot.querySelector('[data-act="menu"]').addEventListener('click',menu);
      var info=box.querySelector('.ft-tinfo');
      box.querySelectorAll('.ft-tc').forEach(function(c){ c.addEventListener('click',function(){
        var n=Number(c.getAttribute('data-n')), w=why(n);
        box.querySelectorAll('.ft-tc.on').forEach(function(x){ x.classList.remove('on'); }); c.classList.add('on');
        info.innerHTML='<b>'+n+' — <span lang="fr">'+esc(frNum(n))+'</span></b><span>'+(w?'Mantig\'i: '+esc(w):'Bu son yodlanadi')+'</span>';
        say(frNum(n));
      }); });
    }
    function game(lv){
      var qs=[], used={}; while(qs.length<10){ var n=lv[1]+Math.floor(Math.random()*(lv[2]-lv[1]+1)); if(!used[n]||qs.length>=lv[2]-lv[1]){ used[n]=1; qs.push(n); } }
      var i=0, ok=0;
      function q(){
        if(i>=qs.length) return end();
        var n=qs[i];
        box.innerHTML='<div class="fa-prog ft-p"><i style="width:'+(i*10)+'%"></i></div><button type="button" class="fa-play big" data-act="play">'+SPK+'<span>Qayta eshitish</span></button>'+
          '<input class="ft-ninp" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" aria-label="Raqam" autocomplete="off"><div class="ft-said" aria-live="polite"></div>';
        foot.className='fa-foot'; foot.innerHTML='<button type="button" class="fa-main" data-act="chk" disabled>Tekshirish</button>';
        var inp=box.querySelector('.ft-ninp'), chk=foot.querySelector('[data-act="chk"]');
        box.querySelector('[data-act="play"]').addEventListener('click',function(){ say(frNum(n)); });
        inp.addEventListener('input',function(){ inp.value=inp.value.replace(/\D/g,''); chk.disabled=!inp.value; });
        inp.addEventListener('keydown',function(ev){ if(ev.key==='Enter'&&!chk.disabled){ ev.preventDefault(); chk.click(); } });
        setTimeout(function(){ say(frNum(n)); try{ inp.focus({preventScroll:true}); }catch(_){} },300);
        chk.addEventListener('click',function(){
          var good=Number(inp.value)===n; if(good) ok++; inp.disabled=true; inp.classList.add(good?'ok':'bad');
          sfx(good?'correct':'wrong');
          box.querySelector('.ft-said').innerHTML='<b>'+n+'</b> — <i lang="fr">'+esc(frNum(n))+'</i>'+(why(n)?'<div class="ft-why">Mantig\'i: <b>'+n+' = '+esc(why(n))+'</b></div>':'');
          foot.className='fa-foot fb '+(good?'ok':'bad');
          foot.innerHTML='<div class="fa-fb"><b>'+(good?'To\'g\'ri!':'Bu '+n+' edi')+'</b></div><button type="button" class="fa-main" data-act="nx">Davom etish</button>';
          foot.querySelector('[data-act="nx"]').addEventListener('click',function(){ i++; q(); });
        });
      }
      function end(){
        var xp=ok>=6?ok:0;
        if(xp){ try{ addXP(xp); }catch(e){} }
        sfx(ok>=8?'victory':'reward');
        box.innerHTML='<div class="fa-res"><div class="ft-big">'+ok+'<span>/10</span></div><h1>'+(ok>=9?'Ajoyib quloq!':ok>=6?'Yaxshi!':'Yana mashq qiling')+'</h1><p>'+(xp?'+'+xp+' XP':'6 tadan ko\'p to\'g\'ri javob XP beradi')+'</p></div>';
        foot.className='fa-foot'; foot.innerHTML='<button type="button" class="fa-main" data-act="again">Yana o\'ynash</button><button type="button" class="fa-sec" data-act="menu">Daraja tanlash</button>';
        foot.querySelector('[data-act="again"]').addEventListener('click',function(){ game(lv); });
        foot.querySelector('[data-act="menu"]').addEventListener('click',menu);
      }
      q();
    }
    menu();
  };

  /* ================= LE YOKI LA? ================= */
  var NOUNS=[
    ['livre','m','kitob'],['pain','m','non'],['café','m','qahva'],['fromage','m','pishloq'],['voyage','m','sayohat'],['chat','m','mushuk'],['chien','m','it'],
    ['jour','m','kun'],['soir','m','kechqurun'],['matin','m','ertalab'],['père','m','ota'],['frère','m','aka, uka'],['garçon','m','o\'g\'il bola'],['train','m','poyezd'],
    ['vélo','m','velosiped'],['jardin','m','bog\''],['magasin','m','do\'kon'],['marché','m','bozor'],['restaurant','m','restoran'],['musée','m','muzey'],['cinéma','m','kino'],
    ['parc','m','park'],['lit','m','karavot'],['stylo','m','ruchka'],['sac','m','sumka'],['téléphone','m','telefon'],['ordinateur','m','kompyuter'],['travail','m','ish'],
    ['problème','m','muammo'],['sport','m','sport'],['thé','m','choy'],['gâteau','m','tort'],['poisson','m','baliq'],['fruit','m','meva'],['pays','m','mamlakat'],
    ['moment','m','lahza'],['fromage','m','pishloq'],['lycée','m','litsey'],['bureau','m','ofis; yozuv stoli'],['visage','m','yuz'],
    ['maison','f','uy'],['table','f','stol'],['chaise','f','stul'],['porte','f','eshik'],['fenêtre','f','deraza'],['voiture','f','mashina'],['ville','f','shahar'],
    ['rue','f','ko\'cha'],['gare','f','vokzal'],['plage','f','plyaj'],['mère','f','ona'],['sœur','f','opa, singil'],['fille','f','qiz'],['famille','f','oila'],
    ['chambre','f','xona'],['cuisine','f','oshxona'],['pomme','f','olma'],['viande','f','go\'sht'],['salade','f','salat'],['soupe','f','sho\'rva'],['banane','f','banan'],
    ['semaine','f','hafta'],['nuit','f','tun'],['question','f','savol'],['musique','f','musiqa'],['télévision','f','televizor'],['boulangerie','f','nonvoyxona'],
    ['pharmacie','f','dorixona'],['montagne','f','tog\''],['mer','f','dengiz'],['fleur','f','gul'],['clé','f','kalit'],['tête','f','bosh'],['main','f','qo\'l'],['bouche','f','og\'iz'],['leçon','f','dars']
  ];
  var VNOUNS=[['ami','m','do\'st'],['hôtel','m','mehmonxona'],['avion','m','samolyot'],['arbre','m','daraxt'],['hôpital','m','kasalxona'],['oiseau','m','qush'],['appartement','m','kvartira'],['œuf','m','tuxum'],
    ['école','f','maktab'],['eau','f','suv'],['église','f','cherkov'],['idée','f','g\'oya'],['orange','f','apelsin'],['université','f','universitet'],['heure','f','soat'],['histoire','f','tarix; hikoya']];
  function hint(w,g){
    if(/tion$/.test(w)) return '-tion bilan tugagan otlar — ayol jinsi.';
    if(/age$/.test(w) && w!=='plage' && w!=='image') return '-age bilan tugaganlar odatda erkak jinsi.';
    if(w==='plage') return 'plage — -age qoidasiga istisno: la plage.';
    if(/ment$/.test(w)) return '-ment bilan tugaganlar — erkak jinsi.';
    if(/e$/.test(w) && g==='m') return '-e bilan tugasa ham erkak jinsida bo\'lishi mumkin — yodlab oling.';
    return '';
  }
  window.__wdFrGender=function(){
    var el=open('le yoki la?','<div class="fa-body"><div class="fa-in ft-gen"></div></div><div class="fa-foot" id="fgFoot"></div>');
    var box=el.querySelector('.ft-gen'), foot=el.querySelector('#fgFoot');
    function game(){
      var pool=shuffle(NOUNS.filter(function(x,i,a){ return a.findIndex(function(y){return y[0]===x[0];})===i; })).slice(0,11).map(function(x){ return {w:x[0],g:x[1],tr:x[2],v:false}; })
        .concat(shuffle(VNOUNS).slice(0,4).map(function(x){ return {w:x[0],g:x[1],tr:x[2],v:true}; }));
      pool=shuffle(pool);
      var i=0, ok=0;
      function q(){
        if(i>=pool.length) return end();
        var it=pool[i], A=it.v?['un','une']:['le','la'];
        box.innerHTML='<div class="fa-prog ft-p"><i style="width:'+Math.round(i/pool.length*100)+'%"></i></div>'+
          '<div class="ft-word"><span class="ft-blank">___</span> <b lang="fr">'+esc(it.w)+'</b></div><div class="ft-tr">'+esc(it.tr)+'</div>'+
          (it.v?'<p class="ft-n">Unli bilan boshlanadi — le/la o\'rniga un yoki une ni tanlang.</p>':'')+
          '<div class="ft-two">'+A.map(function(a,j){ return '<button type="button" class="ft-g '+(j?'f':'m')+'" data-g="'+(j?'f':'m')+'" lang="fr">'+a+'</button>'; }).join('')+'</div>';
        foot.className='fa-foot'; foot.innerHTML='<div class="fa-hint">'+(i+1)+' / '+pool.length+'</div>';
        box.querySelectorAll('.ft-g').forEach(function(b){ b.addEventListener('click',function(){
          if(box.querySelector('.ft-g[disabled]')) return;
          var good=b.getAttribute('data-g')===it.g; if(good) ok++;
          box.querySelectorAll('.ft-g').forEach(function(x){ x.disabled=true; if(x.getAttribute('data-g')===it.g) x.classList.add('ok'); });
          if(!good) b.classList.add('bad');
          var art=it.v?(it.g==='m'?'un ':'une '):(it.g==='m'?'le ':'la ');
          var full=it.v?("l'"+it.w):(art+it.w);
          box.querySelector('.ft-blank').textContent=it.v?art.trim():art.trim();
          say(it.v?(art+it.w):full); sfx(good?'correct':'wrong');
          var h=hint(it.w,it.g);
          foot.className='fa-foot fb '+(good?'ok':'bad');
          foot.innerHTML='<div class="fa-fb"><b>'+(good?'To\'g\'ri':'Bu '+(it.g==='m'?'erkak':'ayol')+' jinsi')+'</b><p lang="fr">'+esc(it.v?(art+it.w+' · '+full):full)+'</p>'+(h?'<p class="why">'+esc(h)+'</p>':'')+'</div><button type="button" class="fa-main" data-act="nx">Davom etish</button>';
          foot.querySelector('[data-act="nx"]').addEventListener('click',function(){ i++; q(); });
        }); });
      }
      function end(){
        var xp=ok>=10?Math.round(ok/2):0; if(xp){ try{ addXP(xp); }catch(e){} }
        sfx(ok>=13?'victory':'reward');
        box.innerHTML='<div class="fa-res"><div class="ft-big">'+ok+'<span>/'+pool.length+'</span></div><h1>'+(ok>=13?'Jinslarni yaxshi bilasiz!':ok>=10?'Yaxshi!':'Mashq qilishda davom eting')+'</h1><p>'+(xp?'+'+xp+' XP':'10 tadan ko\'p to\'g\'ri javob XP beradi')+'</p>'+
          '<div class="fa-tip"><b>Maslahat</b><p>Har bir yangi otni artikli bilan yodlang: «maison» emas, «la maison».</p></div></div>';
        foot.className='fa-foot'; foot.innerHTML='<button type="button" class="fa-main" data-act="again">Yana o\'ynash</button>';
        foot.querySelector('[data-act="again"]').addEventListener('click',game);
      }
      q();
    }
    game();
  };
})();

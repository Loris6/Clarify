/* =========================================================
   Clarify – Oberfläche
   Zeigt die Chats, die Überschrift und lässt jede Antwort
   Buchstabe für Buchstabe erscheinen.
   ========================================================= */
{
const $=id=>document.getElementById(id);
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fett=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const ruhig=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const uhr=t=>new Date(t).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
const tag=t=>{const d=new Date(t),h=new Date();if(d.toDateString()===h.toDateString())return 'Heute, '+uhr(t);const g=new Date(h);g.setDate(h.getDate()-1);if(d.toDateString()===g.toDateString())return 'Gestern';return d.toLocaleDateString('de-DE',{day:'numeric',month:'short'})};

/* ---------- Speicher (nur dieses Gerät) ---------- */
const S={
  d:{liste:[],aktiv:null},
  laden(){try{const x=JSON.parse(localStorage.getItem('clarify-chats')||'null');if(x&&Array.isArray(x.liste))this.d=x}catch(e){}},
  speichern(){try{this.d.liste=this.d.liste.slice(0,80);localStorage.setItem('clarify-chats',JSON.stringify(this.d))}catch(e){}}
};
S.laden();
const aktiv=()=>S.d.liste.find(c=>c.id===S.d.aktiv);
function neuerChat(){const c={id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),zeit:Date.now(),nachrichten:[],aktionen:[],titel:'',text:''};S.d.liste.unshift(c);S.d.aktiv=c.id;S.speichern();return c}

/* ---------- Buchstabe für Buchstabe ---------- */
/* Jeder Buchstabe startet unsichtbar und wird schnell sichtbar, einer nach dem anderen. */
function tippe(ziel,text,start,schritt){
  let t=start;
  const teile=String(text).split(/(\*\*.+?\*\*)/g);
  for(const teil of teile){
    if(!teil)continue;
    const istFett=/^\*\*.+\*\*$/.test(teil);
    const inhalt=istFett?teil.slice(2,-2):teil;
    const wohin=istFett?ziel.appendChild(el('strong')):ziel;
    for(const wort of inhalt.split(/(\s+)/)){
      if(!wort)continue;
      if(/^\s+$/.test(wort)){wohin.appendChild(document.createTextNode(wort));t+=schritt;continue}
      const w=el('span','w');
      for(const z of wort){const b=el('span','b');b.textContent=z;b.style.animationDelay=t.toFixed(0)+'ms';w.appendChild(b);t+=schritt}
      wohin.appendChild(w);
    }
  }
  return t;
}
function zeichenZahl(blocks){let n=0;for(const b of blocks){if(b.x)n+=b.x.length;if(b.l)b.l.forEach(i=>n+=(typeof i==='string'?i:'').length)}return n}

/* ---------- Bausteine zeichnen ---------- */
function textBlock(tagName,cls,text,anim){
  const e=el(tagName,cls);
  if(anim){anim.t=tippe(e,text,anim.t,anim.s)}else e.innerHTML=fett(text);
  return e;
}
function blockAuf(e,anim){if(anim){e.classList.add('block-auf');e.style.animationDelay=anim.t.toFixed(0)+'ms';anim.t+=120}return e}

function baue(b,anim,msg){
  switch(b.t){
    case 'p':return textBlock('p','',b.x,anim);
    case 'h':return textBlock('h2','',b.x,anim);
    case 'ul':case 'ol':{const l=el(b.t);b.l.forEach(i=>l.appendChild(textBlock('li','',i,anim)));return l}
    case 'formel':return textBlock('div','formel',b.x,anim);
    case 'zitat':{const f=el('div');f.appendChild(textBlock('p','zitat','„'+b.x+'“',anim));f.appendChild(textBlock('p','zitat-von','— '+b.von,anim));return f}
    case 'zahl':{const f=el('div','zahl');f.appendChild(textBlock('b','',b.x,anim));if(b.u)f.appendChild(textBlock('span','',b.u,anim));return f}
    case 'chips':{const f=el('div','chips');b.l.forEach(c=>{const o=typeof c==='string'?{x:c}:c;const k=el('button','',esc(o.l||o.x));k.type='button';
      k.onclick=()=>{if(o.e){feld.value=o.x;feld.focus();groesse();knopf()}else senden(o.x)};f.appendChild(k)});return blockAuf(f,anim)}
    case 'quiz':return blockAuf(quiz(b.d),anim);
    case 'blatt':return blockAuf(blatt(b.d),anim);
    case 'bild':return blockAuf(bild(b.d),anim);
    case 'liste':return blockAuf(checkliste(b.d),anim);
    case 'text':return blockAuf(dok(b.d),anim);
  }
  return el('div');
}

/* Test mit Note */
function quiz(d){
  d.antworten=d.antworten||[];
  const k=el('div','karte');
  const kopf=el('div','karte-kopf','<h3>'+esc(d.titel)+'</h3><span>'+d.fragen.length+' Fragen</span>');
  const bal=el('div','balken','<i style="width:0"></i>');
  k.append(kopf,bal);
  const erg=el('div','ergebnis');erg.hidden=true;
  const zeigen=()=>{
    const fertig=d.antworten.filter(a=>a!==undefined&&a!==null).length;
    bal.firstChild.style.width=(fertig/d.fragen.length*100)+'%';
    kopf.lastChild.textContent=fertig+' von '+d.fragen.length+' beantwortet';
    if(fertig===d.fragen.length){
      const r=d.fragen.filter((f,i)=>f.a>=0?d.antworten[i]===f.a:d.antworten[i]===true).length;
      const q=r/d.fragen.length;
      const note=q>=.92?1:q>=.81?2:q>=.67?3:q>=.5?4:q>=.3?5:6;
      const wort=['','sehr gut','gut','befriedigend','ausreichend','mangelhaft','ungenügend'][note];
      erg.innerHTML='<span class="note">'+note+'</span><p><strong>'+r+' von '+d.fragen.length+' richtig</strong> · '+wort+'<br>'+(note<=2?'Stark gemacht!':note<=4?'Gut dabei – schau dir die Fehler nochmal an.':'Nicht schlimm – übe die Themen und versuch es nochmal.')+'</p>';
      const neu=el('button','knopf','Nochmal versuchen');neu.type='button';
      neu.onclick=()=>{d.antworten=[];S.speichern();k.replaceWith(quiz(d))};
      erg.appendChild(neu);erg.hidden=false;
    }
  };
  d.fragen.forEach((f,i)=>{
    const q=el('div','frage');
    q.innerHTML='<div class="frage-q"><em>'+(i+1)+'</em><span>'+esc(f.q)+'</span></div>';
    if(f.a>=0){
      const o=el('div','optionen');
      const setze=(w)=>{[...o.children].forEach((btn,j)=>{btn.disabled=true;if(j===f.a)btn.classList.add('richtig');else if(j===w)btn.classList.add('falsch');else btn.classList.add('blass')});
        if(f.e&&w!==f.a){q.appendChild(el('p','erkl',esc(f.e)))}};
      f.o.forEach((txt,j)=>{const btn=el('button','',esc(txt));btn.type='button';btn.onclick=()=>{d.antworten[i]=j;setze(j);S.speichern();zeigen()};o.appendChild(btn)});
      q.appendChild(o);
      if(d.antworten[i]!==undefined&&d.antworten[i]!==null)setze(d.antworten[i]);
    }else{
      const fr=el('div','frei');const inp=el('input');inp.placeholder='Deine Antwort';inp.id='frei'+Math.random().toString(36).slice(2,8);
      const btn=el('button','knopf voll','Prüfen');btn.type='button';
      const fertig=(ok)=>{inp.disabled=btn.disabled=true;inp.style.borderColor=ok?'var(--gut)':'var(--schlecht)';if(!ok)q.appendChild(el('p','erkl','Richtig wäre: '+esc(f.frei)))};
      btn.onclick=()=>{const ok=antwortPruefen(inp.value,f.frei);d.antworten[i]=ok;fertig(ok);S.speichern();zeigen()};
      fr.append(inp,btn);q.appendChild(fr);
      if(d.antworten[i]!==undefined&&d.antworten[i]!==null)fertig(d.antworten[i]);
    }
    k.appendChild(q);
  });
  k.appendChild(erg);zeigen();
  return k;
}

/* Arbeitsblatt */
function blatt(d){
  d.eingaben=d.eingaben||[];
  const k=el('div','karte');
  const kopf=el('div','karte-kopf','<h3>Arbeitsblatt: '+esc(d.titel)+'</h3><span>'+d.items.length+' Aufgaben</span>');
  const g=el('div','blatt');
  const felder=d.items.map((it,i)=>{
    const a=el('div','aufg');const id='a'+Math.random().toString(36).slice(2,8);
    a.innerHTML='<em>'+(i+1)+'</em><label for="'+id+'">'+esc(it.q)+'</label>';
    const inp=el('input');inp.id=id;inp.value=d.eingaben[i]||'';inp.inputMode=/^[\d\s+−\-·:√²³/=(),.%]+$|=$|in cm|in €|in m|Prozent|Wie viele|Kilometer|kostet/.test(it.q)?'decimal':'text';inp.setAttribute('autocapitalize','off');
    inp.oninput=()=>{d.eingaben[i]=inp.value;inp.classList.remove('ok','nein');S.speichern()};
    inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const n=felder[i+1];if(n)n.inp.focus();else pruefen()}};
    const loes=el('div','loes');loes.hidden=true;loes.textContent='Lösung: '+it.a;
    a.append(inp,loes);g.appendChild(a);return {inp,loes,it};
  });
  const info=el('p','','');info.style.margin='16px 0 0';info.style.fontWeight='620';
  const pruefen=()=>{let r=0;felder.forEach(f=>{const ok=antwortPruefen(f.inp.value,f.it.a);f.inp.classList.toggle('ok',ok);f.inp.classList.toggle('nein',!ok&&f.inp.value.trim()!=='');if(ok)r++});info.textContent=r+' von '+felder.length+' richtig'+(r===felder.length?' – perfekt!':'.');d.geprueft=true;S.speichern()};
  const kn=el('div','knoepfe');
  const b1=el('button','knopf voll','Prüfen');b1.type='button';b1.onclick=pruefen;
  const b2=el('button','knopf','Lösungen zeigen');b2.type='button';b2.onclick=()=>{const an=felder[0].loes.hidden;felder.forEach(f=>f.loes.hidden=!an);b2.textContent=an?'Lösungen verbergen':'Lösungen zeigen'};
  const b3=el('button','knopf','Leeren');b3.type='button';b3.onclick=()=>{d.eingaben=[];felder.forEach(f=>{f.inp.value='';f.inp.classList.remove('ok','nein')});info.textContent='';S.speichern()};
  kn.append(b1,b2,b3);
  k.append(kopf,g,info,kn);
  if(d.geprueft)setTimeout(pruefen,0);
  return k;
}

/* Bild */
function bild(d){
  const f=el('figure','bild');
  const img=el('img');img.alt=d.titel;
  const {svg}=bildMalen(d.prompt,d.seed);
  const svgUrl='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  img.src=svgUrl;
  /* In ein echtes PNG umwandeln, damit man es auf dem iPad speichern kann */
  const roh=new Image();
  roh.onload=()=>{try{const c=document.createElement('canvas');c.width=1200;c.height=800;c.getContext('2d').drawImage(roh,0,0);img.src=c.toDataURL('image/png')}catch(e){}};
  roh.src=svgUrl;
  img.onclick=()=>{$('grossBild').src=img.src;$('grossBild').alt=d.titel;$('gross').hidden=false};
  const cap=el('figcaption');
  cap.innerHTML='<b>'+esc(d.titel)+'</b>';
  const kn=el('div','knoepfe');kn.style.marginTop='0';
  const v=el('button','knopf','Andere Variante');v.type='button';v.onclick=()=>{Clarify.letzte={art:'bild',prompt:d.prompt,seed:d.seed};senden('Andere Variante')};
  const g=el('button','knopf voll','Groß ansehen');g.type='button';g.onclick=img.onclick;
  kn.append(v,g);cap.appendChild(kn);
  f.append(img,cap);
  return f;
}

/* Checkliste */
function checkliste(d){
  const k=el('div','karte');
  const kopf=el('div','karte-kopf','<h3>'+esc(d.titel)+'</h3><span></span>');
  const bal=el('div','balken','<i></i>');
  const ul=el('ul','punkt-liste');
  const stand=()=>{const n=d.punkte.filter(p=>p.ok).length;kopf.lastChild.textContent=n+' von '+d.punkte.length+' erledigt';bal.firstChild.style.width=(d.punkte.length?n/d.punkte.length*100:0)+'%'};
  const zeile=(p)=>{
    const li=el('li',p.ok?'erledigt':'');
    const h=el('button','haken','<span></span>');h.type='button';h.setAttribute('aria-label','Abhaken');
    h.onclick=()=>{p.ok=!p.ok;li.classList.toggle('erledigt',p.ok);stand();S.speichern()};
    const t=el('div','px');t.textContent=p.x;
    const x=el('button','x','×');x.type='button';x.setAttribute('aria-label','Entfernen');
    x.onclick=()=>{d.punkte.splice(d.punkte.indexOf(p),1);li.remove();stand();S.speichern()};
    li.append(h,t,x);return li;
  };
  d.punkte.forEach(p=>ul.appendChild(zeile(p)));
  const dz=el('form','dazu');const inp=el('input');inp.placeholder='Eigenen Punkt hinzufügen';inp.id='p'+Math.random().toString(36).slice(2,8);
  const b=el('button','knopf voll','Hinzufügen');b.type='submit';
  dz.onsubmit=e=>{e.preventDefault();const v=inp.value.trim();if(!v)return;const p={x:v,ok:false};d.punkte.push(p);ul.appendChild(zeile(p));inp.value='';stand();S.speichern()};
  dz.append(inp,b);
  k.append(kopf,bal,ul,dz);stand();
  return k;
}

/* Text-Dokument mit Kopieren */
function dok(d){
  const k=el('div','dok'+(d.absatz?' absatz':''));
  k.appendChild(el('h3','',esc(d.titel)));
  d.zeilen.forEach(z=>k.appendChild(z?el('p','',fett(z)):el('div','leer')));
  const kn=el('div','knoepfe');
  const c=el('button','knopf voll','Text kopieren');c.type='button';
  c.onclick=()=>{const text=d.titel+'\n\n'+d.zeilen.join('\n'+(d.absatz?'\n':''));
    const ok=()=>{c.textContent='Kopiert';setTimeout(()=>c.textContent='Text kopieren',1600)};
    const notfall=()=>{const ta=el('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){c.textContent='Bitte manuell markieren'}ta.remove()};
    try{navigator.clipboard.writeText(text).then(ok,notfall)}catch(e){notfall()}};
  kn.appendChild(c);k.appendChild(kn);
  return k;
}

/* ---------- Nachrichten ---------- */
const verlauf=$('verlauf'),rolle=$('rolle'),feld=$('text');
function nachricht(n,anim){
  const m=el('article','msg '+(n.rolle==='du'?'du':'clarify'));
  m.appendChild(el('div','wer',(n.rolle==='du'?'Du':'Clarify')+'<time>'+uhr(n.zeit)+'</time>'));
  const inh=el('div','inhalt');
  if(n.rolle==='du'){inh.textContent=n.text;if(n.text.length>500)inh.classList.add('lang')}
  else{
    let a=null;
    if(anim&&!ruhig){const z=zeichenZahl(n.blocks);a={t:0,s:Math.max(1,Math.min(9,1300/Math.max(1,z)))}}
    n.blocks.forEach(b=>inh.appendChild(baue(b,a,n)));
    if(a)setTimeout(()=>aufraeumen(inh),a.t+500);
  }
  m.appendChild(inh);
  return m;
}
/* Nach der Animation werden die vielen Buchstaben-Elemente wieder zu normalem Text */
function aufraeumen(inh){inh.querySelectorAll('.b').forEach(b=>b.replaceWith(b.textContent));inh.querySelectorAll('.w').forEach(w=>w.replaceWith(...w.childNodes));inh.normalize()}

/* ---------- Überschrift & Zusammenfassung ---------- */
function kopfBerechnen(c){
  const ak=c.aktionen||[];
  if(!c.nachrichten.length)return {titel:'Was soll klar werden?',text:'Frag etwas, lass einen Test bauen, ein Bild malen oder einen Text zusammenfassen. Clarify fasst diesen Chat hier oben für dich zusammen.'};
  const sub=ak.filter(a=>a.art!=='small');
  let titel;
  if(!sub.length){titel=(ak.length?ak[ak.length-1].titel:'')||'Kleines Gespräch'}
  else{
    const themen=[];sub.forEach(a=>{if(a.thema&&!themen.includes(a.thema))themen.push(a.thema)});
    if(themen.length<=1)titel=sub[sub.length-1].titel||themen[0];
    else if(themen.length===2)titel=themen[0]+' und '+themen[1];
    else titel=themen[0]+', '+themen[1]+' und mehr';
  }
  if(titel.length>52)titel=titel.slice(0,52).replace(/\s\S*$/,'')+' …';
  const quelle=sub.length?sub:ak;
  const notizen=[];quelle.forEach(a=>{if(a.notiz&&!notizen.includes(a.notiz))notizen.push(a.notiz)});
  let text;
  if(!notizen.length)text='Ihr habt gerade angefangen. Clarify ordnet hier ein, worum es geht.';
  else if(notizen.length<=3)text='Clarify hat '+liste(notizen)+'.';
  else text='Clarify hat '+notizen[0]+' und '+notizen[1]+', zuletzt '+notizen[notizen.length-1]+'.';
  const fragen=c.nachrichten.filter(n=>n.rolle==='du').length;
  if(notizen.length>3)text+=' Insgesamt '+fragen+' Anfragen.';
  return {titel,text};
}
function kopfZeigen(c,anim){
  const k=kopfBerechnen(c);
  const t=$('titel'),z=$('zusammenfassung');
  const neu=k.titel!==t.dataset.wert||k.text!==z.dataset.wert;
  t.dataset.wert=k.titel;z.dataset.wert=k.text;
  if(anim&&neu&&!ruhig){
    t.textContent='';z.textContent='';
    const s=Math.max(4,Math.min(16,900/(k.titel.length+k.text.length)));
    const e=tippe(t,k.titel,0,s*1.4);tippe(z,k.text,e*0.6,s);
    setTimeout(()=>{t.textContent=k.titel;z.textContent=k.text},e+k.text.length*s+600);
  }else{t.textContent=k.titel;z.textContent=k.text}
  c.titel=k.titel;c.text=k.text;
  $('leisteTitel').textContent=c.nachrichten.length?k.titel:'Clarify';
  const n=c.nachrichten.length;
  $('meta').innerHTML=n?'<span>'+esc(new Date(c.zeit).toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'}))+'</span><span>'+n+' Nachrichten</span><span><i class="lampe"></i>Nur auf diesem Gerät gespeichert</span>':'<span><i class="lampe"></i>Offline · keine API · keine anderen KIs</span>';
  document.title=n?k.titel+' – Clarify':'Clarify';
}

/* ---------- Chatliste ---------- */
function chatsZeigen(){
  const nav=$('chats');nav.innerHTML='';
  const liste_=S.d.liste.filter(c=>c.nachrichten.length||c.id===S.d.aktiv);
  liste_.forEach(c=>{
    const z=el('div','chat'+(c.id===S.d.aktiv?' aktiv':''));
    const b=el('button');b.type='button';b.innerHTML='<b>'+esc(c.titel&&c.nachrichten.length?c.titel:'Neuer Chat')+'</b><small>'+esc(tag(c.zeit))+'</small>';
    b.onclick=()=>{S.d.aktiv=c.id;S.speichern();alles();menue(false)};
    const w=el('button','weg','×');w.type='button';w.setAttribute('aria-label','Chat löschen');
    w.onclick=e=>{e.stopPropagation();if(!w.classList.contains('sicher')){w.classList.add('sicher');w.textContent='Löschen?';setTimeout(()=>{w.classList.remove('sicher');w.textContent='×'},2500);return}
      S.d.liste=S.d.liste.filter(x=>x.id!==c.id);if(S.d.aktiv===c.id){const r=S.d.liste.find(x=>x.nachrichten.length);if(r)S.d.aktiv=r.id;else neuerChat()}S.speichern();alles()};
    z.append(b,w);nav.appendChild(z);
  });
}

/* ---------- Startseite ---------- */
const STARTER=[
  ['Erstelle einen Test über Bruchrechnung','Mit Note am Ende'],
  ['Male einen Leuchtturm am Meer bei Sonnenuntergang','Bilder entstehen direkt hier'],
  ['12 Englisch-Vokabeln zum Üben','Arbeitsblatt mit Prüfen'],
  ['Schreibe ein Gedicht über den Herbst','Gedichte, Geschichten, E-Mails'],
  ['Plane meine Woche','Liste zum Abhaken'],
  ['Wie entsteht ein Regenbogen?','Erklärt, ohne zu raten']
];
const STARTBILDER=['Berge im Winter bei Nacht','Leuchtturm am Meer bei Sonnenuntergang','Stadt am Abend','Weltall mit Saturn und Rakete','Wald am Morgen mit Vögeln','Wüste bei Sonnenuntergang'];
function startZeigen(){
  const l=$('startListe');l.innerHTML='';
  STARTER.forEach(([x,u])=>{const b=el('button','','<span>'+esc(x)+'<small>'+esc(u)+'</small></span><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>');b.type='button';b.onclick=()=>senden(x);l.appendChild(b)});
  const p=STARTBILDER[new Date().getDate()%STARTBILDER.length];
  const {svg}=bildMalen(p,new Date().getDate());
  $('startBild').src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  $('startText').textContent='Heute von Clarify gemalt: „'+p+'“';
}

/* ---------- Alles neu zeichnen ---------- */
function alles(){
  let c=aktiv();if(!c)c=neuerChat();
  verlauf.innerHTML='';
  c.nachrichten.forEach(n=>verlauf.appendChild(nachricht(n,false)));
  $('start').hidden=c.nachrichten.length>0;
  kopfZeigen(c,false);chatsZeigen();
  rolle.scrollTop=c.nachrichten.length?rolle.scrollHeight:0;
}

/* ---------- Senden ---------- */
let beschaeftigt=false;
function senden(text){
  text=(text||'').trim();if(!text||beschaeftigt)return;
  let c=aktiv();if(!c)c=neuerChat();
  beschaeftigt=true;
  $('start').hidden=true;
  const du={rolle:'du',text,zeit:Date.now()};
  c.nachrichten.push(du);
  const m=nachricht(du,false);verlauf.appendChild(m);
  feld.value='';groesse();knopf();
  const denk=el('article','msg clarify','<div class="wer">Clarify</div><div class="inhalt"><div class="denkt"><i></i><i></i><i></i></div></div>');
  verlauf.appendChild(denk);
  rolle.scrollTop=m.offsetTop-24;
  let antwort;
  try{antwort=Clarify.antworte(text)}catch(e){console.error(e);antwort={blocks:[{t:'p',x:'Da ist bei mir etwas schiefgelaufen. Formuliere es bitte etwas anders – ich versuche es dann nochmal.'}]}}
  if(!antwort)antwort={blocks:[{t:'p',x:'Schreib mir einfach, was du brauchst.'}]};
  setTimeout(()=>{
    const n={rolle:'clarify',blocks:antwort.blocks,zeit:Date.now()};
    c.nachrichten.push(n);
    if(antwort.aktion)c.aktionen.push(antwort.aktion);
    c.zeit=Date.now();
    S.d.liste=[c].concat(S.d.liste.filter(x=>x.id!==c.id));
    S.speichern();
    const nm=nachricht(n,true);denk.replaceWith(nm);
    rolle.scrollTo({top:Math.max(0,m.offsetTop-24),behavior:ruhig?'auto':'smooth'});
    kopfZeigen(c,true);chatsZeigen();
    S.speichern();
    beschaeftigt=false;knopf();
  },ruhig?60:Math.min(650,260+text.length*3));
}

/* ---------- Eingabefeld ---------- */
const sendKnopf=$('senden');
function groesse(){feld.style.height='auto';feld.style.height=Math.min(200,feld.scrollHeight)+'px'}
function knopf(){sendKnopf.disabled=!feld.value.trim()||beschaeftigt}
feld.addEventListener('input',()=>{groesse();knopf()});
feld.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();senden(feld.value)}});
$('form').addEventListener('submit',e=>{e.preventDefault();senden(feld.value)});

const WERKZEUGE=[['Test','Erstelle einen Test über '],['Bild','Male '],['Aufgaben','Erstelle 10 Aufgaben zu '],['Text','Schreibe ein Gedicht über '],['Plan','Plane '],['Zusammenfassen','Fasse zusammen: '],['Erklären','Erkläre '],['Rechnen','Berechne ']];
WERKZEUGE.forEach(([n,v])=>{const b=el('button','',esc(n));b.type='button';b.onclick=()=>{feld.value=v;feld.focus();groesse();knopf();try{feld.setSelectionRange(v.length,v.length)}catch(e){}};$('werkzeuge').appendChild(b)});

/* ---------- Menü und Knöpfe ---------- */
function menue(auf){$('seite').classList.toggle('offen',auf);$('schleier').classList.toggle('offen',auf)}
$('menue').onclick=()=>menue(true);
$('schleier').onclick=()=>menue(false);
const neuKlick=()=>{const c=aktiv();if(c&&!c.nachrichten.length){menue(false);feld.focus();return}neuerChat();alles();menue(false);feld.focus()};
$('neu').onclick=neuKlick;$('neu2').onclick=neuKlick;
$('gedaechtnis').onclick=()=>{menue(false);senden('Was weißt du alles?')};
$('grossZu').onclick=()=>$('gross').hidden=true;
$('gross').onclick=e=>{if(e.target.id==='gross')$('gross').hidden=true};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('gross').hidden=true;menue(false)}});

/* Leere Chats beim Start aufräumen */
S.d.liste=S.d.liste.filter(c=>c.nachrichten.length||c.id===S.d.aktiv);
startZeigen();
alles();
knopf();
}

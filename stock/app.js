import{pdf,envoyer,totaux,TITRE}from'/stock/rapport.js';
import{esc,ic,fr,F,pic,today,hour,shrink}from'/stock/lib.js';
const $=s=>document.querySelector(s),app=$('#app'),over=$('#over'),uid=()=>crypto.randomUUID();
const M={sale:{t:'Vente',i:'shopping-basket',go:'Vendu',say:'Vente. Touche le produit vendu.',done:'C’est vendu'},in:{t:'Arrivage',i:'truck',go:'Reçu',say:'Arrivage. Touche le produit reçu.',done:'C’est reçu'},loss:{t:'Perte',i:'trash-2',go:'Perdu',say:'Perte. Touche le produit abîmé ou perdu.',done:'C’est noté'},count:{t:'Compter',i:'clipboard-list',go:'C’est bon',say:'Compter. Touche un produit, puis compte ce qui reste.',done:'C’est compté'}};
const WHY=[['abime','Abîmé','hammer'],['perime','Périmé','calendar-x'],['perdu','Disparu','circle-help']];

// ---------- Mémoire du téléphone (marche sans internet) ----------
const dbp=new Promise((ok,no)=>{const r=indexedDB.open('mr-stock',1);r.onupgradeneeded=()=>{r.result.createObjectStore('kv');r.result.createObjectStore('out',{keyPath:'id'});r.result.createObjectStore('hist',{keyPath:'id'})};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(st,mode,f)=>{const t=(await dbp).transaction(st,mode),r=f(t);return new Promise((ok,no)=>{t.oncomplete=()=>ok(r?.result);t.onerror=t.onabort=()=>no(t.error)})};
const get=k=>tx(['kv'],'readonly',t=>t.objectStore('kv').get(k)),put=(k,v)=>tx(['kv'],'readwrite',t=>t.objectStore('kv').put(v,k)),all=s=>tx([s],'readonly',t=>t.objectStore(s).getAll());
let S={users:[],me:null,cat:[],stock:{}},out=[],hist=[],online=navigator.onLine;
const me=()=>S.users.find(u=>u.id===S.me),save=()=>put('s',S);
const prods=()=>{const have=new Set(S.cat.map(p=>p.id));return[...S.cat,...out.filter(o=>o.k==='product'&&!have.has(o.id)).map(o=>o.local)]};
// Stock connu du serveur + ce que ce téléphone n'a pas encore envoyé
const reste=k=>{let q=S.stock?.[S.me]?.[k];const no=new Set(out.filter(o=>o.k==='void').map(o=>o.ev));for(const o of out)if(o.k==='event'&&o.sku===k&&o.who===S.me&&!no.has(o.id))q=o.type==='count'?o.qty:q===undefined?q:o.type==='in'?q+o.qty:q-o.qty;return q};
const find=sku=>{for(const p of prods())for(const k of p.skus)if(k.id===sku)return{p,k};return{}};

// ---------- Voix ----------
let voix=null;const pickVoice=()=>{const v=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang));voix=v.find(x=>x.localService)||v[0]||null};
if('speechSynthesis'in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
let aud=null;const hush=()=>{aud?.pause();aud=null;window.speechSynthesis?.cancel()};
function say(t,force){$('#live').textContent=t;if(!('speechSynthesis'in window)||!(force||me()?.voice))return;hush();const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';if(voix)u.voice=voix;u.rate=.92;speechSynthesis.speak(u)}
const lab=l=>(l||'').replace(/(\d)\s*kg\b/i,'$1 kilos').replace(/(\d)\s*g\b/i,'$1 grammes').replace(/(\d)\s*(cl)\b/i,'$1 centilitres').replace(/(\d)\s*l\b/i,'$1 litres');
function sayP(p,rest='',force){if(!p.name&&p.audio&&(force||me()?.voice)){hush();aud=new Audio(p.audio);if(rest)aud.onended=()=>say(rest,force);aud.play().catch(()=>{});return}say((p.name||'Nouveau produit')+'. '+rest,force)}

// ---------- Envoi vers le patron ----------
let busy=false,again=false,needCode=false;
async function sync(){
  if(busy){again=true;return}const u=me();if(!u)return;busy=true;
  try{for(const who of [...new Set([S.me,...out.map(o=>o.who)])]){const usr=S.users.find(x=>x.id===who);if(!usr)continue;
    for(let first=true;;first=false){
      const mine=out.filter(o=>o.who===who);if(!first&&!mine.length)break;
      const pr=mine.filter(o=>o.k==='product').slice(0,3),wait=new Set(mine.filter(o=>o.k==='product'&&!pr.includes(o)).map(o=>o.id+'-1'));
      const ev=mine.filter(o=>o.k==='event'&&!wait.has(o.sku)).slice(0,100),sent=new Set(ev.map(e=>e.id)),left=new Set(mine.filter(o=>o.k==='event'&&!sent.has(o.id)).map(o=>o.id));
      const vo=mine.filter(o=>o.k==='void'&&!left.has(o.ev)).slice(0,100);
      const r=await fetch('/stock/api/sync',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+usr.token},signal:AbortSignal.timeout?.(40000),
        body:JSON.stringify({now:Date.now(),products:pr.map(({id,name,price,photo,audio})=>({id,name,price,photo,audio})),events:ev.map(({id,ts,type,sku,qty,price,reason})=>({id,ts,type,sku,qty,price,reason})),voids:vo.map(o=>o.ev)})});
      if(r.status===401){if(who===S.me)needCode=true;break}if(!r.ok)throw 0;
      const d=await r.json(),gone=new Set([...d.ok,...d.refused]);online=true;if(who===S.me)needCode=false;
      Object.assign(usr,{name:d.seller.name,shop:d.seller.shop});if(usr.srv!==d.seller.voice){usr.voice=usr.srv=d.seller.voice}
      S.cat=d.catalog;(S.stock??={})[usr.id]=d.stock||{};await save();
      const rm=out.filter(o=>gone.has(o.id));await tx(['out'],'readwrite',t=>{rm.forEach(o=>t.objectStore('out').delete(o.id))});out=out.filter(o=>!gone.has(o.id));
      if(!rm.length)break}}
    keepPhotos()}
  catch{online=false}
  busy=false;status();if(route().scr==='grid'&&!over.innerHTML&&document.activeElement?.type!=='search')render(1);if(again){again=false;sync()}}
async function keepPhotos(){try{const c=await caches.open('media');for(const p of S.cat)for(const u of[p.photo,p.audio])if(u&&!await c.match(u)){const r=await fetch(u);if(r.ok)await c.put(u,r)}}catch{}}
async function add(o){o.who=S.me;const h=o.k==='event'?{...o,day:new Date(o.ts).toISOString().slice(0,10)}:null;
  await tx(['out','hist'],'readwrite',t=>{t.objectStore('out').put(o);if(h)t.objectStore('hist').put(h)});out.push(o);if(h)hist.push(h);sync()}
async function undo(id){const h=hist.find(x=>x.id===id);if(!h||h.no)return;h.no=1;await tx(['hist'],'readwrite',t=>t.objectStore('hist').put(h));await add({k:'void',id:'void:'+id,ev:id});}
let lastTs=0;const now=()=>lastTs=Math.max(Date.now(),lastTs+1);
const waiting=()=>out.length;
function status(){const e=$('#sent');if(!e)return;const n=waiting();e.className='sent'+(n||!online?' wait':'');e.innerHTML=needCode?`${ic('key-round')}Demande un code au patron`:n?`${ic(online?'cloud-upload':'cloud-off')}${n} à envoyer`:online?`${ic('cloud-check')}Tout est envoyé`:`${ic('cloud-off')}Pas d’internet, continue`;e.onclick=()=>{if(needCode)return codeScreen();say(n?`${n} à envoyer. Ça partira tout seul avec internet.`:'Tout est envoyé.');sync()}}

// ---------- Écrans ----------
const route=()=>{const[a,b]=location.hash.slice(2).split('/');return M[a]?{scr:'grid',m:a,p:b}:{scr:a||'home'}};
const back=()=>history.length>1&&history.state?.in?history.back():location.replace('#/');
const go=h=>{history.pushState({in:1},'',h);render()};
addEventListener('popstate',()=>render());addEventListener('hashchange',()=>render());
const mine=()=>hist.filter(h=>h.who===S.me&&h.day===today());
const top=(t,sub='',b=1)=>`<header class="top">${b?`<button class="rb" id="bk" aria-label="Retour">${ic('arrow-left')}</button>`:''}<h1>${t}${sub?`<small>${sub}</small>`:''}</h1>`;
let cur='',filt='',query='',wz=null;
function render(soft){
  if(needCode&&!S.users.some(u=>u.id===S.me)||!S.users.length)return S.users.length?codeScreen():welcome();
  if(!S.me)return whoScreen();
  const r=route(),key=r.scr+(r.m||'');app.dataset.m=r.m||'';over.dataset.m=r.m||'';
  if(!soft)over.innerHTML='';if(key!==cur){$('#undo')?.remove();filt='';query='';scrollTo(0,0)}
  if(r.scr==='home'){wz=null;home(key!==cur)}else if(r.scr==='jour')day();else if(r.scr==='rapport')rapport();else if(r.scr==='nouveau')wizard();else if(r.scr==='grid'){grid(r.m,key!==cur);if(r.p&&!soft){const p=prods().find(x=>x.id===r.p);if(p)(r.m==='count'?counter:sheet)(r.m,p)}}
  cur=key;const b=$('#bk');if(b)b.onclick=back}
function home(){const u=me(),s=mine().filter(h=>h.type==='sale'&&!h.no),tot=s.reduce((a,h)=>a+h.qty*h.price,0);
  app.innerHTML=`${top(esc(u.name),esc(u.shop),0)}<button class="rb" id="vx" aria-label="${u.voice?'Couper':'Activer'} la voix" aria-pressed="${!!u.voice}">${ic(u.voice?'volume-2':'volume-x')}</button>${S.users.length>1?`<button class="rb" id="sw" aria-label="Changer de personne">${ic('users')}</button>`:''}</header>
  <main class="wrap" style="max-width:640px;padding-bottom:20px"><div class="tiles">${Object.entries(M).map(([k,m])=>`<button class="tile" data-m="${k}">${ic(m.i)}${m.t}</button>`).join('')}</div>
  <button class="day" id="dy">${ic('coins')}<span>Aujourd’hui<b class="num">${F(tot)}</b></span>${ic('list')}</button><button class="day rp" id="rp">${ic('send')}<span><b>Envoyer le rapport</b></span></button><button id="sent"></button></main>`;
  $('#sent').style.width='100%';status();
  app.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{say(M[b.dataset.m].say);go('#/'+b.dataset.m)});
  $('#rp').onclick=()=>{say('Envoyer le rapport. Choisis : le jour, la semaine, ou le mois.');go('#/rapport')};$('#dy').onclick=()=>{say(`Aujourd’hui, tu as vendu pour ${tot} francs.`);go('#/jour')};
  $('#vx').onclick=()=>{u.voice=!u.voice;save();u.voice?say('La voix est allumée.'):hush();home()};if($('#sw'))$('#sw').onclick=()=>{S.me=null;save();render()}}
const priceOf=p=>p.skus.length>1?`${fr(p.skus[0].price)} – ${F(p.skus.at(-1).price)}`:F(p.skus[0]?.price||0);
const counted=p=>{const d=new Set(hist.filter(h=>h.type==='count'&&!h.no&&h.who===S.me&&Date.now()-h.ts<864e5).map(h=>h.sku));return p.skus.every(k=>d.has(k.id))};
const resteT=p=>{const q=p.skus.map(k=>reste(k.id));return q.every(x=>x===undefined)?'':`<span class="rs num${q.every(x=>x!==undefined&&x<=0)?' no':''}">${ic('package')}${q.map(x=>x===undefined?'?':fr(Math.max(0,x))).join(' / ')}</span>`};
function grid(m,fresh){const P=prods(),cats=[...new Set(P.map(p=>p.cat||'Autres'))],n=m==='count'?P.filter(counted).length:0;
  const nq=query.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),L=P.filter(p=>(!filt||(p.cat||'Autres')===filt)&&(!nq||p.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(nq)));
  const addB=`<button class="p add" id="nw">${ic('camera')}Nouveau produit</button>`;
  const cards=L.map(p=>{const d=m==='count'&&counted(p);return`<button class="p${d?' done':''}" data-p="${esc(p.id)}">${pic(p)}${d?`<span class="ok">${ic('check')}</span>`:''}<div class="t">${esc(p.name||'Nouveau')}<span class="num">${priceOf(p)}</span>${m==='count'?'':resteT(p)}</div></button>`}).join('');
  if(!fresh&&$('#g')){$('#g').innerHTML=(m==='in'?addB:'')+cards+(m==='in'?'':addB);bind();cb();return}
  app.innerHTML=`${top(M[m].t,m==='count'?`<span id="nb"></span>`:'')}<button class="rb" id="hp" aria-label="Écouter">${ic('volume-2')}</button><span class="rb" style="background:#fff;color:var(--m)">${ic(M[m].i)}</span></header><main class="wrap">${m==='count'?'<div class="bar"><i id="pb"></i></div>':''}
  ${me().voice?'':`<label class="find">${ic('search')}<span class="sr">Chercher un produit</span><input type="search" placeholder="Chercher"></label>`}
  <div class="cats"><button class="cat all" data-c="">Tout</button>${cats.map(c=>`<button class="cat" data-c="${esc(c)}">${pic(P.find(p=>(p.cat||'Autres')===c&&p.photo)||{name:c})}${esc(c)}</button>`).join('')}</div><div class="grid" id="g">${(m==='in'?addB:'')+cards+(m==='in'?'':addB)}</div></main>`;
  $('#hp').onclick=()=>say(M[m].say,1);const q=$('.find input');if(q)q.oninput=()=>{query=q.value;grid(m)};
  app.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{filt=b.dataset.c;if(filt)say(filt);grid(m)});bind();cb();
  function cb(){app.querySelectorAll('.cat').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===filt));if(m==='count'){$('#nb').textContent=`${n} sur ${P.length}`;$('#pb').style.width=100*n/P.length+'%'}}
  function bind(){app.querySelectorAll('.p[data-p]').forEach(b=>b.onclick=()=>go(`#/${m}/${b.dataset.p}`));$('#nw').onclick=()=>{wz={from:m,step:0};go('#/nouveau')}}}

const head=p=>`<div class="hd">${pic(p)}<h2 id="ti">${esc(p.name||'Nouveau produit')}</h2><button class="rb v" id="sp" aria-label="Écouter">${ic('volume-2')}</button><button class="rb" id="cl" aria-label="Fermer">${ic('x')}</button></div>`;
const dlg=(h)=>{const open=!!over.querySelector('.sheet');over.innerHTML=`<div class="sheet${open?'':' in'}" role="dialog" aria-modal="true" aria-labelledby="ti">${h}</div>`;$('#cl').onclick=back;over.onclick=e=>{if(e.target===over)back()};over.querySelector('.go,.kp button')?.focus({preventScroll:true})};
addEventListener('keydown',e=>{if(e.key==='Escape'&&over.innerHTML)back()});
function sheet(m,p){const q=Object.fromEntries(p.skus.map(k=>[k.id,p.skus.length===1?1:0]));let why='abime',ed=null;
  const list=()=>p.skus.map(k=>`${k.label?lab(k.label)+', ':''}${k.price} francs`).join('. ');
  const draw=()=>{if(ed){const k=p.skus.find(x=>x.id===ed);return pad(p,k.label,q[ed]||'',v=>{q[ed]=v||0;ed=null;draw()},()=>{ed=null;draw()})}
    const n=Object.values(q).reduce((a,b)=>a+b,0),t=p.skus.reduce((a,k)=>a+k.price*q[k.id],0);
    dlg(`${head(p)}${p.skus.map(k=>`<div class="row${q[k.id]?' on':''}"><div class="l"><span>${esc(k.label||'1 pièce')}${reste(k.id)===undefined?'':` <span class="rs num${reste(k.id)<=0?' no':''}">${ic('package')}${fr(Math.max(0,reste(k.id)))}</span>`}</span><b class="num">${F(k.price)}</b></div><div class="st"><button class="mi" data-k="${k.id}" data-d="-1" aria-label="Moins un">${ic('minus')}</button><button class="q num" data-e="${k.id}" aria-label="Quantité ${q[k.id]}, changer">${q[k.id]}</button><button class="pl" data-k="${k.id}" data-d="1" aria-label="Plus un">${ic('plus')}</button></div></div>`).join('')}
    ${m==='loss'?`<div class="why">${WHY.map(w=>`<button data-w="${w[0]}" aria-pressed="${why===w[0]}">${ic(w[2])}${w[1]}</button>`).join('')}</div>`:''}
    <button class="go" ${n?'':'disabled'}>${ic('check')}<span>${M[m].go}${m==='sale'&&n?` <span class="num">${F(t)}</span>`:''}</span></button>`);
    $('#sp').onclick=()=>sayP(p,list(),1);
    over.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const i=b.dataset.k;q[i]=Math.min(99999,Math.max(0,q[i]+ +b.dataset.d));say(String(q[i]));draw();over.querySelector(`[data-k="${i}"][data-d="${b.dataset.d}"]`).focus()});
    over.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{ed=b.dataset.e;draw()});
    over.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{why=b.dataset.w;say(WHY.find(w=>w[0]===why)[1]);draw()});
    over.querySelector('.go').onclick=async e=>{e.currentTarget.disabled=true;const ids=[];for(const k of p.skus)if(q[k.id]){const id=uid();ids.push(id);await add({k:'event',id,ts:now(),type:m,sku:k.id,qty:q[k.id],price:k.price,reason:m==='loss'?why:''})}
      const tt=m==='sale'?`${M[m].done}. ${t} francs.`:`${M[m].done}. ${n}.`;done(m,m==='sale'?F(t):`${M[m].t} : ${n}`,tt,ids,p)}};
  draw();sayP(p,list())}
// Pavé de chiffres
function pad(p,label,v0,ok,cancel,o={}){let v=String(v0||''),fresh=!!v;
  const draw=()=>{dlg(`${head(p)}${label?`<div class="row" style="text-align:center;font-size:24px;font-weight:700;padding:8px">${esc(label)}</div>`:''}<div class="disp num" aria-live="polite">${v===''?'<span style="color:#8a8378">?</span>':fr(+v)}${o.f?'<small>F</small>':''}</div><div class="kp">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-n="${n}">${n}</button>`).join('')}<button data-n="x" aria-label="Effacer">${ic('delete')}</button><button data-n="0">0</button><button data-n="00">00</button></div><button class="go" ${v===''?'disabled':''}>${ic('check')}${o.go||'C’est bon'}</button>`);
    $('#cl').onclick=cancel;over.onclick=e=>{if(e.target===over)cancel()};$('#sp').onclick=()=>sayP(p,(label?lab(label)+'. ':'')+(o.say||''),1);
    over.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>key(b.dataset.n));over.querySelector('.go').onclick=()=>{over.onkeydown=null;say(v);ok(+v)}};
  const key=n=>{if(n==='x')v=fresh?'':v.slice(0,-1);else v=((fresh?'':v)+n).replace(/^0+(?=\d)/,'').slice(0,o.f?7:5);fresh=false;draw()};
  over.onkeydown=e=>{if(/^\d$/.test(e.key))key(e.key);else if(e.key==='Backspace')key('x')};draw()}
function counter(m,p){let i=0;const ids=[];const next=()=>{const k=p.skus[i];const ask=`${k.label?lab(k.label)+'. ':''}Il en reste combien ?`;
  pad(p,k.label,'',async v=>{const id=uid();ids.push(id);await add({k:'event',id,ts:now(),type:'count',sku:k.id,qty:v,price:k.price,reason:''});if(++i<p.skus.length)return next();const left=prods().filter(x=>!counted(x)).length;done(m,left?'Compté':'Tout est compté',left?'C’est compté.':'Bravo ! Tout est compté.',ids,p)},back,{say:'Il en reste combien ?'});
  i?say(ask):sayP(p,ask)};next()}
let ut;function done(m,t,voice,ids,p){over.onclick=null;over.innerHTML=`<div class="big" role="status">${ic('check')}${t}</div>`;navigator.vibrate?.(80);say(voice);
  setTimeout(()=>{if(route().p)back();else over.innerHTML='';setTimeout(()=>bar(p,t,ids),60)},1300)}
function bar(p,t,ids){$('#undo')?.remove();const d=document.createElement('div');d.id='undo';d.innerHTML=`<span>${esc(p.name||'Nouveau produit')} · ${t}</span><button>${ic('undo-2')}Annuler</button>`;document.body.append(d);clearTimeout(ut);ut=setTimeout(()=>d.remove(),9000);d.querySelector('button').onclick=async()=>{d.remove();for(const i of ids)await undo(i);say('C’est annulé.');render(1)}}
function day(){const L=mine().sort((a,b)=>b.ts-a.ts);app.dataset.m='';
  app.innerHTML=`${top('Aujourd’hui',F(L.filter(h=>h.type==='sale'&&!h.no).reduce((a,h)=>a+h.qty*h.price,0)))}</header><main class="wrap" style="max-width:640px">${L.map(h=>{const{p,k}=find(h.sku);return`<div class="hist${h.no?' no':''}" data-m="${h.type}">${pic(p)}<div class="x">${esc(p?.name||'Nouveau')} ${esc(k?.label||'')}<small>${M[h.type].t} · ${hour(h.ts)}${h.type==='sale'?' · '+F(h.qty*h.price):''}</small></div><span class="n num">${fr(h.qty)}</span>${h.no?'':`<button class="del" data-u="${h.id}" aria-label="Annuler">${ic('undo-2')}</button>`}</div>`}).join('')||`<p style="text-align:center;padding:50px 20px;font-size:22px">Rien pour le moment.</p>`}</main>`;
  app.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const h=hist.find(x=>x.id===b.dataset.u),{p,k}=find(h.sku);over.dataset.m='loss';dlg(`${head(p||{})}<p style="font-size:24px;font-weight:700;text-align:center;padding:8px 0 16px">Annuler ${M[h.type].t.toLowerCase()} : ${h.qty} ?</p><button class="go">${ic('undo-2')}Oui, annuler</button>`);$('#cl').onclick=()=>{over.innerHTML=''};over.onclick=null;$('#sp').onclick=()=>say('Tu veux annuler ?',1);say(`Tu veux annuler ? ${p?.name||''}, ${h.qty}.`);over.querySelector('.go').onclick=async()=>{await undo(h.id);say('C’est annulé.');over.innerHTML='';day()}});$('#bk').onclick=back}

// ---------- Rapport à envoyer par WhatsApp ----------
const PER=[['jour','Jour','1'],['semaine','Semaine','7'],['mois','Mois','31']];
function rapport(){app.innerHTML=`${top('Rapport')}</header><main class="wrap" style="max-width:640px"><div class="per">${PER.map(p=>`<button data-per="${p[0]}"><i class="num" aria-hidden="true">${p[2]}</i>${p[1]}</button>`).join('')}</div><div id="rz" aria-live="polite"></div></main>`;$('#bk').onclick=back;
  app.querySelectorAll('[data-per]').forEach(b=>b.onclick=()=>prepare(b.dataset.per))}
async function prepare(per){const z=$('#rz');app.querySelectorAll('[data-per]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.per===per));z.innerHTML='<p class="wt">Attends un peu…</p>';say(PER.find(p=>p[0]===per)[1]+'. Attends un peu.');const tag=z.dataset.t=per+Date.now(),still=()=>$('#rz')?.dataset.t===tag;
  const no=()=>{if(!still())return;z.innerHTML=`<p class="wt">${ic('cloud-off')}Il faut internet pour envoyer.</p><button class="go">Réessayer</button>`;z.querySelector('.go').onclick=()=>prepare(per);say('Il faut internet pour envoyer. Réessaie.')};
  for(let i=0;i<40&&busy;i++)await new Promise(r=>setTimeout(r,250));await sync();if(waiting()||!online)return no();
  let d;try{const r=await fetch('/stock/api/rapport',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+me().token},body:JSON.stringify({per})});if(!r.ok)throw 0;d=await r.json()}catch{return no()}
  if(!still())return;const f=pdf(d),t=totaux(d);
  z.innerHTML=`<div class="doc">${ic('file-text')}<span>${TITRE[per]}<b class="num">${F(t.ca)}</b></span></div><button class="go">${ic('send')}Envoyer</button><p class="wt" id="rm" hidden></p>`;say('Le document est prêt. Touche le bouton vert, puis touche WhatsApp.');
  z.querySelector('.go').onclick=async()=>{hush();const r=await envoyer(d,f,d.wa),m=$('#rm');if(!m||r==='annule')return;m.hidden=false;m.textContent=r==='partage'?'Vérifie dans WhatsApp que le document est parti.':'Le document est téléchargé. Ajoute-le dans WhatsApp.';say(m.textContent)}}

// ---------- Nouveau produit : photo, nom dit à la voix, prix ----------
let rec=null;
function wizard(){if(!wz)wz={from:'in',step:0};app.dataset.m=over.dataset.m=wz.from;const w=wz,u=me(),dots=`<div class="dots">${[0,1,2].map(i=>`<i class="${i<=w.step?'on':''}"></i>`).join('')}</div>`;
  const shell=h=>{app.innerHTML=`${top('Nouveau produit')}</header><main class="wrap"><div class="step">${dots}${h}</div></main>`;$('#bk').onclick=()=>{rec?.stop?.();if(w.step){w.step--;wizard()}else back()}};
  if(w.step===0){shell(`<label class="shot${w.photo?' has':''}">${w.photo?`<img src="${w.photo}" alt="Photo du produit">`:ic('camera')+'Prends la photo'}<input class="sr" type="file" accept="image/*" capture="environment"></label><button class="go" ${w.photo?'':'disabled'}>${ic('arrow-right')}Suivant</button>`);if(!w.photo)say('Prends une photo du produit.');
    app.querySelector('input').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{w.photo=await shrink(f)}catch{return say('La photo ne marche pas. Recommence.')}wizard()};app.querySelector('.go').onclick=()=>{w.step=1;wizard()}}
  else if(w.step===1){shell(`${u.voice?'':`<label style="width:100%;text-align:left;font-weight:600">Nom du produit<input type="text" maxlength="60" value="${esc(w.name||'')}"></label><p>ou dis le nom :</p>`}<button class="mic" aria-label="Enregistrer le nom">${ic('mic')}</button><p id="mt" style="font-size:22px;font-weight:600">${w.audio?'':'Touche et dis le nom'}</p>${w.audio?`<button class="day" id="pl" style="margin:0;width:auto;font-weight:700">${ic('play')}Écouter</button>`:''}<button class="go" ${w.audio||w.name||!canRec()?'':'disabled'}>${ic('arrow-right')}Suivant</button>`);if(!w.audio)say('Touche le micro, et dis le nom du produit.');
    const inp=app.querySelector('input[type=text]');if(inp)inp.oninput=()=>{w.name=inp.value.trim();app.querySelector('.go').disabled=!w.name&&!w.audio};
    if($('#pl'))$('#pl').onclick=()=>{hush();aud=new Audio(w.audio);aud.play()};app.querySelector('.go').onclick=()=>{rec?.stop?.();w.step=2;wizard()};app.querySelector('.mic').onclick=e=>record(w,e.currentTarget)}
  else{shell('');const p={name:w.name||'Nouveau produit',photo:w.photo};pad(p,'','',async v=>{const id=uid();const local={id,name:w.name||'',cat:'Nouveaux',photo:w.photo,audio:w.audio||'',skus:[{id:id+'-1',label:'',price:v}]};await add({k:'product',id,name:w.name||'',price:v,photo:w.photo,audio:w.audio||'',local});const f=w.from;wz=null;history.replaceState({in:1},'',`#/${f}/${id}`);cur='';render()},()=>{over.innerHTML='';w.step=1;wizard()},{f:1,say:'Quel est le prix ?'});say('Quel est le prix ?')}}
const canRec=()=>!!(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder);
async function record(w,b){if(rec)return rec.stop();hush();try{const s=await navigator.mediaDevices.getUserMedia({audio:true}),r=new MediaRecorder(s,{audioBitsPerSecond:32000}),ch=[];rec=r;const t=setTimeout(()=>r.state==='recording'&&r.stop(),5000);b.classList.add('rec');b.innerHTML=ic('square');$('#mt').textContent='Parle…';
    r.ondataavailable=e=>ch.push(e.data);r.onstop=()=>{clearTimeout(t);rec=null;s.getTracks().forEach(x=>x.stop());const f=new FileReader();f.onload=()=>{w.audio=f.result.replace(/^data:([^;,]+)[^,]*,/,'data:$1;base64,').replace(/^data:video\//,'data:audio/');if(wz===w&&w.step===1)wizard()};f.readAsDataURL(new Blob(ch,{type:r.mimeType||'audio/webm'}))};r.start()}
  catch{rec=null;$('#mt').textContent='Le micro ne marche pas. Continue.';app.querySelector('.go').disabled=false;say('Le micro ne marche pas. Continue.')}}

// ---------- Entrée avec le code du patron ----------
function welcome(){app.dataset.m='';over.innerHTML='';app.innerHTML=`<div class="login"><img class="logo" src="/stock/icon-192.png" alt=""><h1>Épicerie Maman Ruth</h1><button class="door" id="dv">${ic('shopping-basket')}Vendeuse</button><a class="door ad" href="/stock/patron">${ic('key-round')}Administration</a></div>`;$('#dv').onclick=()=>codeScreen()}
function whoScreen(){app.dataset.m='';app.innerHTML=`<div class="login"><h1>Qui es-tu ?</h1><div>${S.users.map((u,i)=>`<button class="face" data-i="${u.id}"><i style="background:${['#1F3A2D','#B5341C','#1D4ED8','#8F5406','#7E1530'][i%5]}">${esc(u.name[0].toUpperCase())}</i>${esc(u.name)}</button>`).join('')}</div><button class="sent" id="nc">${ic('plus')}Autre personne</button><a class="sent" href="/stock/patron">${ic('key-round')}Administration</a></div>`;app.querySelectorAll('.face').forEach(b=>b.onclick=()=>{S.me=b.dataset.i;save();cur='';render();say('Bonjour '+me().name);sync()});$('#nc').onclick=()=>codeScreen()}
function codeScreen(pre='',err=''){let v=pre;app.dataset.m='';over.innerHTML='';const draw=()=>{app.innerHTML=`<div class="login"><button class="rb bkc" id="bc" aria-label="Retour">${ic('arrow-left')}</button><h1>Ton code</h1><div class="disp num" style="letter-spacing:.12em">${v.padEnd(6,'·')}</div>${err?`<p class="msg" role="alert">${esc(err)}</p>`:'<p>Le patron te donne 6 chiffres.</p>'}<div class="kp">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-n="${n}">${n}</button>`).join('')}<span></span><button data-n="0">0</button><button data-n="x" aria-label="Effacer">${ic('delete')}</button></div></div>`;$('#bc').onclick=()=>S.users.length?(needCode=false,S.me=null,render()):welcome();app.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>key(b.dataset.n))};
  const key=n=>{err='';v=n==='x'?v.slice(0,-1):(v+n).slice(0,6);draw();if(v.length===6)send()};
  const send=async()=>{try{const r=await fetch('/stock/api/entrer',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({code:v})}),d=await r.json();if(!r.ok){err=d.erreur;v='';return draw()}
      S.users=[...S.users.filter(u=>u.id!==d.seller.id),{...d.seller,token:d.token,srv:d.seller.voice}];S.me=d.seller.id;needCode=false;try{localStorage.removeItem('role')}catch{};await save();history.replaceState(null,'','#/');cur='';render();say('Bonjour '+d.seller.name);sync()}catch{err='Il faut internet pour entrer la première fois.';v='';draw()}};
  draw();if(v.length===6)send()}

// ---------- Démarrage ----------
try{if(localStorage.getItem('role')==='patron'&&!location.hash&&!new URLSearchParams(location.search).has('vente'))location.replace('/stock/patron')}catch{}
S=await get('s')||S;out=await all('out');const lim=new Date(Date.now()-3*864e5).toISOString().slice(0,10);hist=await all('hist');const old=hist.filter(h=>h.day<lim);if(old.length){tx(['hist'],'readwrite',t=>{old.forEach(h=>t.objectStore('hist').delete(h.id))});hist=hist.filter(h=>h.day>=lim)}
navigator.storage?.persist?.();
const c=/^#c=(\d{6})$/.exec(location.hash);if(c){history.replaceState(null,'','#/');codeScreen(c[1])}else{render();sync()}
addEventListener('online',sync);addEventListener('offline',()=>{online=false;status()});document.addEventListener('visibilitychange',()=>document.visibilityState==='visible'&&sync());setInterval(sync,45000);
if('serviceWorker'in navigator)navigator.serviceWorker.register('/stock/sw.js');

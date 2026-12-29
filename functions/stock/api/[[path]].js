// Serveur du stock Maman Ruth : vendeuses (/stock/api/entrer, /stock/api/sync) et patron (/stock/api/patron/*). Heure de Lomé = UTC.
const enc=new TextEncoder(),hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
const rand=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const json=(o,s=200,h={})=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...h}});
class Err extends Error{constructor(s,m){super(m);this.s=s}}
const same=(a,b)=>{if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let r=0;for(let i=0;i<a.length;i++)r|=a.charCodeAt(i)^b.charCodeAt(i);return r===0};
async function pbk(p,salt){const k=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:100000},k,256))}
const txt=(v,n)=>String(v??'').replace(/[\u0000-\u001f]/g,' ').trim().slice(0,n);
const int=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b?v:null;
const okId=v=>typeof v==='string'&&/^[\w-]{1,64}$/.test(v);
const DAY=864e5,TYPES=['sale','in','loss','count'],REASONS=['abime','perime','perdu'];
const monthOf=ts=>new Date(ts).toISOString().slice(0,7);
const mStart=m=>Date.parse(m+'-01T00:00:00Z');
const mAdd=(m,d)=>{const x=new Date(mStart(m));x.setUTCMonth(x.getUTCMonth()+d);return x.toISOString().slice(0,7)};

// Essais ratés : limite par appareil et limite générale
async function guard(db,keys){const t=Date.now()-9e5;for(const [k,max] of keys){const r=await db.prepare('SELECT COUNT(*) c FROM attempts WHERE k=? AND t>?').bind(k,t).first();if(r.c>=max)throw new Err(429,'Trop d’essais. Attendez 15 minutes.')}}
const fail=(db,keys)=>db.batch([db.prepare('DELETE FROM attempts WHERE t<?').bind(Date.now()-DAY),...keys.map(([k])=>db.prepare('INSERT INTO attempts VALUES(?,?)').bind(k,Date.now()))]);

async function saveMedia(db,d,kind){
  const m=/^data:(image\/(?:jpeg|webp|png)|audio\/(?:webm|mp4|ogg|mpeg|aac))(?:;codecs=[\w.,"-]+)?;base64,([A-Za-z0-9+/=]+)$/.exec(d||'');
  if(!m||!m[1].startsWith(kind)||m[2].length>7e5)return'';
  const id=rand(16);await db.prepare('INSERT INTO media VALUES(?,?,?,?)').bind(id,m[1],m[2],Date.now()).run();return'/stock/api/media/'+id}

async function catalog(db,all){
  const [p,s]=await db.batch([db.prepare(`SELECT id,name,cat,photo,audio,active,is_new,pos,created_by FROM products ${all?'':'WHERE active=1'} ORDER BY pos,rowid`),db.prepare(`SELECT id,product_id,label,price,low,active FROM skus ${all?'':'WHERE active=1'} ORDER BY pos,rowid`)]);
  const by={};for(const k of s.results)(by[k.product_id]??=[]).push({id:k.id,label:k.label,price:k.price,...(all?{low:k.low,active:k.active}:{})});
  return p.results.map(x=>({...x,skus:by[x.id]||[]})).filter(x=>all||x.skus.length)}

// ---------- Calcul du stock : on rejoue les mouvements dans l'ordre ----------
// q = quantité ; known = déjà compté au moins une fois. Le tout premier comptage fixe le stock de départ (pas un écart).
function apply(st,e,r){
  const s=st[e.sku_id]??={q:0,known:0};
  if(e.type==='in'){s.q+=e.qty;if(r)r.in+=e.qty}
  else if(e.type==='sale'){s.q-=e.qty;if(r){r.sold+=e.qty;r.ca+=e.qty*e.price}}
  else if(e.type==='loss'){s.q-=e.qty;if(r)r.lost+=e.qty}
  else{const d=e.qty-s.q;if(r){if(s.known)r.gap+=d;else r.start+=d;r.counted=e.ts;r.count=e.qty}s.q=e.qty;s.known=1}}
const evs=(db,shop,a,b)=>db.prepare('SELECT type,sku_id,qty,price,ts FROM events WHERE shop_id=? AND ts>=? AND ts<? AND void=0 ORDER BY ts,n').bind(shop,a,b).all().then(r=>r.results);
async function stateAt(db,shop,month){ // état au 1er du mois
  const prev=mAdd(month,-1),sn=await db.prepare('SELECT month,data FROM snaps WHERE shop_id=? AND month<=? ORDER BY month DESC LIMIT 1').bind(shop,prev).first();
  const st=sn?JSON.parse(sn.data):{};if(sn?.month===prev)return st;
  for(const e of await evs(db,shop,sn?mStart(mAdd(sn.month,1)):0,mStart(month)))apply(st,e);
  if(Date.now()>mStart(month)+DAY)await db.prepare('INSERT OR REPLACE INTO snaps VALUES(?,?,?)').bind(prev,shop,JSON.stringify(st)).run();
  return st}
async function report(db,shop,a,b){ // mouvements de a (inclus) à b (exclu)
  const m=monthOf(a),st=await stateAt(db,shop,m),rows={};
  if(a>mStart(m))for(const e of await evs(db,shop,mStart(m),a))apply(st,e);
  const row=id=>rows[id]??={start:st[id]?.q||0,in:0,sold:0,lost:0,gap:0,ca:0,counted:0,count:null};
  for(const id in st)row(id);
  for(const e of await evs(db,shop,a,b))apply(st,e,row(e.sku_id));
  for(const id in rows){rows[id].end=st[id].q;rows[id].known=st[id].known}
  return rows}
function periode(per,jour){
  const d=/^20\d\d-\d\d-\d\d$/.test(jour||'')?Date.parse(jour+'T00:00:00Z'):NaN;if(!Number.isFinite(d))throw new Err(400,'Date incorrecte.');
  if(per==='jour')return[d,d+DAY];if(per==='semaine'){const l=d-((new Date(d).getUTCDay()+6)%7)*DAY;return[l,l+7*DAY]}
  if(per==='mois'){const m=monthOf(d);return[mStart(m),mStart(mAdd(m,1))]}throw new Err(400,'Période incorrecte.')}
const setting=async(db,k)=>(await db.prepare('SELECT v FROM settings WHERE k=?').bind(k).first())?.v||'';
async function rapport(db,s,b){
  const now=Date.now(),[from,to]=periode(b.per,new Date(now).toISOString().slice(0,10)),rows=await report(db,s.shop_id,from,to),lignes=[];let jamais=0;
  for(const p of await catalog(db,true))for(const k of p.skus){const r=rows[k.id],on=p.active&&k.active;if(on&&!r?.known)jamais++;if(!r||!(r.in||r.sold||r.lost||r.gap||(r.known&&(on||r.start||r.end))))continue;lignes.push({nom:p.name||'Produit à nommer',format:k.label,prix:k.price,...r})}
  return{per:b.per,from,to,now,shop:s.shop,par:s.name,wa:await setting(db,'wa'),jamais,lignes}}
// À chaque mouvement : on oublie les calculs gardés et on change le numéro de version de la boutique.
const touch=(db,shop,ts)=>[db.prepare('DELETE FROM snaps WHERE shop_id=? AND month>=?').bind(shop,monthOf(ts)),
  db.prepare("INSERT INTO settings VALUES(?,'1') ON CONFLICT(k) DO UPDATE SET v=CAST(v AS INTEGER)+1").bind('v:'+shop)];
// Stock du moment d'une boutique, gardé en mémoire tant que rien ne bouge (peu de lectures).
async function live(db,shop){
  const v=await setting(db,'v:'+shop),c=await db.prepare("SELECT data FROM snaps WHERE shop_id=? AND month='live'").bind(shop).first();
  if(c){const d=JSON.parse(c.data);if(d.v===v)return d.st}
  const m=monthOf(Date.now()),st=await stateAt(db,shop,m);for(const e of await evs(db,shop,mStart(m),mStart(mAdd(m,1))))apply(st,e);
  await db.prepare("INSERT OR REPLACE INTO snaps VALUES('live',?,?)").bind(shop,JSON.stringify({v,st})).run();return st}

async function sellerOf(req,db){
  const t=/^Bearer ([a-f0-9]{64})$/.exec(req.headers.get('authorization')||'');if(!t)throw new Err(401,'Code demandé');
  const s=await db.prepare('SELECT s.id,s.name,s.shop_id,s.voice,h.name shop FROM tokens t JOIN sellers s ON s.id=t.seller_id JOIN shops h ON h.id=s.shop_id WHERE t.hash=? AND s.active=1').bind(await sha(t[1])).first();
  if(!s)throw new Err(401,'Code demandé');return s}

async function sync(db,s,b){
  const now=Date.now(),ok=[],refused=[];
  const skew=Number.isFinite(b.now)&&Math.abs(now-b.now)>12e4?now-b.now:0;
  const time=t=>{t=Number.isFinite(t)?Math.round(t+skew):now;return t>now||t<now-90*DAY?now:t};
  for(const p of (Array.isArray(b.products)?b.products:[]).slice(0,5)){
    if(!okId(p?.id)||int(p.price,0,1e7)===null){refused.push(p?.id);continue}
    if(!await db.prepare('SELECT 1 x FROM products WHERE id=?').bind(p.id).first()){
      const photo=await saveMedia(db,p.photo,'image/'),audio=await saveMedia(db,p.audio,'audio/');
      await db.batch([db.prepare('INSERT OR IGNORE INTO products(id,name,cat,photo,audio,is_new,pos,created_by) VALUES(?,?,?,?,?,1,?,?)').bind(p.id,txt(p.name,60),'Nouveaux',photo,audio,Math.floor(now/1000),s.id),
        db.prepare('INSERT OR IGNORE INTO skus(id,product_id,price,pos) VALUES(?,?,?,1)').bind(p.id+'-1',p.id,p.price)])}
    ok.push(p.id)}
  const list=(Array.isArray(b.events)?b.events:[]).slice(0,100);
  if(list.length){
    const known=new Set((await db.prepare('SELECT id FROM skus').all()).results.map(x=>x.id)),q=[];let min=now;
    for(const e of list){
      if(!okId(e?.id)||!TYPES.includes(e.type)||!known.has(e.sku)||int(e.qty,e.type==='count'?0:1,99999)===null){refused.push(e?.id);continue}
      const ts=time(e.ts);min=Math.min(min,ts);
      q.push(db.prepare('INSERT OR IGNORE INTO events(id,ts,got,type,shop_id,seller_id,sku_id,qty,price,reason) VALUES(?,?,?,?,?,?,?,?,?,?)').bind(e.id,ts,now,e.type,s.shop_id,s.id,e.sku,e.qty,int(e.price,0,1e7)??0,REASONS.includes(e.reason)?e.reason:''));ok.push(e.id)}
    if(q.length)await db.batch([...q,...touch(db,s.shop_id,min)])}
  for(const id of (Array.isArray(b.voids)?b.voids:[]).slice(0,100)){ // une vendeuse n'annule que ses propres saisies récentes
    if(!okId(id))continue;
    const e=await db.prepare('SELECT ts,shop_id FROM events WHERE id=? AND seller_id=? AND ts>?').bind(id,s.id,now-3*DAY).first();
    if(e)await db.batch([db.prepare('UPDATE events SET void=1,void_by=? WHERE id=? AND void=0').bind(s.id,id),...touch(db,e.shop_id,e.ts)]);
    ok.push('void:'+id)}
  await db.prepare('UPDATE sellers SET last_seen=? WHERE id=?').bind(now,s.id).run();
  const st=await live(db,s.shop_id),stock={};for(const k in st)if(st[k].known)stock[k]=st[k].q;
  return{ok,refused,seller:pub(s),catalog:await catalog(db),stock}}
const pub=s=>({id:s.id,name:s.name,shop:s.shop,voice:!!s.voice});

async function ownerOk(req,db){const m=/(?:^|;\s*)mr=([a-f0-9]{64})/.exec(req.headers.get('cookie')||'');if(!m)return false;return!!await db.prepare('SELECT 1 x FROM sessions WHERE hash=? AND exp>?').bind(await sha(m[1]),Date.now()).first()}
async function open(db){const t=rand(32);await db.batch([db.prepare('DELETE FROM sessions WHERE exp<?').bind(Date.now()),db.prepare('INSERT INTO sessions VALUES(?,?)').bind(await sha(t),Date.now()+30*DAY)]);return json({ok:1},200,{'set-cookie':`mr=${t}; Path=/stock/api/patron; HttpOnly; Secure; SameSite=Strict; Max-Age=2592000`})}
const goodPw=p=>typeof p==='string'&&p.length>=8&&p.length<=128;

async function patron(req,db,act,b,url,ip){
  const o=await db.prepare('SELECT * FROM owner WHERE id=1').first(),G=[['o:'+ip,8]];
  if(act==='etat')return json({pret:!!o?.hash,ouvert:await ownerOk(req,db)});
  if(act==='activer'){
    if(o?.hash)throw new Err(409,'Le panneau est déjà activé.');await guard(db,G);
    if(!o||!same(await sha(txt(b.cle,40).toUpperCase()),o.setup)){await fail(db,G);throw new Err(403,'Clé d’activation incorrecte.')}
    if(!goodPw(b.mdp))throw new Err(400,'Le mot de passe doit avoir au moins 8 caractères.');
    const salt=rand(16),r=await db.prepare('UPDATE owner SET salt=?,hash=?,setup=NULL WHERE id=1 AND hash IS NULL').bind(salt,await pbk(b.mdp,salt)).run();
    if(!r.meta.changes)throw new Err(409,'Le panneau est déjà activé.');return open(db)}
  if(act==='connexion'){
    await guard(db,G);if(!o?.hash||!same(await pbk(String(b.mdp||'').slice(0,128),o.salt),o.hash)){await fail(db,G);throw new Err(403,'Mot de passe incorrect.')}
    return open(db)}
  if(!await ownerOk(req,db))throw new Err(401,'Connectez-vous.');
  const run=(s,...a)=>db.prepare(s).bind(...a).run();
  if(act==='deconnexion'){await run('DELETE FROM sessions WHERE hash=?',await sha(/mr=([a-f0-9]{64})/.exec(req.headers.get('cookie'))[1]));return json({ok:1},200,{'set-cookie':'mr=; Path=/stock/api/patron; HttpOnly; Secure; SameSite=Strict; Max-Age=0'})}
  if(act==='motdepasse'){
    await guard(db,G);if(!same(await pbk(String(b.ancien||'').slice(0,128),o.salt),o.hash)){await fail(db,G);throw new Err(403,'Ancien mot de passe incorrect.')}
    if(!goodPw(b.mdp))throw new Err(400,'Le mot de passe doit avoir au moins 8 caractères.');
    const salt=rand(16);await db.batch([db.prepare('UPDATE owner SET salt=?,hash=? WHERE id=1').bind(salt,await pbk(b.mdp,salt)),db.prepare('DELETE FROM sessions')]);return open(db)}
  const shops=(await db.prepare('SELECT id,name FROM shops ORDER BY pos').all()).results,month=monthOf(Date.now());
  const shopOk=id=>{if(!shops.some(s=>s.id===id))throw new Err(400,'Boutique inconnue.');return id};
  if(act==='donnees'){
    const stock={};for(const s of shops)stock[s.id]=await report(db,s.id,...periode('mois',month+'-01'));
    const d0=Math.floor(Date.now()/DAY)*DAY;
    const [sel,jours]=await db.batch([db.prepare('SELECT id,name,shop_id,voice,active,last_seen FROM sellers ORDER BY active DESC,name'),
      db.prepare(`SELECT shop_id,ts/${DAY} j,SUM(qty*price) ca,SUM(qty) q FROM events WHERE type='sale' AND void=0 AND ts>=? GROUP BY shop_id,j`).bind(d0-13*DAY)]);
    return json({shops,sellers:sel.results,products:await catalog(db,true),stock,jours:jours.results,wa:await setting(db,'wa'),aujourdhui:d0/DAY,mois:month})}
  if(act==='inventaire'){const s=shopOk(url.searchParams.get('shop')),[from,to]=periode(url.searchParams.get('per'),url.searchParams.get('jour'));return json({from,to,rows:await report(db,s,from,to)})}
  if(act==='journal'){const j=Date.parse((url.searchParams.get('jour')||'')+'T00:00:00Z');if(!Number.isFinite(j))throw new Err(400,'Jour incorrect.');
    return json({events:(await db.prepare('SELECT id,ts,type,shop_id,seller_id,sku_id,qty,price,reason,void FROM events WHERE ts>=? AND ts<? ORDER BY ts DESC,n DESC LIMIT 1000').bind(j,j+DAY).all()).results})}
  if(req.method!=='POST')throw new Err(404,'Introuvable');
  if(act==='annuler'){const e=okId(b.id)&&await db.prepare('SELECT ts,shop_id FROM events WHERE id=?').bind(b.id).first();if(!e)throw new Err(404,'Introuvable');
    await db.batch([db.prepare('UPDATE events SET void=?,void_by=? WHERE id=?').bind(b.retablir?0:1,'patron',b.id),...touch(db,e.shop_id,e.ts)]);return json({ok:1})}
  if(act==='stock'){ // le patron met à jour plusieurs articles d'une boutique en une fois
    const shop=shopOk(b.shop),L=Array.isArray(b.items)?b.items:[],ty=b.type;if(!['in','count','loss'].includes(ty)||!okId(b.lot)||!L.length||L.length>300)throw new Err(400,'Rien à enregistrer.');
    const pr=new Map((await db.prepare('SELECT id,price FROM skus').all()).results.map(x=>[x.id,x.price]));
    if(L.some(x=>!pr.has(x?.sku)||int(x.qty,ty==='count'?0:1,99999)===null))throw new Err(400,'Vérifiez les quantités.');
    const t=Date.now();await db.batch([...L.map((x,i)=>db.prepare("INSERT OR IGNORE INTO events(id,ts,got,type,shop_id,seller_id,sku_id,qty,price,reason) VALUES(?,?,?,?,?,'patron',?,?,?,?)").bind(b.lot+'-'+i,t,t,ty,shop,x.sku,x.qty,pr.get(x.sku),ty==='loss'?'perdu':'')),...touch(db,shop,t)]);return json({ok:L.length})}
  if(act==='whatsapp'){let n=String(b.wa||'').replace(/\D/g,'').replace(/^00/,'');if(n.length===8)n='228'+n;if(n&&(n.length<10||n.length>15))throw new Err(400,'Numéro incorrect.');await run('INSERT OR REPLACE INTO settings VALUES(?,?)','wa',n);return json({wa:n})}
  if(act==='boutique'){const n=txt(b.name,40);if(!n)throw new Err(400,'Donnez un nom.');
    if(b.id){await run('UPDATE shops SET name=? WHERE id=?',n,shopOk(b.id));return json({id:b.id})}
    if(shops.length>=20)throw new Err(400,'20 boutiques au maximum.');if(shops.some(s=>s.name.toLowerCase()===n.toLowerCase()))throw new Err(400,'Cette boutique existe déjà.');
    const id=rand(6);await run('INSERT INTO shops VALUES(?,?,?)',id,n,shops.length+1);return json({id})}
  if(act==='vendeuse'){const n=txt(b.name,40);if(!n)throw new Err(400,'Donnez un prénom.');shopOk(b.shop_id);const id=okId(b.id)?b.id:rand(8),on=b.active===false?0:1;
    await run('INSERT INTO sellers(id,name,shop_id,voice,active) VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,shop_id=excluded.shop_id,voice=excluded.voice,active=excluded.active',id,n,b.shop_id,b.voice?1:0,on);
    if(!on)await db.batch([db.prepare('DELETE FROM tokens WHERE seller_id=?').bind(id),db.prepare('UPDATE sellers SET code=NULL WHERE id=?').bind(id)]);return json({id})}
  if(act==='couper'){if(!okId(b.id))throw new Err(400,'?');await db.batch([db.prepare('DELETE FROM tokens WHERE seller_id=?').bind(b.id),db.prepare('UPDATE sellers SET code=NULL WHERE id=?').bind(b.id)]);return json({ok:1})}
  if(act==='code'){let c;do{c=String(crypto.getRandomValues(new Uint32Array(1))[0]%1e6).padStart(6,'0')}while(await db.prepare('SELECT 1 x FROM sellers WHERE code=? AND code_exp>?').bind(c,Date.now()).first());
    const r=await run('UPDATE sellers SET code=?,code_exp=? WHERE id=? AND active=1',c,Date.now()+DAY,okId(b.id)?b.id:'');if(!r.meta.changes)throw new Err(404,'Vendeuse introuvable.');return json({code:c})}
  if(act==='photo'){const f=await saveMedia(db,b.photoData,'image/');if(!f||!okId(b.id))throw new Err(400,'Photo non acceptée.');await run('UPDATE products SET photo=? WHERE id=?',f,b.id);return json({photo:f})}
  if(act==='produit'){
    const n=txt(b.name,60);if(!n)throw new Err(400,'Donnez un nom au produit.');
    const sk=(Array.isArray(b.skus)?b.skus:[]).slice(0,12);if(!sk.some(k=>k.active!==0)||sk.some(k=>int(k.price,0,1e7)===null||int(k.low,0,99999)===null))throw new Err(400,'Vérifiez les prix.');
    const id=okId(b.id)?b.id:rand(8),photo=b.photoData?await saveMedia(db,b.photoData,'image/'):'';if(b.photoData&&!photo)throw new Err(400,'Photo non acceptée.');
    const own=new Set((await db.prepare('SELECT id FROM skus WHERE product_id=?').bind(id).all()).results.map(x=>x.id));
    await db.batch([db.prepare(`INSERT INTO products(id,name,cat,photo,active,pos) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET name=excluded.name,cat=excluded.cat,active=excluded.active,is_new=0,photo=CASE WHEN excluded.photo='' THEN products.photo ELSE excluded.photo END`).bind(id,n,txt(b.cat,40),photo,b.active===0?0:1,Math.floor(Date.now()/1000)),
      ...sk.map((k,i)=>own.has(k.id)?db.prepare('UPDATE skus SET label=?,price=?,low=?,active=?,pos=? WHERE id=?').bind(txt(k.label,20),k.price,k.low,k.active===0?0:1,i+1,k.id)
        :db.prepare('INSERT INTO skus(id,product_id,label,price,low,pos) VALUES(?,?,?,?,?,?)').bind(rand(8),id,txt(k.label,20),k.price,k.low,i+1))]);return json({id})}
  throw new Err(404,'Introuvable')}

export async function onRequest({request:req,env}){
  const db=env.DB,url=new URL(req.url),p=url.pathname.replace(/^\/stock\/api\/?/,'').split('/'),ip=(await sha('ip:'+(req.headers.get('cf-connecting-ip')||'0'))).slice(0,24);
  try{
    if(p[0]==='media'&&req.method==='GET'){const m=/^[a-f0-9]{32}$/.test(p[1]||'')&&await db.prepare('SELECT type,data FROM media WHERE id=?').bind(p[1]).first();if(!m)throw new Err(404,'Introuvable');
      return new Response(Uint8Array.from(atob(m.data),c=>c.charCodeAt(0)),{headers:{'content-type':m.type,'cache-control':'public,max-age=31536000,immutable','x-content-type-options':'nosniff'}})}
    let b={};if(req.method==='POST'){
      if(!(req.headers.get('content-type')||'').startsWith('application/json'))throw new Err(415,'Format');
      if(+(req.headers.get('content-length')||0)>6e6)throw new Err(413,'Trop lourd');b=await req.json().catch(()=>null);if(!b||typeof b!=='object')throw new Err(400,'Format')}
    else if(req.method!=='GET')throw new Err(405,'Format');
    if(p[0]==='patron'){if(['activer','connexion','deconnexion','motdepasse'].includes(p[1])&&req.method!=='POST')throw new Err(405,'Format');return await patron(req,db,p[1],b,url,ip)}
    if(req.method==='POST'&&p[0]==='entrer'){
      const G=[['c:'+ip,10],['c:*',150]];await guard(db,G);
      const s=/^\d{6}$/.test(b.code||'')&&await db.prepare('SELECT s.id,s.name,s.voice,h.name shop FROM sellers s JOIN shops h ON h.id=s.shop_id WHERE s.code=? AND s.code_exp>? AND s.active=1').bind(b.code,Date.now()).first();
      if(!s){await fail(db,G);throw new Err(403,'Ce code ne marche pas.')}
      const t=rand(32);await db.prepare('INSERT INTO tokens VALUES(?,?,?)').bind(await sha(t),s.id,Date.now()).run();return json({token:t,seller:pub(s)})}
    if(req.method==='POST'&&p[0]==='sync')return json(await sync(db,await sellerOf(req,db),b));
    if(req.method==='POST'&&p[0]==='rapport')return json(await rapport(db,await sellerOf(req,db),b));
    throw new Err(404,'Introuvable')
  }catch(e){if(e instanceof Err)return json({erreur:e.message},e.s);console.error(e);return json({erreur:'Problème du serveur. Réessayez.'},500)}}

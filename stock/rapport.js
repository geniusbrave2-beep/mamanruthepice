// Rapport en PDF (A4), fabriqué dans le téléphone sans rien installer.
const W=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const WIN={'’':0x92,'‘':0x91,'–':0x96,'—':0x97,'−':0x2d,'œ':0x9c,'Œ':0x8c,'…':0x85,'€':0x80,'\u202f':0xa0};
const code=c=>WIN[c]??(c.charCodeAt(0)<256?c.charCodeAt(0):63);
const wd=(t,s,b)=>{let w=0;for(const c of t){const k=code(c),x=k===0xa0?' ':c.normalize('NFD')[0];w+=(W[x.charCodeAt(0)-32]||556)}return w*s/1000*(b?1.06:1)};
const n0=n=>String(Math.round(n)).replace(/^-/,'−').replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');
const dj=t=>new Date(t).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const dc=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
export const TITRE={jour:'Rapport du jour',semaine:'Rapport de la semaine',mois:'Rapport du mois'};
export const periodeTxt=(per,a,b)=>per==='jour'?dj(a):per==='mois'?new Date(a).toLocaleDateString('fr-FR',{month:'long',year:'numeric',timeZone:'UTC'}):`du ${dc(a)} au ${dc(b-1)}`;
// d = {per,from,to,shop,par,lignes:[{nom,format,prix,start,in,sold,lost,gap,ca,end,known,counted}],jamais}
export function totaux(d){const s=f=>d.lignes.reduce((a,l)=>a+f(l),0);return{ca:s(l=>l.ca),sold:s(l=>l.sold),lost:s(l=>l.lost),pertes:s(l=>l.lost*l.prix),val:s(l=>l.known?Math.max(0,l.end)*l.prix:0),ecart:s(l=>l.gap*l.prix),gap:s(l=>l.gap),start:s(l=>l.known?l.start:0),in:s(l=>l.in),exp:s(l=>l.known?l.start+l.in-l.sold-l.lost:0)}}
export function pdf(d){
  const PW=595,PH=842,L=30,R=565,pages=[];let o='',y=0;const T=totaux(d);
  const rgb=c=>[1,3,5].map(i=>(parseInt(c.slice(i,i+2),16)/255).toFixed(3)).join(' ');
  const box=(x,yy,w,h,c)=>{o+=`${rgb(c)} rg ${x} ${(PH-yy-h).toFixed(1)} ${w} ${h} re f\n`};
  const txt=(t,x,yy,s,{b=0,c='#1C1917',r=0,m=0}={})=>{t=String(t);if(m&&wd(t,s,b)>m){while(t&&wd(t+'…',s,b)>m)t=t.slice(0,-1);t+='…'}if(r)x-=wd(t,s,b);o+=`BT /F${b?2:1} ${s} Tf ${rgb(c)} rg ${x.toFixed(1)} ${(PH-yy).toFixed(1)} Td (${[...t].map(c=>{const k=code(c);return k===40||k===41||k===92?'\\'+String.fromCharCode(k):k>126||k<32?'\\'+k.toString(8).padStart(3,'0'):String.fromCharCode(k)}).join('')}) Tj ET\n`};
  const C=[['Produit',L+6],['Prix',206],['Début',246],['Arrivages',294],['Vendu',332],['Pertes',370],['Reste prévu',426],['Écart',460],['Vendu en F',512],['Reste en F',R-5]];
  const head=()=>{box(L,y,R-L,20,'#1F3A2D');C.forEach(([t,x],i)=>txt(t,x,y+13.5,8,{b:1,c:'#FFFFFF',r:i>0}));y+=20};
  const next=()=>{pages.push(o);o='';y=34};
  box(0,0,PW,92,'#1F3A2D');txt('ÉPICERIE MAMAN RUTH',L,28,10,{b:1,c:'#F2D08A'});txt(`${TITRE[d.per]} · ${d.shop}`,L,53,20,{b:1,c:'#FFFFFF',m:R-L});
  const h=new Date(d.now||Date.now()).toISOString();txt(`${periodeTxt(d.per,d.from,d.to)}  ·  ${d.par?`envoyé par ${d.par}, `:''}le ${h.slice(8,10)}/${h.slice(5,7)} à ${h.slice(11,13)}h${h.slice(14,16)}`,L,74,10.5,{c:'#FFFFFF',m:R-L});
  const K=[['Argent des ventes',n0(T.ca)+' F',`${n0(T.sold)} article${T.sold>1?'s':''} vendu${T.sold>1?'s':''}`],['Stock qui reste',n0(T.val)+' F','au prix de vente'],['Pertes',n0(T.pertes)+' F',`${n0(T.lost)} article${T.lost>1?'s':''}`],['Écart au comptage',(T.ecart>0?'+':'')+n0(T.ecart)+' F',T.ecart<0?'il manque du stock':T.ecart>0?'plus que prévu':'rien à signaler']];
  K.forEach((k,i)=>{const x=L+i*135.6;box(x,106,128,58,'#F1EBE0');txt(k[0],x+9,122,9,{c:'#5F5A54'});txt(k[1],x+9,141,15,{b:1,c:i===3&&T.ecart<0?'#B42318':'#1C1917',m:112});txt(k[2],x+9,155,8.5,{c:'#5F5A54'})});
  y=180;head();
  const nomC=l=>{const f=l.format?' '+l.format:'',m=142-wd(f,8.7,1);let n=l.nom;if(wd(n,8.7,1)>m){while(n&&wd(n+'…',8.7,1)>m)n=n.slice(0,-1);n+='…'}return n+f};
  const cell=(l,i)=>{const e=l.start+l.in-l.sold-l.lost;return[nomC(l),n0(l.prix),l.known?n0(l.start):'?',n0(l.in),n0(l.sold),n0(l.lost),l.known?n0(e):'?',l.counted?(l.gap>0?'+':'')+n0(l.gap):'–',n0(l.ca),l.known?n0(Math.max(0,l.end)*l.prix):'?'][i]};
  d.lignes.forEach((l,n)=>{if(y>PH-62){next();head()}if(n%2)box(L,y,R-L,17,'#F8F4EC');C.forEach(([,x],i)=>txt(cell(l,i),x,y+11.8,8.7,{b:i===0||i===4||i===6,r:i>0,c:i===7&&l.gap<0?'#B42318':'#1C1917'}));y+=17});
  if(!d.lignes.length){txt('Aucun mouvement pour cette période.',L+6,y+16,10);y+=24}
  if(y>PH-90)next();box(L,y,R-L,20,'#E8DFCF');['Total','',n0(T.start),n0(T.in),n0(T.sold),n0(T.lost),n0(T.exp),(T.gap>0?'+':'')+n0(T.gap),n0(T.ca),n0(T.val)].forEach((t,i)=>t&&txt(t,C[i][1],y+13.5,8.7,{b:1,r:i>0}));y+=36;
  txt('Reste prévu = début + arrivages − ventes − pertes.  Écart = quantité comptée − reste prévu (« – » : pas compté).',L,y,8.5,{c:'#5F5A54'});y+=13;
  if(d.jamais)txt(d.multi?`${d.jamais} article${d.jamais>1?'s':''} pas encore compté${d.jamais>1?'s':''} dans toutes les boutiques : le stock total est incomplet.`:`${d.jamais} article${d.jamais>1?'s':''} jamais compté${d.jamais>1?'s':''} : stock inconnu (« ? »), non inclus dans la valeur du stock.`,L,y,8.5,{c:'#8F5406'});
  pages.push(o);
  pages.forEach((p,i)=>{o=p;txt(`Page ${i+1} / ${pages.length}`,R,PH-20,8,{c:'#5F5A54',r:1});pages[i]=o});
  const ob=['<</Type/Catalog/Pages 2 0 R>>',`<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_,i)=>`${5+i*2} 0 R`).join(' ')}]>>`,...['Helvetica','Helvetica-Bold'].map(f=>`<</Type/Font/Subtype/Type1/BaseFont/${f}/Encoding/WinAnsiEncoding>>`)];
  pages.forEach((p,i)=>ob.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${PW} ${PH}]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${6+i*2} 0 R>>`,`<</Length ${p.length}>>\nstream\n${p}endstream`));
  let s='%PDF-1.4\n';const at=ob.map((b,i)=>{const a=s.length;s+=`${i+1} 0 obj\n${b}\nendobj\n`;return a}),x=s.length;
  s+=`xref\n0 ${ob.length+1}\n0000000000 65535 f \n${at.map(a=>String(a).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size ${ob.length+1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`;
  const slug=t=>t.normalize('NFD').replace(/[^\w]+/g,'-').replace(/^-|-$/g,'');
  return new File([s],`${slug(TITRE[d.per])}-${slug(d.shop)}-${new Date(d.from).toISOString().slice(0,d.per==='mois'?7:10)}.pdf`,{type:'application/pdf'})}
export const resume=d=>{const t=totaux(d);return`${TITRE[d.per]} · ${d.shop}\n${periodeTxt(d.per,d.from,d.to)}\nVentes : ${n0(t.ca)} F (${n0(t.sold)} articles)\nStock qui reste : ${n0(t.val)} F`};
// Ouvre le partage du téléphone (WhatsApp). Sur ordinateur : télécharge le PDF puis ouvre WhatsApp.
export async function envoyer(d,f,wa){
  if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f],title:TITRE[d.per]});return'partage'}catch(e){if(e.name==='AbortError')return'annule'}}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);
  open(`https://wa.me/${wa||''}?text=${encodeURIComponent(resume(d))}`,'_blank','noopener');return'telecharge'}

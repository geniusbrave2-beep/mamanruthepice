export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const ic=n=>`<svg class="i" aria-hidden="true"><use href="/stock/icons.svg#${n}"/></svg>`;
export const fr=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');
export const F=n=>fr(n)+'\u00a0F';
export const pic=(p,c='')=>p?.photo?`<img class="${c}" src="${esc(p.photo)}" alt="" loading="lazy">`:`<span class="ph ${c}" aria-hidden="true">${esc((p?.name||'?')[0].toUpperCase())}</span>`;
export const today=()=>new Date().toISOString().slice(0,10); // Lomé = UTC
export const hour=t=>new Date(t).toISOString().slice(11,16).replace(':','h');
export async function shrink(file){ // photo du téléphone -> petite image 4/3
  const u=URL.createObjectURL(file);try{const im=new Image();im.src=u;await im.decode();const W=520,H=390,c=document.createElement('canvas');c.width=W;c.height=H;
    const k=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;c.getContext('2d').drawImage(im,(W-w)/2,(H-h)/2,w,h);return c.toDataURL('image/jpeg',.72)}finally{URL.revokeObjectURL(u)}}

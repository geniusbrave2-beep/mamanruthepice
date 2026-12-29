// Produits repris du site mamanruthepice : node tools/seed.mjs <index.html> > seed.sql
import fs from 'fs';
const h=fs.readFileSync(process.argv[2],'utf8'),q=s=>"'"+String(s).replace(/'/g,"''")+"'";
const out=["INSERT OR IGNORE INTO shops VALUES('adidogome','Adidogomé',1),('tokoin','Tokoin Habitat',2);"];let p=0;
for(const l of h.split('\n')){const m=l.match(/^\s*\{id:"(\w+)",\s*name:"([^"]+)",\s*cat:"([^"]+)"(?:.*?image:"([^"]+)")?.*?sizes:(\[\[.*\]\])\}/);if(!m)continue;p++;
 out.push(`INSERT OR IGNORE INTO products(id,name,cat,photo,pos) VALUES(${q(m[1])},${q(m[2])},${q(m[3])},${q(m[4]?'/'+m[4]:'')},${p});`);
 JSON.parse(m[5]).forEach(([a,b],i)=>out.push(`INSERT OR IGNORE INTO skus(id,product_id,label,price,pos) VALUES(${q(m[1]+'-'+(i+1))},${q(m[1])},${q(a)},${b},${i+1});`))}
console.log(out.join('\n'));

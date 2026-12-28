/* Khu phố thật quanh một khách: đường, nhà, sông, cây xanh (OpenStreetMap, máy chủ ô bản đồ OpenFreeMap).
   Tải ngay trên máy người xem khi mở khách đó, KHÔNG dựng sẵn vào kho (kho công khai, dựng sẵn sẽ lộ vị trí khách). Lỗi mạng ⇒ nền trống, app vẫn chạy. */
import {VectorTile} from '@mapbox/vector-tile';import {PbfReader as Pbf} from 'pbf';
const Z=14,RAD=470,U=.5;
const dp=(p,t)=>{if(p.length<3)return p;const k=new Uint8Array(p.length);k[0]=k[p.length-1]=1;const st=[[0,p.length-1]];while(st.length){const[a,b]=st.pop();let m=0,mi=0;const[x1,y1]=p[a],[x2,y2]=p[b],dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy);for(let i=a+1;i<b;i++){const d=L?Math.abs(dy*(p[i][0]-x1)-dx*(p[i][1]-y1))/L:Math.hypot(p[i][0]-x1,p[i][1]-y1);if(d>m){m=d;mi=i}}if(m>t){k[mi]=1;st.push([a,mi],[mi,b])}}return p.filter((_,i)=>k[i])};
const ring=(r,t)=>{if(r.length<5)return r;const h=r.length>>1;return[...dp(r.slice(0,h+1),t),...dp(r.slice(h),t).slice(1)]};
const area=r=>{let s=0;for(let i=0,j=r.length-1;i<r.length;j=i++)s+=(r[j][0]*r[i][1]-r[i][0]*r[j][1]);return s/2};
const enc=p=>{const o=[];let a=0,b=0;for(const[x,y]of p){const i=Math.round(x/U),j=Math.round(y/U);if(o.length&&i===a&&j===b)continue;o.push(i-a,j-b);a=i;b=j}return o};
const tx=l=>(l+180)/360*2**Z,ty=l=>(1-Math.log(Math.tan(l*Math.PI/180)+1/Math.cos(l*Math.PI/180))/Math.PI)/2*2**Z,lonOf=x=>x/2**Z*360-180,latOf=y=>Math.atan(Math.sinh(Math.PI*(1-2*y/2**Z)))*180/Math.PI;
let TU=null;const cache={},get=(u,ms=12000)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);return fetch(u,{signal:c.signal,credentials:'omit',referrerPolicy:'no-referrer'}).finally(()=>clearTimeout(t))};
const tpl=()=>TU??=get('https://tiles.openfreemap.org/planet').then(r=>r.json()).then(j=>j.tiles[0]).catch(e=>{TU=null;throw e});
const tile=(x,y)=>cache[x+','+y]??=tpl().then(u=>get(u.replace('{z}',Z).replace('{x}',x).replace('{y}',y))).then(r=>r.arrayBuffer()).then(b=>b.byteLength?new VectorTile(new Pbf(new Uint8Array(b))):{layers:{}}).catch(e=>{delete cache[x+','+y];throw e});
const feats=(v,ln,x,y)=>{const l=v.layers[ln],o=[];if(l)for(let i=0;i<l.length;i++){const f=l.feature(i),e=f.extent;o.push({t:f.type,p:f.properties,g:f.loadGeometry().map(r=>r.map(q=>[lonOf(x+q.x/e),latOf(y+q.y/e)]))})}return o};
const W={motorway:22,trunk:18,primary:16,secondary:13,tertiary:10,minor:6};
export async function streets(lon,lat){const mx=Math.cos(lat*Math.PI/180)*111320,mz=110570,L=new Map();
 for(const dx of[-1,1])for(const dy of[-1,1]){const x=Math.floor(tx(lon+dx*RAD/mx)),y=Math.floor(ty(lat+dy*RAD/mz));L.set(x+','+y,[x,y])}
 const o={b:[],r:[],w:[],g:[]},m=c=>[(c[0]-lon)*mx,-(c[1]-lat)*mz],inn=r=>r.some(p=>Math.hypot(p[0],p[1])<RAD),seen=new Set(),T=await Promise.all([...L.values()].map(async q=>[q,await tile(...q)]));
 for(const[[x,y],v]of T){
  for(const f of feats(v,'building',x,y))for(const r of f.g){const q=ring(r.map(m),1.2);if(Math.abs(area(q))<45||q.length<4||!inn(q))continue;const k=Math.round(q.reduce((s,p)=>s+p[0],0)/q.length/4)+'|'+Math.round(q.reduce((s,p)=>s+p[1],0)/q.length/4);if(seen.has(k))continue;seen.add(k);o.b.push([Math.min(120,f.p.render_height||6),...enc(q.slice(0,-1))])}
  for(const f of feats(v,'transportation',x,y)){const w=W[String(f.p.class).replace('_construction','')];if(f.t!==2||!w)continue;for(const r of f.g){const q=dp(r.map(m),2);if(q.length>1&&inn(q))o.r.push([w,...enc(q)])}}
  for(const f of feats(v,'water',x,y))if(f.t===3)for(const r of f.g){const q=ring(r.map(m),3);if(q.length>3&&Math.abs(area(q))>400&&q.some(p=>Math.hypot(p[0],p[1])<1500))o.w.push(enc(q))}
  for(const ln of['park','landcover'])for(const f of feats(v,ln,x,y))if(f.t===3&&(ln==='park'||/grass|wood/.test(f.p.class)))for(const r of f.g){const q=ring(r.map(m),3);if(q.length>3&&Math.abs(area(q))>600&&inn(q))o.g.push(enc(q))}}
 return o}

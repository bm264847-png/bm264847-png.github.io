// The board numbers, what is in each burger, and the shop.
import { BURGERS, SIZES } from './data.js?v=8'; import { $,$$,RM,seen,jump,top,onMeasure,ACTIVE,TRAY } from './core.js?v=8'; import { w,size,onLang,FACTS,PARTS } from './words.js?v=8'; import { thumbs } from './shelf.js?v=8';
export function initFacts(){ const P={burger:'M8 20c0-8 7-12 16-12s16 4 16 12zM6 26c4 3 6-2 9 0s5 3 9 0 5-2 9 0 5 3 9 0M8 32h32c0 5-3 8-8 8H16c-5 0-8-3-8-8z',stack:'M9 14h30v6H9zM7 24h34v6H7zM9 34h30v6H9zM24 4v6M20 7l4-4 4 4',drop:'M24 6c8 10 12 16 12 22a12 12 0 0 1-24 0c0-6 4-12 12-22zM18 29c0 4 3 6 6 6',fries:'M11 20l4 24h18l4-24M11 20c4 3 22 3 26 0M16 20V8h4v13M22 21V5h4v16M28 21V9h4v11',coin:'M24 6a18 18 0 1 0 0 36 18 18 0 0 0 0-36zM20 14v20c8 0 12-4 12-9M16 22l12-5M16 28l12-5',flame:'M24 44c-8 0-13-6-13-13 0-8 7-12 8-20 4 3 6 7 6 11 2-2 3-5 3-8 6 5 9 11 9 17 0 7-5 13-13 13z'};
  onLang(()=>{ $('.gf-grid').innerHTML=FACTS().map(f=>`<div class="gf-it in"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="${P[f[0]]}"/></svg><span class="gf-n">${f[1]}${f[2]}</span><span class="gf-t">${f[3]}</span><p>${f[4]}</p></div>`).join(''); }); }
export function seg3(box,on){ box.innerHTML=SIZES.map((s,k)=>`<button type="button" data-k="${k}"></button>`).join(''); const bs=[...box.children]; bs.forEach((b,k)=>b.onclick=()=>on(k)); onLang(()=>bs.forEach((b,k)=>b.innerHTML=`${size(k)}<small>${80*(k+1)} g</small>`)); return k=>bs.forEach((b,i)=>b.setAttribute('aria-pressed',i===k)); }
/* the burger shown in its layers, standing still: each layer sits where lay.json puts it, in a picture 800 by 1190 */
export function initInside(lay){ const pic=$('.gi-pic'), list=$('.gi-list'); let cur=-1; const mark=thumbs($('#insideth'),i=>show(i));
  const words=()=>{ list.innerHTML=PARTS(BURGERS[cur].id).map(l=>`<li><b class="lbl">${l[0]}<span>${l[1]}</span></b><p>${l[2]}</p></li>`).join(''); };
  let near=false; const draw=()=>{ if(!near) return; const id=BURGERS[cur].id; pic.innerHTML=lay[id].map((r,n)=>`<img src="assets/lay/${id}_${n}.webp" alt="" decoding="async" style="left:${r[0]/8}%;top:${(r[1]-54)/11.9}%;width:${r[2]/8}%;z-index:${8-n}">`).join(''); };
  setTimeout(()=>{ const io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ io.disconnect(); near=true; draw(); } },{rootMargin:'1600px 0px'}); io.observe(pic); },400);
  function show(i){ if(i===cur) return; const first=cur<0; cur=i; draw(); mark(i); words(); if(!first&&!RM) pic.animate([{opacity:.3},{opacity:1}],{duration:200}); }
  show(ACTIVE.i); ACTIVE.subs.push(show); onLang(words);
  return { show, go(i){ show(i); jump($('#inside')); } }; }
/* The shop. Quick version: four still pictures stay put while the page scrolls, and the scroll walks the visitor from the street into the room.
   Only position, size and opacity change. Plain version: just the room. */
const RINGS=[1,2,5,6,7,10];
/* where each picture sits in the one before it, as scale and shift in widths and heights of the picture (measured on the pictures) */
const M1=[1.73,-.475,-.461], M2=[2.22,-.828,-.769];
const mul=(a,b)=>[a[0]*b[0],a[0]*b[1]+a[1],a[0]*b[2]+a[2]], inv=a=>[1/a[0],-a[1]/a[0],-a[2]/a[0]];
const at=(s,x,y)=>[s,x*(1-s),y*(1-s)]; // zoom by s around a point that stays still
function camera(){ const P=[[.05,[1,0,0]],[.3,M1],[.52,mul(M2,M1)],[.68,mul(at(1.9,.62,.47),mul(M2,M1))]];
  return t=>{ if(t<=P[0][0]) return P[0][1]; for(let i=1;i<P.length;i++) if(t<=P[i][0]||i===P.length-1){ const [a,A]=P[i-1],[b,B]=P[i],u=Math.min(1,(t-a)/(b-a)),s=A[0]*Math.pow(B[0]/A[0],u),k=Math.abs(B[0]-A[0])<1e-6?u:(s-A[0])/(B[0]-A[0]); return [s,A[1]+(B[1]-A[1])*k,A[2]+(B[2]-A[2])*k]; } }; }
export function initShop(seats){ const card=$('.gd-card'), track=$('.gw-track'), box=$('.gw-box'), room=$('.gw-room'), view=$('.gd-view'), seat=$('.gd-seat'), quick=document.documentElement.dataset.motion==='quick'&&!RM; let sat=0, ready=false, warm=false;
  room.insertAdjacentHTML('beforeend',seats.filter(s=>RINGS.includes(s.n)).map(s=>`<button type="button" class="dot" data-n="${s.n}" style="left:clamp(50% - 50cqw + 26px,${((s.m[0]*2720-81)/21.76).toFixed(2)}%,50% + 50cqw - 26px);top:${((769+s.m[1]*1080)/27.52).toFixed(2)}%"></button>`).join(''));
  const set=on=>{ if(on===ready) return; ready=on; card.classList.toggle('ready',on); if(on&&!warm){ warm=true; setTimeout(()=>[...new Set(RINGS.map(n=>seats.find(s=>s.n===n).t))].forEach(t=>{ new Image().src=`assets/pov_${t}_dp.webp`; }),300); } if(!on&&sat) stand(); };
  const dots=()=>$$('.dot',room).forEach(d=>{ d.classList.toggle('mine',+d.dataset.n===TRAY.chair); d.setAttribute('aria-label',`${w('chair')} ${d.dataset.n}`); });
  room.addEventListener('click',e=>{ if(!ready||sat) return; const r=room.getBoundingClientRect(); let b=0,m=64; if(!e.detail){ const d=e.target.closest('.dot'); if(d) b=+d.dataset.n; } else $$('.dot',room).forEach(d=>{ const o=d.getBoundingClientRect(),q=Math.hypot(o.left+o.width/2-e.clientX,o.top+o.height/2-e.clientY); if(q<m){ m=q; b=+d.dataset.n; } }); if(b) sit(b); });
  function sit(n){ sat=n; card.classList.add('wait'); const s=seats.find(x=>x.n===n), im=$('img',view); im.src=`assets/pov_${s.t}_dp.webp`; im.decode().then(()=>{ if(sat!==n) return; view.hidden=seat.hidden=false; card.classList.remove('wait'); card.classList.add('sat'); label(); },()=>{ if(sat===n) stand(); }); }
  function stand(){ sat=0; view.hidden=seat.hidden=true; card.classList.remove('sat','wait'); dots(); }
  function label(){ if(sat){ $('h3',seat).textContent=`${w('chair')} ${sat}`; $('.gd-mine').textContent=w(TRAY.chair===sat?'isMine':'mine'); } }
  $('.gd-mine').onclick=()=>{ TRAY.chair=sat; TRAY.say(); label(); }; $('.gd-stand').onclick=stand;
  onLang(()=>{ label(); dots(); }); TRAY.on(()=>{ dots(); label(); });
  const near=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ near.disconnect(); $$('img[data-src]',box).forEach(i=>{ i.src=i.dataset.src; }); } },{rootMargin:'2200px 0px'}); setTimeout(()=>near.observe(track),400);
  if(!quick){ box.querySelectorAll('.gw-0,.gw-1,.gw-2').forEach(e=>e.remove()); $('.gw-hint').remove(); seen(card,v=>{ if(v) set(true); },{threshold:.2}); return; }
  /* the walk, written once as keyframes and tied to the scroll */
  const cam=camera(), ks=Array.from({length:37},(_,i)=>i/50), T=m=>`translate3d(${(m[1]*100).toFixed(3)}%,${(m[2]*100).toFixed(3)}%,0) scale(${m[0].toFixed(4)})`;
  const layer=(el,base,out)=>{ const b=inv(base); return [el,[...new Set([...ks,...out])].sort((x,y)=>x-y).map(t=>({offset:t,transform:T(mul(cam(t),b)),opacity:t<=out[0]?1:t>=out[1]?0:1-(t-out[0])/(out[1]-out[0])})).concat({offset:1,transform:T(mul(cam(1),b)),opacity:0})]; };
  const all=[layer($('.gw-0'),[1,0,0],[.3,.34]),layer($('.gw-1'),M1,[.52,.545]),layer($('.gw-2'),mul(M2,M1),[.58,.64]),
    [room,[{offset:0,transform:'translate3d(-9%,-9%,0) scale(1.18)'},{offset:.58,transform:'translate3d(-9%,-9%,0) scale(1.18)'},{offset:.74,transform:'translate3d(0,0,0) scale(1)'},{offset:1,transform:'translate3d(0,0,0) scale(1)'}]],
    [$('.gw-hint'),[{offset:0,opacity:1},{offset:.05,opacity:1},{offset:.14,opacity:0},{offset:1,opacity:0}]]];
  /* the browser's own scroll timelines froze the page under hard scrolling in testing, so a few lines of script move the pictures instead */
  let y0=0,span=1,on=false,last=-1; const anims=all.map(([el,k])=>{ const a=el.animate(k,{duration:1000,fill:'both'}); a.pause(); return a; });
  const paint=()=>{ on=false; const p=Math.min(1,Math.max(0,(scrollY-y0)/span)); if(p!==last){ last=p; anims.forEach(a=>a.currentTime=p*1000); } set(p>.72); };
  const tick=()=>{ if(!on){ on=true; requestAnimationFrame(paint); } };
  onMeasure(()=>{ y0=top(track); span=Math.max(1,track.offsetHeight-innerHeight); tick(); }); addEventListener('scroll',tick,{passive:true}); }

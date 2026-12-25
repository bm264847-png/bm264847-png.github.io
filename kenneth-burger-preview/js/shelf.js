// The burger shelf: throw it, swipe it, use the small pictures or the arrows. It only runs while something moves.
import { BURGERS, SIZES } from './data.js?v=9'; import { $,$$,RM,cl,lerp,G,cut,small,ACTIVE,TRAY,onMeasure,seen } from './core.js?v=9'; import { w,name,power,onLang,PARTS } from './words.js?v=9';
export function thumbs(box,on){ box.innerHTML=BURGERS.map((b,i)=>`<button type="button" data-i="${i}" style="--g:${G[b.id][0]}"><img src="${small(i)}" alt="" width="220" height="198" decoding="async"></button>`).join(''); const bs=[...box.children]; bs.forEach((b,i)=>b.onclick=()=>on(i)); onLang(()=>bs.forEach((b,i)=>b.setAttribute('aria-label',name(BURGERS[i])))); return i=>bs.forEach((b,k)=>b.setAttribute('aria-current',k===i)); }
export function initShelf(open){
  const root=$('#burgers'), track=$('.gs-track',root), vp=$('.gs-vp',root), N=BURGERS.length, T=N*2;
  track.innerHTML=Array.from({length:T},(_,k)=>{ const i=k%N,b=BURGERS[i]; return `<article class="gs-card" data-k="${k}" ${k>=N?'aria-hidden="true"':''} style="--g:${G[b.id][0]}"><div class="gs-media"><div class="gs-kcal lbl"><span>${b.kcal[0]} kcal</span><span>80 g</span></div><b class="gs-big">${SIZES[0].tl}<small>TL</small></b><button type="button" class="gs-add" ${k>=N?'tabindex="-1"':''}>+</button></div><div class="gs-b" style="background:url(${small(i)}) 0 0/100% 100%"><img ${k?'data-src':'fetchpriority="high" src'}="${cut(i,0)}" alt="" width="820" height="738" draggable="false" decoding="async"></div><div class="gs-cap lbl"><q></q><span></span></div></article>`; }).join('');
  const cards=$$('.gs-card',track); $$('.gs-b img',track).forEach(m=>{ const ok=()=>{ m.parentNode.style.background='none'; }; m.complete&&m.naturalWidth?ok():m.addEventListener('load',ok); });
  /* the burger in the middle first, then its neighbors, then the rest; small versions stand in until then */
  { const first=$('.gs-b img',track); let done=false; const far=m=>{ const k=+m.closest('.gs-card').dataset.k; return Math.min(k,T-k); };
    const rest=()=>{ if(done) return; done=true; $$('.gs-b img[data-src]',track).sort((a,b)=>far(a)-far(b)).forEach(m=>{ m.src=m.dataset.src; }); };
    if(first.complete&&first.naturalWidth) rest(); else ['load','error'].forEach(e=>first.addEventListener(e,rest));
    vp.addEventListener('pointerdown',rest,{once:true}); $('.gs-ui',root).addEventListener('click',rest,{once:true}); setTimeout(rest,6000); } let step=0,L=0,pos=0,target=0,drag=null,vel=0,active=-1,on=false,t0=0,X=[];
  onLang(()=>cards.forEach((c,k)=>{ const b=BURGERS[k%N]; $('q',c).textContent=name(b); $('.gs-cap span',c).textContent=PARTS(b.id)[0][1]; $('.gs-add',c).setAttribute('aria-label',`${w('add1')}: ${name(b)}`); }));
  const mark=thumbs($('#shelfth'),i=>{ let d=i-(((Math.round(target/step)%N)+N)%N); if(d>N/2)d-=N; if(d<-N/2)d+=N; go(d); });
  const pw=$('.gs-pow',root), pt=$('b',pw), pp=$('p',pw); let pa=null;
  const say=i=>{ const b=BURGERS[i],t=power(b); pt.textContent=t[0]; pp.textContent=t[1]; pw.style.setProperty('--pc',G[b.id][2]); if(RM) return; pa&&pa.cancel(); pa=pw.animate([{opacity:.3},{opacity:1}],{duration:200}); };
  onLang(()=>{ if(active>=0) say(active); });
  const wake=()=>{ if(!on){ on=true; t0=performance.now(); requestAnimationFrame(frame); } };
  const go=d=>{ target=(Math.round(target/step)+d)*step; wake(); };
  let cw=0,vw=0,ow=-1; const arw=$('.gs-arw',root), ui=$('.gs-ui',root); onMeasure(()=>{ const home=innerWidth<=760?vp:ui; if(arw.parentNode!==home) home.append(arw); const c=cards[0].offsetWidth,v=vp.clientWidth; if(c===cw&&v===vw) return; const n=step?Math.round(target/step):0; cw=c; vw=v; step=cw+parseFloat(getComputedStyle(root).getPropertyValue('--gap')||24)*(1); if(!step||isNaN(step)) step=cw+24; L=T*step; target=pos=n*step; place(); });
  function place(){ const c=vw/2-cw/2; cards.forEach((e,k)=>{ let x=((k*step-pos)%L+L)%L; if(x>L/2) x-=L; X[k]=x; const far=Math.abs(x)>vw; if(e._far!==far){ e._far=far; e.style.visibility=far?'hidden':''; } if(!far) e.style.transform=`translate3d(${c+x}px,0,0)`; }); const a=((Math.round(pos/step)%N)+N)%N; const near=X.findIndex(x=>Math.abs(x)<step/2); if(near!==ow){ ow=near; cards.forEach((e,k)=>e.classList.toggle('on',k===near)); } if(a!==active){ active=a; mark(a); say(a); } if(!on) ACTIVE.set(a); }
  function frame(n){ const dt=Math.min(.05,(n-t0)/1000); t0=n; if(!drag) pos+=(target-pos)*(RM?1:1-Math.exp(-14*dt)); place(); 
    if(drag||Math.abs(target-pos)>.2) requestAnimationFrame(frame); else { pos=target; on=false; place(); } }
  $('.gs-prev',root).onclick=()=>go(-1); $('.gs-next',root).onclick=()=>go(1);
  let vis=true; seen(root,v=>vis=v,{threshold:.4}); addEventListener('keydown',e=>{ if(!vis||document.querySelector('dialog[open]')) return; if(e.key==='ArrowRight'){ go(1); e.preventDefault(); } if(e.key==='ArrowLeft'){ go(-1); e.preventDefault(); } });
  let moved=false;
  vp.addEventListener('pointerdown',e=>{ if(e.button) return; moved=false; if(e.target.closest('.gs-add')) return; drag={x:e.clientX,y:e.clientY,p:pos,t:performance.now(),lx:e.clientX,axis:0,id:e.pointerId}; vel=0; });
  addEventListener('pointermove',e=>{ if(!drag||e.pointerId!==drag.id) return; const dx=e.clientX-drag.x,dy=e.clientY-drag.y; if(!drag.axis&&Math.hypot(dx,dy)>6){ drag.axis=Math.abs(dx)>Math.abs(dy)?1:2; if(drag.axis===1){ moved=true; try{ vp.setPointerCapture(drag.id); }catch{} wake(); } } if(drag.axis!==1) return; const n=performance.now(),dt=Math.max(1,n-drag.t); vel=lerp(vel,(e.clientX-drag.lx)/dt,.4); drag.t=n; drag.lx=e.clientX; pos=drag.p-dx*1.1; target=pos; },{passive:true});
  const up=e=>{ if(!drag||e.pointerId!==drag.id) return; if(drag.axis===1){ /* one swipe, one burger */ const from=Math.round(drag.p/step),d=pos-drag.p; let k=Math.round(pos/step); if(k===from&&(Math.abs(d)>step*.12||Math.abs(vel)>.3)) k+=Math.sign(d); target=(Math.abs(d)<step?cl(k,from-1,from+1):k)*step; } drag=null; if(moved) setTimeout(()=>moved=false,60); wake(); };
  addEventListener('pointerup',up); addEventListener('pointercancel',up);
  vp.addEventListener('click',e=>{ if(moved) return; const c=e.target.closest('.gs-card'); if(!c) return; const k=+c.dataset.k,i=k%N; if(e.target.closest('.gs-add')){ if(TRAY.add(i,0)&&!RM) c.querySelector('.gs-b').animate([{translate:'0 0',scale:1},{translate:'0 -26px',scale:1.07},{translate:'0 0',scale:1}],{duration:220,easing:'ease-out'}); return; } if(Math.abs(X[k])<step/2) open(i); else go(Math.round(X[k]/step)); });
  place();
}

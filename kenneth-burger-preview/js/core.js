// Helpers, scroll tracking, the full-screen drawing layer, and the ticket that every part shares.
import { BURGERS, SIZES, EXTRAS, SAUCES, COMBO } from './data.js?v=7';
export const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
export const RM=matchMedia('(prefers-reduced-motion: reduce)').matches, LITE=matchMedia('(max-width: 760px)').matches||(navigator.hardwareConcurrency||8)<5;
export const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t, seg=(p,a,b)=>cl((p-a)/(b-a),0,1), eo=t=>1-Math.pow(1-t,3), eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
export const G={chili:['var(--g-chili)','#ff3b2f','#ff9a3c'],cheese:['var(--g-cheese)','#ffd21f','#ff9a3c'],texas:['var(--g-texas)','#1f4bff','#37b6ff'],truffle:['var(--g-truffle)','#a67bff','#f3e2ff'],aioli:['var(--g-aioli)','#17c98f','#d6ff7a'],goat:['var(--g-goat)','#ff2f8e','#ffc2df']};
export const cut=(b,k)=>`assets/cut/${BURGERS[b].id}_${k+1}.webp`, small=(b,k=0)=>`assets/cut/${BURGERS[b].id}_s${k?k+1:''}.webp`;
export const ACTIVE={i:0,subs:[],set(i){ if(i===this.i) return; this.i=i; this.subs.forEach(f=>f(i)); }};
/* one place measures the page; scrolling itself only reads scrollY */
export let VW=innerWidth, VH=innerHeight; const jobs=[], measures=[]; let dirty=false;
const probe=document.createElement('div'); probe.style.cssText='position:absolute;top:0;height:var(--lvh);width:0;visibility:hidden;pointer-events:none'; document.body.append(probe);
export const top=el=>el.getBoundingClientRect().top+scrollY;
export function measure(){ VW=document.documentElement.clientWidth; VH=Math.max(innerHeight,probe.offsetHeight); measures.forEach(f=>f()); tick(); }
export const onMeasure=f=>{ measures.push(f); f(); };
const run=()=>{ dirty=false; const y=scrollY; jobs.forEach(f=>f(y)); };
export const tick=()=>{ if(!dirty){ dirty=true; requestAnimationFrame(run); } };
export const onScroll=f=>jobs.push(f);
addEventListener('scroll',tick,{passive:true});
{ let lw=0,lh=0,t=0; const chk=()=>{ clearTimeout(t); t=setTimeout(()=>{ const h=document.body.scrollHeight; if(innerWidth!==lw||h!==lh){ lw=innerWidth; lh=h; measure(); } },60); }; new ResizeObserver(chk).observe(document.body); addEventListener('resize',chk); }
/* progress that eases after the scroll and sleeps when it arrives */
/* a jump goes straight there under a short fade: every effect is put where it belongs at once, so none of them plays on the way */
export let snap=false;
const fade=document.createElement('div'); fade.id='fade'; document.body.append(fade);
export function jump(to){
  const y=typeof to==='number'?to:top(to)-(parseFloat(getComputedStyle(to).scrollMarginTop)||0);
  const go=()=>{
    snap=true; scrollTo({top:Math.max(0,y),behavior:'instant'}); run();
    requestAnimationFrame(()=>{ run(); snap=false; });
    if(to.nodeType){ if(!to.hasAttribute('tabindex')) to.tabIndex=-1; to.focus({preventScroll:true}); }
  };
  if(RM) return go();
  fade.animate([{opacity:0},{opacity:1}],{duration:130,fill:'forwards',easing:'ease-out'}).onfinish=()=>{
    go(); setTimeout(()=>fade.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards',easing:'ease-out'}),60);
  };
}
export function follow(k,paint){ let cur=null,tgt=0,on=false,last=0; const loop=n=>{ const dt=Math.min(.05,(n-last)/1000); last=n; cur+=(tgt-cur)*(1-Math.exp(-k*dt)); if(Math.abs(tgt-cur)<.0004) cur=tgt; paint(cur); if(cur!==tgt) requestAnimationFrame(loop); else on=false; };
  return t=>{ if(cur===null||RM||snap){ cur=tgt=t; paint(t); return; } if(t===tgt) return; tgt=t; if(!on){ on=true; last=performance.now(); requestAnimationFrame(loop); } }; }
/* scroll transitions: each follows its own gap in the page, drawn on #fx or on its own layers */
const fx=$('#fx'), cx=fx.getContext('2d'), live=new Map(); let fw=0,fh=0,fd=1,queued=false;
function flush(){ queued=false; if(!live.size){ fx.style.display='none'; return; } fx.style.display='block'; cx.setTransform(fd,0,0,fd,0,0); cx.globalCompositeOperation='source-over'; cx.globalAlpha=1; cx.clearRect(0,0,fw,fh); live.forEach((p,draw)=>{ cx.save(); draw(p,cx,fw,fh); cx.restore(); }); }
onMeasure(()=>{ fd=Math.min(devicePixelRatio||1,1.5); if(fw!==VW||fh!==VH){ fw=VW; fh=VH; fx.width=fw*fd; fx.height=fh*fd; } });
export function transition(id,render,{len=1.7,k=5,start=.5+len/2,end=.5-len/2,canvas=false}={}){
  const root=$(`[data-transition="${id}"]`), layers=$$('.tr-l',root); if(RM){ layers.forEach(l=>l.style.display='none'); return; }
  let mid=0, shown=false; onMeasure(()=>{ mid=top(root)+root.offsetHeight/2; });
  const paint=p=>{ const on=p>.0004&&p<.9996; if(on!==shown){ shown=on; layers.forEach(l=>l.style.visibility=on?'visible':'hidden'); } if(canvas){ if(on) live.set(render,p); else live.delete(render); if(!queued){ queued=true; requestAnimationFrame(flush); } } else if(on) render(p); if(!on) render.off?.(p); };
  const go=follow(k,paint); onScroll(y=>go(cl((start*VH-(mid-y))/((start-end)*VH),0,1)));
}
export const seen=(el,f,o={threshold:.3})=>new IntersectionObserver(es=>f(es.at(-1).isIntersecting,es.at(-1)),o).observe(el);
/* the ticket: kept on this phone only */
const store={get(k,d){ try{ return JSON.parse(localStorage.getItem(k))??d; }catch{ return d; } },set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch{} }};
export { store };
const ex=[COMBO,...EXTRAS,...SAUCES], subs=[];
export const TRAY={order:[],ex:{},chair:0,max:12,extras:ex,
  on(f){ subs.push(f); f(); }, say(){ store.set('kb6',{order:this.order,ex:this.ex,chair:this.chair}); subs.forEach(f=>f()); },
  add(b,k){ if(this.order.length>=this.max) return false; this.order.push([b,k]); this.say(); return true; },
  drop(b,k){ for(let i=this.order.length-1;i>=0;i--) if(this.order[i][0]===b&&this.order[i][1]===k){ this.order.splice(i,1); this.say(); return; } },
  qty(b,k){ return this.order.filter(o=>o[0]===b&&o[1]===k).length; },
  extra(id,d){ const n=cl((this.ex[id]||0)+d,0,20); if(n) this.ex[id]=n; else delete this.ex[id]; this.say(); },
  clear(){ this.order=[]; this.ex={}; this.chair=0; this.say(); },
  get beef(){ return this.order.reduce((a,o)=>a+80*(o[1]+1),0)+80*(this.ex.patty||0); }, get kcal(){ return this.order.reduce((a,o)=>a+BURGERS[o[0]].kcal[o[1]],0); },
  get total(){ return this.order.reduce((a,o)=>a+SIZES[o[1]].tl,0)+ex.reduce((a,e)=>a+e.tl*(this.ex[e.id]||0),0); }, get count(){ return this.order.length+Object.values(this.ex).reduce((a,b)=>a+b,0); } };
{ const s=store.get('kb6',null); if(s&&Array.isArray(s.order)){ TRAY.order=s.order.filter(o=>BURGERS[o?.[0]]&&SIZES[o?.[1]]).slice(0,12); TRAY.ex=s.ex||{}; TRAY.chair=s.chair||0; } }
export const COUNT={t:0,last:0};

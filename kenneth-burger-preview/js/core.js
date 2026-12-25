// Helpers and the ticket that every part shares.
import { BURGERS, SIZES, EXTRAS, SAUCES, COMBO } from './data.js?v=9';
export const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
/* no movement at all: the plain version, and anyone whose phone asks for less motion */
export const RM=document.documentElement.dataset.motion==='none'||matchMedia('(prefers-reduced-motion: reduce)').matches, LITE=matchMedia('(max-width: 760px)').matches||(navigator.hardwareConcurrency||8)<5;
export const cl=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t, seg=(p,a,b)=>cl((p-a)/(b-a),0,1), eo=t=>1-Math.pow(1-t,3), eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
export const G={chili:['var(--g-chili)','#ff3b2f','#ff9a3c'],cheese:['var(--g-cheese)','#ffd21f','#ff9a3c'],texas:['var(--g-texas)','#1f4bff','#37b6ff'],truffle:['var(--g-truffle)','#a67bff','#f3e2ff'],aioli:['var(--g-aioli)','#17c98f','#d6ff7a'],goat:['var(--g-goat)','#ff2f8e','#ffc2df']};
export const cut=(b,k)=>`assets/cut/${BURGERS[b].id}_${k+1}.webp`, small=(b,k=0)=>`assets/cut/${BURGERS[b].id}_s${k?k+1:''}.webp`;
export const ACTIVE={i:0,subs:[],set(i){ if(i===this.i) return; this.i=i; this.subs.forEach(f=>f(i)); }};
/* one place measures the page */
export let VW=innerWidth, VH=innerHeight; const measures=[];
const probe=document.createElement('div'); probe.style.cssText='position:absolute;top:0;height:var(--lvh);width:0;visibility:hidden;pointer-events:none'; document.body.append(probe);
export const top=el=>el.getBoundingClientRect().top+scrollY;
export function measure(){ VW=document.documentElement.clientWidth; VH=Math.max(innerHeight,probe.offsetHeight); measures.forEach(f=>f()); }
export const onMeasure=f=>{ measures.push(f); f(); };
{ let lw=0,lh=0,t=0; const chk=()=>{ clearTimeout(t); t=setTimeout(()=>{ const h=document.body.scrollHeight; if(innerWidth!==lw||h!==lh){ lw=innerWidth; lh=h; measure(); } },60); }; new ResizeObserver(chk).observe(document.body); addEventListener('resize',chk); }
/* links inside the page scroll the ordinary way */
export const jump=el=>el.scrollIntoView({behavior:'instant',block:'start'});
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

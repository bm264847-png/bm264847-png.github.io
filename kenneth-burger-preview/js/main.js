import { $,$$,RM,measure,ACTIVE,store,jump,TRAY } from './core.js?v=9';
import { w,lang,setLang,onLang } from './words.js?v=9';
import { initShelf } from './shelf.js?v=9'; import { initFacts,initInside,initShop } from './blocks.js?v=9'; import { initBox } from './box.js?v=9';
onLang(()=>{ $$('[data-w]').forEach(e=>e.textContent=w(e.dataset.w)); $$('[data-a]').forEach(e=>e.setAttribute('aria-label',w(e.dataset.a))); const b=$('#lang'); b.textContent=lang==='tr'?'EN':'TR'; b.setAttribute('aria-label',w('other')); b.lang=lang==='tr'?'en':'tr'; });
if(store.get('kb6lang','en')==='tr') setLang('tr');
$('#lang').onclick=()=>{ setLang(lang==='tr'?'en':'tr'); store.set('kb6lang',lang); measure(); };
const get=f=>fetch(f).then(r=>r.json()); const [lay,seats]=await Promise.all([get('assets/lay.json'),get('assets/seats.json')]);
let inside; initShelf(i=>inside.go(i)); initFacts(); inside=initInside(lay); initBox(); initShop(seats.seats);
measure(); document.fonts?.load("400 60px 'Rubik Bubbles'").then(measure).catch(()=>{}); document.fonts?.ready.then(measure); addEventListener('load',measure);
/* links inside the page. The ticket opens straight away once something is on it. */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]'); if(!a) return;
  const t=document.querySelector(a.getAttribute('href')); if(!t) return;
  e.preventDefault(); if(a.classList.contains('hd-cart')&&TRAY.count) return $('.gb-cta').click();
  jump(t);
});
if(innerWidth>900) $('.gb-more').open=true;
/* data-motion on <html>: "quick" lets each part slide in as it arrives, "none" leaves everything still */
if(document.documentElement.dataset.motion==='quick'&&!RM){ const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting||e.boundingClientRect.top<0){ io.unobserve(e.target); e.target.classList.add('in'); } }),{rootMargin:'0px 0px -7% 0px'});
  $$('.gb-h,.gb-lead,.gb-top,.gb-picks,.gb-side,.gi-txt,.gi-pic,.gi-list,.gf-h,.gf-grid,.gz-top,.gz-word').forEach(e=>{ e.classList.add('mv'); io.observe(e); }); }
window.kb={inside,ACTIVE};

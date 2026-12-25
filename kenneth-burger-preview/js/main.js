import { $,$$,RM,LITE,VH,cl,onMeasure,onScroll,measure,COUNT,ACTIVE,store,top,snap,jump } from './core.js?v=7';
import { w,lang,setLang,onLang } from './words.js?v=7';
import { initShelf } from './shelf.js?v=7'; import { initWords,initFacts,initScale,initInside,initShop,initFooter } from './blocks.js?v=7'; import { initBox } from './box.js?v=7'; import { initTransitions } from './transitions.js?v=7';
onLang(()=>{ $$('[data-w]').forEach(e=>e.textContent=w(e.dataset.w)); $$('[data-a]').forEach(e=>e.setAttribute('aria-label',w(e.dataset.a))); const b=$('#lang'); b.textContent=lang==='tr'?'EN':'TR'; b.setAttribute('aria-label',w('other')); b.lang=lang==='tr'?'en':'tr'; });
if(store.get('kb6lang','en')==='tr') setLang('tr');
$('#lang').onclick=()=>{ setLang(lang==='tr'?'en':'tr'); store.set('kb6lang',lang); measure(); };
const get=f=>fetch(f).then(r=>r.json()); const [lay,seats]=await Promise.all([get('assets/lay.json'),get('assets/seats.json')]);
let inside; initShelf(i=>inside.go(i)); initWords(); initFacts(); initScale(); inside=initInside(lay); initBox(); initShop(seats.seats); initFooter(); initTransitions();
/* the beef counter: six steps of 40 g, a Triple by the end */
{ const v=$('#cntv'),bar=$('#cntring'),pop=$('#cntpop'),els=['#burgers','#manifesto','#facts','#scale','#inside'].map(s=>$(s)); let hop=false,box=[],bx0=0,d=0,step=0,on=false; onMeasure(()=>{ box=els.map(e=>[top(e),e.offsetHeight]); bx0=top($('#box'))-VH; });
  const target=()=>{ const y=scrollY,H=VH; let g=0; box.forEach(([t,h],i)=>{ g+=40*cl(((i?H*.35:0)-(t-y))/(h*.8),0,1); }); return Math.min(240,g+40*(RM?(y>bx0?1:0):COUNT.last)); };
  const f=()=>{ COUNT.t=target(); d+=(COUNT.t-d)*(RM||snap||hop?1:.09); hop=false; if(Math.abs(COUNT.t-d)<.05) d=COUNT.t; const n=Math.round(d); if(v.textContent!==String(n)) v.textContent=n; bar.style.strokeDashoffset=88*(1-d/240); const s=Math.floor((n+.5)/40); if(s===step+1&&!RM){ pop.classList.remove('on'); void pop.offsetWidth; pop.classList.add('on'); } step=s; if(d!==COUNT.t) requestAnimationFrame(f); else on=false; };
  onScroll(()=>{ if(snap) hop=true; if(!on){ on=true; requestAnimationFrame(f); } }); }
/* mouse ring */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){ const c=$('#cur'); let x=-99,y=-99,cx=-99,cy=-99,on=false; const f=()=>{ cx+=(x-cx)*(RM?1:.22); cy+=(y-cy)*(RM?1:.22); c.style.transform=`translate(${cx}px,${cy}px)`; if(Math.abs(x-cx)+Math.abs(y-cy)>.2) requestAnimationFrame(f); else on=false; };
  addEventListener('pointermove',e=>{ x=e.clientX; y=e.clientY; c.style.opacity=1; const t=e.target, dr=t.closest?.('.gs-vp:not(.gs-add),.gb-p .im,.gd-grab')&&!t.closest('.gs-add'), b=t.closest?.('a,button'); c.classList.toggle('big',!!(dr||b)); c.textContent=dr?(lang==='tr'?'Çek':'Drag'):''; if(!on){ on=true; requestAnimationFrame(f); } },{passive:true}); }
measure(); document.fonts?.load("400 60px 'Rubik Bubbles'").then(measure).catch(()=>{}); document.fonts?.ready.then(measure); addEventListener('load',measure);
/* links inside the page; the small menu pictures are made ready so a jump lands on a full page */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]'); if(!a) return;
  const t=document.querySelector(a.getAttribute('href')); if(!t) return;
  e.preventDefault(); jump(t.id==='traybox'&&innerWidth>900?$('#box'):t);
});
addEventListener('load',()=>setTimeout(()=>$$('.gb-p .im img').forEach(i=>i.loading='eager'),1200));
window.kb={inside,ACTIVE,COUNT};

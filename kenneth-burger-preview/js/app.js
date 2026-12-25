import { BURGERS, SIZES, EXTRAS, SAUCES, COMBO, T } from './data.js';
import { createOpen } from './open.js';
import { createBurgers } from './burgers.js';
import { createMenu } from './menu.js';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]; document.documentElement.classList.add('js');
const store={ get(k,d){ try{ return JSON.parse(localStorage.getItem('kb.'+k))??d }catch{ return d } }, set(k,v){ try{ localStorage.setItem('kb.'+k,JSON.stringify(v)) }catch{} } };
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, save=!!navigator.connection?.saveData, esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let lang=store.get('lang2','en')==='tr'?'tr':'en'; const t=k=>T[lang][k], L=a=>a[lang==='tr'?0:1], bname=b=>lang==='en'&&b.en?b.en:b.name;

/* ---------------- the ticket */
let tray=store.get('tray',{}), seat=store.get('seat',-1), past=[]; if(typeof tray!=='object'||!tray||Array.isArray(tray)) tray={}; if(!(seat>=0&&seat<14)) seat=-1;
const item=id=>{ const [b,s]=id.split(':'), B=BURGERS.find(x=>x.id===b); if(B&&SIZES[+s]) return {name:bname(B),sub:`${SIZES[+s].k}, ${SIZES[+s].g}`,tl:SIZES[+s].tl}; if(id==='combo') return {name:COMBO[lang],tl:COMBO.tl}; const e=[...EXTRAS,...SAUCES].find(x=>x.id===id); return e?{name:e[lang],tl:e.tl}:null; };
const lines=()=>Object.entries(tray).filter(([id,n])=>n>0&&item(id)), total=()=>lines().reduce((a,[id,n])=>a+item(id).tl*n,0), count=()=>lines().reduce((a,[,n])=>a+n,0);
const tilt=id=>{ let h=7; for(const c of id) h=(h*31+c.charCodeAt(0))%97; return (h%19)-12; };
const box=(id,label)=>`<button type="button" class="bx" data-id="${id}" aria-label="${esc(t('stamp1')(label))}"></button>`;
function paper(){ $('#paper').innerHTML=`<h3><span>Kenneth<br>Burger</span><small>${t('where').split(', ').slice(1).join('<br>')}</small></h3>
  <div class="tr head"><span>${t('colB')}</span>${SIZES.map(s=>`<span>${s.k}<small>${s.tl} TL</small></span>`).join('')}</div>${BURGERS.map(b=>`<div class="tr"><strong>${esc(bname(b).replace(/ Burger$/,''))}</strong>${SIZES.map((s,k)=>box(`${b.id}:${k}`,`${bname(b)}, ${s.k}`)).join('')}</div>`).join('')}
  <div class="two"><div><h4>${t('sides')}</h4>${[COMBO,...EXTRAS].map(e=>`<div class="ln2"><span>${esc(e[lang])}</span><b>${e.tl} TL</b>${box(e.id,e[lang])}</div>`).join('')}</div><div><h4>${t('sauces')}</h4>${SAUCES.map(e=>`<div class="ln2"><span>${esc(e[lang])}</span><b>${e.tl} TL</b>${box(e.id,e[lang])}</div>`).join('')}</div></div>
  <p class="sum"><span>${t('total')}</span><b id="sum"></b></p><p class="chair" id="chair"></p><div class="acts"><button type="button" class="ghost" id="undo">${t('undo')}</button><button type="button" class="ghost" id="clear">${t('clear')}</button><button type="button" class="btn" id="showit">${t('show')}</button></div>`; marks(); }
function marks(fresh){ $$('#paper .bx').forEach(b=>{ const id=b.dataset.id, n=tray[id]||0; let s=b.querySelector('.st'); if(!n){ s?.remove(); return; } if(!s||id===fresh){ s?.remove(); s=document.createElement('i'); s.className='st'+(id===fresh?' new':''); s.style.setProperty('--r',tilt(id)+(n%2?0:7)+'deg'); s.style.fontStyle='normal'; b.append(s); } s.textContent=n>1?'×'+n:'KB'; }); $('#sum').textContent=total()+' TL'; $('#chair').textContent=seat>=0?t('seat')(seat+1)+', '+seatPlace(seat):t('noseat'); $('#count').textContent=count(); for(const b of [$('#clear'),$('#showit')]) b.disabled=!lines().length; $('#undo').disabled=!past.length; whole?.sync(); }
function put(id,quiet){ tray[id]=(tray[id]||0)+1; past.push(id); store.set('tray',tray); marks(id); if(!quiet) toast(t('added')(item(id).name)); }
$('#paper').addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.id){ put(b.dataset.id,true); const p=$('#paper'); p.classList.remove('hit'); void p.offsetWidth; p.classList.add('hit'); try{ navigator.vibrate?.(14); }catch{} }
  else if(b.id==='undo'){ const id=past.pop(); if(tray[id]>0){ tray[id]--; if(!tray[id]) delete tray[id]; } store.set('tray',tray); marks(); } else if(b.id==='clear'){ tray={}; past=[]; store.set('tray',tray); marks(); }
  else if(b.id==='showit'){ $('#showpaper').innerHTML=`<h3><span>Kenneth<br>Burger</span></h3><div style="margin-top:14px;border-top:3px solid">${lines().map(([id,n])=>{ const i=item(id); return `<div class="got"><span>${n}×</span><span>${esc(i.name)}${i.sub?`<small>${i.sub}</small>`:''}</span><span>${i.tl*n} TL</span></div>`; }).join('')}</div><p class="sum"><span>${t('total')}</span><b>${total()} TL</b></p>${seat>=0?`<p class="chair">${t('seat')(seat+1)}</p>`:''}`; $('#show').showModal?.(); } });
$('#closeshow').onclick=()=>$('#show').close();
let tt; function toast(m){ const e=$('#toast'); e.textContent=m; e.classList.add('on'); clearTimeout(tt); tt=setTimeout(()=>e.classList.remove('on'),1700); }

/* ---------------- the way in and the burgers */
const seatPlace=i=>{ const s=way?.seats[i]; return s?t({rn:'wall',rf:'wall',lo:'round',mid:'big',bk:'back'}[s.t]):''; };
let way, burgers, whole; const slow=()=>reduce?'auto':'smooth', go=sel=>{ const e=$(sel); if(e) e.scrollIntoView({behavior:Math.abs(e.getBoundingClientRect().top)>innerHeight*2.5?'auto':slow(),block:'start'}); };
way=createOpen({ t, reduce, save, kept:()=>seat, seatText:i=>`${t('seat')(i+1)}, ${seatPlace(i)}`, onKeep:i=>{ if(seat===i) return go('#burgers'); seat=i; store.set('seat',seat); marks(); toast(t('seatkept')(i+1)); } });
burgers=createBurgers({ t, L, bname, lang:()=>lang, add:id=>put(id,true), reduce, save });
function words(){ document.documentElement.lang=lang; $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t)); $$('[data-h]').forEach(e=>e.innerHTML=t(e.dataset.h)); $('#lang').textContent=t('code'); $('#lang').setAttribute('aria-label',t('other'));
  const s=[t('b1')+' '+t('b2').replace('.',''),t('hours').split(', ')[0],...BURGERS.map(b=>bname(b).replace(/ Burger$/,''))].map(x=>`<span>${esc(x)}</span>`).join(''); $('#tape').innerHTML=s+s; paper(); way.words(); burgers.words(); whole?.draw(); }
$('#lang').onclick=()=>{ lang=lang==='tr'?'en':'tr'; store.set('lang2',lang); words(); }; words();
new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting))).observe($('.tape'));
{ const o=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); o.unobserve(e.target); } }),{rootMargin:'0px 0px -12% 0px'}); $$('.rise').forEach(e=>o.observe(e)); }
document.addEventListener('click',e=>{ const a=e.target.closest('a[href^="#"]'); if(a){ e.preventDefault(); go(a.getAttribute('href')); } });

/* ---------------- the whole menu, as a layer over the page */
const layer=$('#menu'); let back=null;
function openMenu(){ if(!whole) whole=createMenu(layer,{ lang:()=>lang, setLang:l=>{ lang=l; store.set('lang2',l); words(); }, add:id=>put(id), qty:id=>tray[id]||0, count, total, film:(id,k)=>{ closeMenu(); burgers.goto(BURGERS.findIndex(b=>b.id===id),k); go('#burgers'); }, tray:()=>{ closeMenu(); go('#ticket'); }, close:closeMenu });
  back=document.activeElement; layer.hidden=false; layer.scrollTop=0; layer.classList.add('in'); document.documentElement.classList.add('lock'); layer.tabIndex=-1; layer.focus({preventScroll:true}); if(location.hash!=='#menu') try{ history.pushState(null,'','#menu'); }catch{ location.hash='menu'; } }
function closeMenu(){ if(layer.hidden) return; layer.hidden=true; document.documentElement.classList.remove('lock'); back?.focus?.({preventScroll:true}); if(location.hash==='#menu') try{ history.replaceState(null,'',location.pathname+location.search); }catch{} }
for(const id of ['#openmenu','#openmenu2']) $(id).addEventListener('click',e=>{ e.preventDefault(); openMenu(); });
addEventListener('keydown',e=>{ if(e.key==='Escape') closeMenu(); });
const route=()=>{ const h=location.hash, m=/^#burger-(\w+)$/.exec(h); if(h==='#menu') return openMenu(); closeMenu(); if(m){ const k=BURGERS.findIndex(b=>b.id===m[1]); if(k>=0) burgers.goto(k); $('#burgers').scrollIntoView(); } else if(/^#\w+$/.test(h)&&$(h)) $(h).scrollIntoView(); };
addEventListener('popstate',route); addEventListener('hashchange',route); if(location.hash.length>1) route();
window.kb={ way, burgers, go };

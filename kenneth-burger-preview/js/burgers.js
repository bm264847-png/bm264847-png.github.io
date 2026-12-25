// One burger on screen at a time. Its film is a normal looping video, so the phone's own player does all the work.
// Film: 0 to 1.2 s apart, to 3.4 stacking, to 8.4 together, to 9.5 coming apart, to 11.9 apart (runs on into the start).
import { BURGERS, SIZES, PART, ING, LAYERS } from './data.js';
const $=s=>document.querySelector(s);
export function createBurgers({t,L,bname,lang,add,reduce,save}){
  const pic=$('#pic'), v=$('#bfilm'), po=$('#po'), ov=[null,$('#ov1'),$('#ov2')], wideQ=matchMedia('(min-width:1024px)');
  let i=0, size=0, seen=false, near=false, run=0, open=null, held=false, holdT=0; const blobs=new Map();
  const kind=()=>wideQ.matches?'w':'p', word=b=>b.id==='goat'&&lang()==='tr'?'goat_tr':b.id, file=k=>`assets/film/${word(BURGERS[k])}_${kind()}`;
  async function film(k){ const f=file(k); if(blobs.has(f)) return blobs.get(f); const p=fetch(f+'.mp4').then(r=>{ if(!r.ok) throw 0; return r.blob(); }).then(b=>URL.createObjectURL(b.type.startsWith('video')?b:new Blob([b],{type:'video/mp4'}))).catch(()=>f+'.mp4'); blobs.set(f,p); if(blobs.size>3){ for(const [key,u] of blobs) if(key!==f&&key!==file(i)){ blobs.delete(key); u.then(x=>x.startsWith('blob:')&&URL.revokeObjectURL(x)); break; } } return p; }
  const setOpen=o=>{ if(open!==o){ open=o; pic.classList.toggle('open-up',o); } };
  const layer=on=>ov.forEach((e,k)=>{ if(e) e.classList.toggle('on',on&&k===size); });
  function look(){ const x=v.currentTime; setOpen(x<1.15||x>9.55); if(size&&x>=3.42&&x<8.3&&!held&&!v.paused){ held=true; v.pause(); layer(true); clearTimeout(holdT); holdT=setTimeout(()=>{ if(held&&seen){ layer(false); held=false; v.currentTime=8.4; v.play().catch(()=>{}); } },5200); } }
  if(v.requestVideoFrameCallback){ const f=()=>{ look(); v.requestVideoFrameCallback(f); }; v.requestVideoFrameCallback(f); } v.addEventListener('timeupdate',look);
  v.addEventListener('error',()=>{ pic.classList.remove('busy'); if(v.getAttribute('src')) v.removeAttribute('src'); });
  const live=()=>{ if(v.currentTime>.02){ pic.classList.add('live'); pic.classList.remove('busy'); v.removeEventListener('timeupdate',live); } };
  async function load(){ const id=++run; v.pause(); held=false; clearTimeout(holdT); layer(false); setOpen(true); pic.classList.remove('live'); po.src=file(i)+'0.webp'; ov.forEach((e,k)=>{ if(e){ e.hidden=true; e.dataset.src=`assets/film/ov_${word(BURGERS[i])}_${kind()}_${k+1}.webp`; } }); overlay(); if(!near) return; if(reduce||save){ pic.classList.remove('busy'); return; } pic.classList.add('busy'); const u=await film(i); if(id!==run) return; v.src=u; v.addEventListener('timeupdate',live); if(seen) play(); }
  function play(){ if(!v.getAttribute('src')||held) return; v.play().then(()=>{ setTimeout(()=>{ if(seen&&!v.paused) film((i+1)%BURGERS.length); },1800); }).catch(()=>pic.classList.remove('busy')); }
  function overlay(){ const e=ov[size]; if(e&&e.hidden){ e.src=e.dataset.src; e.hidden=false; } }
  function goto(k,s){ i=(k+BURGERS.length)%BURGERS.length; if(s!==undefined) size=s; ui(); load(); }
  function setSize(k){ size=k; overlay(); ui(); if(!v.getAttribute('src')){ layer(size>0); setOpen(!size); return; } if(held){ if(size){ layer(true); } else { layer(false); held=false; clearTimeout(holdT); v.play().catch(()=>{}); } return; } const x=v.currentTime; if(size){ if(x<1.2||x>8.4){ v.currentTime=1.2; } if(seen) v.play().catch(()=>{}); } }
  function tap(){ if(!v.getAttribute('src')){ near=true; if(!reduce&&!save) return load(); return setOpen(!open); } const x=v.currentTime; clearTimeout(holdT); if(held){ held=false; layer(false); } v.currentTime=(x<2||x>9)?1.2:8.4; v.play().catch(()=>{}); }
  let sx=0, sy=0, swiped=false; pic.addEventListener('touchstart',e=>{ sx=e.touches[0].clientX; sy=e.touches[0].clientY; swiped=false; },{passive:true}); pic.addEventListener('touchend',e=>{ const c=e.changedTouches[0], dx=c.clientX-sx, dy=c.clientY-sy; if(Math.abs(dx)>46&&Math.abs(dx)>Math.abs(dy)*1.4){ swiped=true; goto(i+(dx<0?1:-1)); setTimeout(()=>swiped=false,400); } },{passive:true});
  pic.addEventListener('click',()=>{ if(!swiped) tap(); });
  $('#picks').innerHTML=BURGERS.map((b,k)=>`<button type="button" data-k="${k}"><img src="assets/p_${b.id}.webp" alt="" width="200" height="200" loading="lazy" decoding="async"><span></span></button>`).join('');
  $('#picks').addEventListener('click',e=>{ const b=e.target.closest('button'); if(b&&+b.dataset.k!==i) goto(+b.dataset.k); });
  $('#sizes').innerHTML='<i></i>'+SIZES.map((s,k)=>`<button type="button" role="radio" data-i="${k}">${s.k}<small>${s.g}</small></button>`).join('');
  $('#sizes').addEventListener('click',e=>{ const b=e.target.closest('button'); if(b) setSize(+b.dataset.i); });
  $('#sizes').addEventListener('keydown',e=>{ const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key]; if(d){ e.preventDefault(); setSize((size+d+3)%3); $(`#sizes [data-i="${size}"]`).focus(); } });
  $('#add').onclick=()=>{ add(BURGERS[i].id+':'+size); const s=$('#slam'); s.textContent=t('onit'); s.classList.remove('hits'); void s.offsetWidth; s.classList.add('hits'); };
  function ui(){ const b=BURGERS[i], z=SIZES[size]; $('#bname').textContent=bname(b); $('#bing').textContent=ING[b.id][lang()==='tr'?0:1]; $('#bprice').textContent=z.tl+' TL'; $('#bkcal').textContent=b.kcal[size]+' kcal'; $('#sizes').setAttribute('aria-label',t('size')); document.querySelectorAll('#sizes button').forEach((e,k)=>{ e.setAttribute('aria-checked',k===size); e.tabIndex=k===size?0:-1; }); $('#sizes i').style.transform=`translateX(calc(${size*100}% + ${size*4}px))`;
    document.querySelectorAll('#picks button').forEach((e,k)=>{ e.setAttribute('aria-pressed',k===i); e.setAttribute('aria-label',bname(BURGERS[k])); e.lastChild.textContent=lang()==='en'&&BURGERS[k].giantEn||BURGERS[k].giant; }); pic.setAttribute('aria-label',`${bname(b)}: ${t('tapB')}`);
    const w=kind()==='w'; $('#labels').innerHTML=LAYERS[b.id].map(([k,y,s],n)=>{ const x=w?.645+s*.135:(.645+s*.126-.385)/.51; return `<span class="lb${s<0?' l':''}" style="--i:${n};top:${(y*100).toFixed(1)}%;${s>0?'left:'+(x*100).toFixed(1):'right:'+(100-x*100).toFixed(1)}%">${L(PART[k])}</span>`; }).join(''); }
  new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)&&!near){ near=true; load(); } },{rootMargin:'70% 0px'}).observe(pic);
  new IntersectionObserver(es=>{ seen=es.at(-1).intersectionRatio>=.3; if(seen) play(); else v.pause(); },{threshold:[0,.3,.6]}).observe(pic);
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) v.pause(); else if(seen) play(); }); wideQ.addEventListener('change',()=>{ ui(); load(); });
  ui(); po.src=file(0)+'0.webp'; setOpen(true);
  return { goto, setSize, words(){ ui(); if(BURGERS[i].id==='goat') load(); }, get i(){return i}, get size(){return size}, v };
}

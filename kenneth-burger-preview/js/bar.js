// The bar at the bottom of a phone screen: the four places in the site, always under the thumb.
import { T } from './data.js';
const I={ top:'<path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3H15v18M15 6h2.5A1.5 1.5 0 0 1 19 7.5V21M3 21h18M12 11.5v1.5"/>', burgers:'<path d="M4 10.5C4 6.5 7.5 4 12 4s8 2.5 8 6.5zM3 14h3l2 1.5 2-1.5 2 1.5 2-1.5 2 1.5 2-1.5h3M4 17.5h16c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3z"/>', menu:'<path d="M4 6h10M4 12h10M4 18h10M18 6h2M18 12h2M18 18h2"/>', ticket:'<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21zM9 8h6M9 12h6"/>' };
const K={ top:'bShop', burgers:'bBurgers', menu:'menu', ticket:'ticket' };
export function createBar(el,{lang,on}){
  el.innerHTML=Object.keys(K).map(v=>`<button type="button" data-v="${v}"><span class="bi"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[v]}</svg>${v==='ticket'?'<b class="bn" hidden></b>':''}</span><span class="bt"></span></button>`).join('');
  el.addEventListener('click',e=>{ const b=e.target.closest('button'); if(b) on(b.dataset.v); });
  let last=-1; const words=()=>el.querySelectorAll('button').forEach(b=>b.querySelector('.bt').textContent=T[lang()][K[b.dataset.v]]); words();
  return { words, at:v=>el.querySelectorAll('button').forEach(b=>b.dataset.v===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')),
    count(n){ const e=el.querySelector('.bn'); e.hidden=!n; e.textContent=n||''; if(last>=0&&n>last){ e.classList.remove('hop'); void e.offsetWidth; e.classList.add('hop'); } last=n; } };
}

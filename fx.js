(()=>{
const orbit=document.getElementById('orbit'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let a=0,drag=null,moved=0;
const coins=[1,2,3,4,5,6].map((n,i)=>{const b=document.createElement('button');b.type='button';b.className='coin';b.setAttribute('aria-label',P[i][0]);b.innerHTML=`<img src="assets/p${n}.webp" alt="">`;
b.onclick=()=>{if(moved>8)return;show(i);document.getElementById('stage').scrollIntoView({behavior:'smooth',block:'center'})};orbit.append(b);return b});
function place(){const R=orbit.clientWidth*.40,Y=orbit.clientHeight*.22;coins.forEach((b,i)=>{const t=a+i*Math.PI/3,z=Math.cos(t);b.style.transform=`translate(${Math.sin(t)*R}px,${z*Y}px) scale(${.8+z*.25})`;b.style.zIndex=z>0?60:40;b.style.opacity=.7+.3*Math.max(z,0)})}
orbit.onpointerdown=e=>{drag=e.clientX;moved=0};
addEventListener('pointermove',e=>{if(drag===null)return;const d=e.clientX-drag;drag=e.clientX;moved+=Math.abs(d);a+=d*.01;place()});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>drag=null));
(function spin(){if(drag===null&&!still&&!orbit.matches(':hover'))a+=.004;place();requestAnimationFrame(spin)})();
const tape=P.map(p=>`<span>◆ ${p[0]}</span>`).join('');document.getElementById('tape').innerHTML=tape+tape;
document.addEventListener('pointermove',e=>{const c=e.target.closest('.card,.tile,.skillbox,.service,.contact-item');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')});
const menu=document.getElementById('menu'),nav=document.querySelector('nav');menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)};
})();

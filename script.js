document.addEventListener('DOMContentLoaded',()=>{
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

 /* Navigation: transparent over hero, ivory once scrolled (always ivory without a hero) */
 const header=document.querySelector('header');
 const hasHero=!!document.querySelector('.hero');
 function navState(){
  if(!header)return;
  header.classList.toggle('scrolled',!hasHero||window.scrollY>window.innerHeight*0.72);
 }
 navState();
 window.addEventListener('scroll',navState,{passive:true});
 window.addEventListener('resize',navState,{passive:true});

 /* Mobile menu */
 const menu=document.querySelector('.mobile-menu');
 document.querySelector('.burger')?.addEventListener('click',()=>menu.classList.add('open'));
 document.querySelector('.mobile-menu .close')?.addEventListener('click',()=>menu.classList.remove('open'));
 menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));

 /* Gentle reveal on scroll, staggered within each group */
 if(!reduced&&'IntersectionObserver' in window){
  const targets=document.querySelectorAll(
   'section .wrap > *, .card, .destination, .feature, .step, .list-card, .principle');
  const seen=new Map();
  targets.forEach(el=>{
   if(el.closest('.hero'))return;
   el.classList.add('reveal');
   const parent=el.parentElement;
   const i=seen.get(parent)||0;
   seen.set(parent,i+1);
   el.style.transitionDelay=Math.min(i,5)*90+'ms';
  });
  const io=new IntersectionObserver(entries=>{
   entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
   });
  },{threshold:0.12,rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
 }

 /* Enquiry form: adaptive fields, automatic email submission, email fallback */
 const service=document.getElementById('service');
 function adapt(){if(!service)return;document.querySelectorAll('[data-services]').forEach(el=>{el.style.display=el.dataset.services.split(',').includes(service.value)?'flex':'none'})}
 service?.addEventListener('change',adapt);adapt();
 if(new URLSearchParams(location.search).get('sent')==='1'){const ok=document.getElementById('success');if(ok)ok.style.display='block'}
 const form=document.getElementById('enquiry-form');
 form?.addEventListener('submit',e=>{
  e.preventDefault();
  const err=document.getElementById('form-error');err.style.display='none';
  if(!form.checkValidity()){err.textContent='Please complete the required fields, including a valid email and privacy consent.';err.style.display='block';form.reportValidity();return}
  const data=new FormData(form);let lines=['Hello ORYZVÉ, I would like to request a private arrangement.',''];
  for(const [k,v] of data.entries()){if(v && k!=='privacy' && !k.startsWith('_'))lines.push(k+': '+v)}
  const msg=encodeURIComponent(lines.join('\n'));
  document.getElementById('mailto-fallback').href='mailto:concierge@oryzve.company?subject='+encodeURIComponent('Private arrangement request — ORYZVÉ')+'&body='+msg;
  form.submit();
 });
});

/* Subtle parallax on full-bleed interlude (Aman/Rosewood chapter feel) */
document.addEventListener('DOMContentLoaded',()=>{
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const el=document.querySelector('.interlude'); if(!el)return;
 let ticking=false;
 function move(){
  const r=el.getBoundingClientRect();
  const p=(r.top+r.height/2-window.innerHeight/2)/window.innerHeight;
  el.style.setProperty('--parallax',(p*-36)+'px');
  el.style.backgroundPosition=`center calc(50% + ${p*-36}px)`;
  ticking=false;
 }
 window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(move)}},{passive:true});
 move();
});

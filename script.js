
document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.mobile-menu');
 document.querySelector('.burger')?.addEventListener('click',()=>menu.classList.add('open'));
 document.querySelector('.mobile-menu .close')?.addEventListener('click',()=>menu.classList.remove('open'));
 menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')));
 const service=document.getElementById('service');
 function adapt(){if(!service)return;document.querySelectorAll('[data-services]').forEach(el=>{el.style.display=el.dataset.services.split(',').includes(service.value)?'flex':'none'})}
 service?.addEventListener('change',adapt);adapt();
 const form=document.getElementById('enquiry-form');
 form?.addEventListener('submit',e=>{
  e.preventDefault();
  const err=document.getElementById('form-error');err.style.display='none';
  if(!form.checkValidity()){err.textContent='Please complete the required fields, including a valid email and privacy consent.';err.style.display='block';form.reportValidity();return}
  const data=new FormData(form);let lines=['Hello ORYZVÉ, I would like to request a private arrangement.',''];
  for(const [k,v] of data.entries()){if(v && k!=='privacy')lines.push(k+': '+v)}
  const msg=encodeURIComponent(lines.join('\n'));
  document.getElementById('mailto-fallback').href='mailto:concierge@oryzve.company?subject='+encodeURIComponent('Private arrangement request — ORYZVÉ')+'&body='+msg;
  document.getElementById('success').style.display='block';
  window.open('https://wa.me/212633523734?text='+msg,'_blank');
 });
});

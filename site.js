
(function(){
  // Enquiry reference, auto-reply, source capture
  var q=new URLSearchParams(location.search);
  document.querySelectorAll('form[action*="formsubmit.co"]').forEach(function(f){
    ['utm_source','utm_medium','utm_campaign'].forEach(function(k){
      if(q.get(k)){ var i=document.createElement('input'); i.type='hidden'; i.name=k; i.value=q.get(k); f.appendChild(i); }});
    var ref=document.createElement('input'); ref.type='hidden'; ref.name='Reference'; f.appendChild(ref);
    var auto=document.createElement('input'); auto.type='hidden'; auto.name='_autoresponse'; f.appendChild(auto);
    f.addEventListener('submit',function(){
      var d=new Date(), pad=function(n){return String(n).padStart(2,'0');};
      var code='ORYZ-'+d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
      ref.value=code;
      var subj=f.querySelector('[name="_subject"]'); if(subj) subj.value=subj.value+' · '+code;
      auto.value='Thank you for your enquiry to ORYZVE Concierge. Your reference is '+code+'. We reply in writing, normally within one working day. For time-sensitive travel, WhatsApp +212 633 523 734. Consider it handled.';
      try{ sessionStorage.setItem('oryzve-reference',code); }catch(e){}
    });
  });
  if(q.get('sent')==='1'){
    var code=null; try{ code=sessionStorage.getItem('oryzve-reference'); }catch(e){}
    var sent=document.getElementById('sent');
    if(sent&&code) sent.innerHTML='<strong>Thank you. Your enquiry has been sent.</strong> Your reference is '+code+'. We reply in writing, normally within one working day.';
  }
  if(q.get('subscribed')==='1'){
    var note=document.createElement('p'); note.setAttribute('role','status');
    note.style.cssText='text-align:center;padding:24px 6vw;color:#453B33';
    note.textContent='Thank you — you are on the list. Empty legs and the Brief, quietly, when there is something worth sending.';
    var foot=document.querySelector('footer'); if(foot) foot.parentNode.insertBefore(note,foot);
  }
  // Empty legs: departed legs expire automatically; count follows what remains
  var today=new Date(); today.setHours(0,0,0,0); var visible=0;
  document.querySelectorAll('[data-expires]').forEach(function(el){
    var d=new Date(el.getAttribute('data-expires')+'T23:59:59');
    if(d<today){ el.style.display='none'; } else { visible++; }
  });
  document.querySelectorAll('[data-leg-count]').forEach(function(el){ el.textContent=visible; });
})();

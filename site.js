
(function(){
  // Analytics only after consent; no personal data in events.
  var KEY='oryzve-analytics-consent';
  function loadGA(){ if(window.__gaLoaded) return; window.__gaLoaded=true;
    var s=document.createElement('script'); s.async=true;
    s.src='https://www.googletagmanager.com/gtag/js?id=G-9C20KCDDNL'; document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[]; window.gtag=function(){dataLayer.push(arguments);};
    gtag('js',new Date()); gtag('config','G-9C20KCDDNL'); }
  function event(name,params){ if(window.gtag) gtag('event',name,params||{}); }
  var consent=null; try{ consent=localStorage.getItem(KEY); }catch(e){}
  if(consent==='accepted') loadGA();
  if(!consent){
    var bar=document.createElement('div');
    bar.setAttribute('role','region'); bar.setAttribute('aria-label','Analytics consent');
    bar.style.cssText='position:fixed;z-index:60;left:16px;right:16px;bottom:104px;max-width:560px;margin:0 auto;padding:16px 20px;border-radius:20px;background:rgba(28,23,19,.72);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.30);color:#F3ECE1;font:500 14px/1.6 Manrope,sans-serif;text-align:center';
    bar.innerHTML='We use Google Analytics, only with your consent, to see which pages are useful. No advertising cookies. '+
      '<button type="button" id="consent-yes" style="margin:10px 6px 0;padding:10px 20px">ACCEPT</button>'+
      '<button type="button" id="consent-no" style="margin:10px 6px 0;padding:10px 20px;background:transparent;border:1px solid rgba(255,255,255,.7)">DECLINE</button>';
    document.body.appendChild(bar);
    document.getElementById('consent-yes').onclick=function(){ try{localStorage.setItem(KEY,'accepted');}catch(e){} bar.remove(); loadGA(); };
    document.getElementById('consent-no').onclick=function(){ try{localStorage.setItem(KEY,'declined');}catch(e){} bar.remove(); };
  }
  // Conversion events (page/route only, never form contents)
  document.addEventListener('click',function(e){
    var a=e.target.closest('a'); if(!a) return; var href=a.getAttribute('href')||'';
    if(href.indexOf('wa.me')>-1) event('whatsapp_click',{page:location.pathname});
    else if(href.indexOf('mailto:')===0) event('email_click',{page:location.pathname});
    else if(href.indexOf('enquire.html')>-1) event('enquire_click',{page:location.pathname});
  });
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
      event('enquiry_submit',{page:location.pathname});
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

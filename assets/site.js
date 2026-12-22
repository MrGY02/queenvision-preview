/* Queenvision site script. Plain JS, no build step. */
(function(){
var root=document.documentElement;
/* ---- Form backend config (Web3Forms). Replace the key to go live. ---- */
var QV_FORM={endpoint:'https://api.web3forms.com/submit',accessKey:'4aaca0b3-363a-44d8-aa87-c6d376d13c4c',subject:'🔔 New Website Inquiry: Queenvision Health Services',fromName:'🟢 Queenvision Website'};
/* larger text */
var K='qv-larger-text',tbs=[].slice.call(document.querySelectorAll('.js-textbtn'));
function applyT(on){root.classList.toggle('qv-large',on);tbs.forEach(function(b){b.setAttribute('aria-pressed',on?'true':'false');var l=b.querySelector('.lbl');if(l)l.textContent=on?'Normal text':'Larger text';var a=b.querySelector('.aa');if(a)a.textContent=on?'A':'A+';b.title=on?'Back to normal text size':'Make all text 20% larger';});}
var saved=false;try{saved=localStorage.getItem(K)==='1'}catch(e){}
applyT(saved);
tbs.forEach(function(b){b.addEventListener('click',function(){var on=!root.classList.contains('qv-large');applyT(on);try{localStorage.setItem(K,on?'1':'0')}catch(e){}})});
/* header */
var hdr=document.getElementById('hdr');
function onS(){if(hdr)hdr.classList.toggle('scrolled',window.scrollY>24)}onS();window.addEventListener('scroll',onS,{passive:true});
/* drawer */
var mb=document.querySelector('.menu-btn'),dr=document.getElementById('drawer');
function setMenu(o){document.body.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o);var t=mb.querySelector('.mt');if(t)t.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':'';}
if(mb&&dr){mb.addEventListener('click',function(){setMenu(!document.body.classList.contains('menu-open'))});
dr.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});}
/* dropdowns */
var dds=[].slice.call(document.querySelectorAll('.nav .dd'));
function closeAll(x){dds.forEach(function(d){if(d!==x){d.classList.remove('open');d.querySelector('.ddb').setAttribute('aria-expanded','false')}})}
dds.forEach(function(d){var b=d.querySelector('.ddb');b.addEventListener('click',function(e){e.stopPropagation();var o=!d.classList.contains('open');closeAll(d);d.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
 d.addEventListener('focusout',function(){setTimeout(function(){if(!d.contains(document.activeElement)){d.classList.remove('open');b.setAttribute('aria-expanded','false')}},0)});});
document.addEventListener('click',function(){closeAll(null)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(document.body.classList.contains('menu-open')){setMenu(false);mb.focus();}var od=dds.filter(function(d){return d.classList.contains('open')})[0];if(od){closeAll(null);od.querySelector('.ddb').focus();}}});
/* open status, DC time */
function dcNow(){try{var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());var o={};p.forEach(function(x){o[x.type]=x.value});var wd=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(o.weekday);return{d:wd,t:(parseInt(o.hour,10)%24)*60+parseInt(o.minute,10)}}catch(e){return null}}
var n=dcNow();
if(n){var open=n.d<5&&n.t>=540&&n.t<1020,txt;
 if(open)txt='Open now until 5 PM';else if(n.d<5&&n.t<540)txt='Closed now. Opens today at 9 AM';else if(n.d<4)txt='Closed now. Opens tomorrow at 9 AM';else txt='Closed now. Opens Monday at 9 AM';
 document.querySelectorAll('[data-status]').forEach(function(s){s.classList.toggle('open',open);var t=s.querySelector('[data-status-text]');if(t)t.textContent=txt;});
 document.querySelectorAll('[data-day="'+n.d+'"]').forEach(function(li){li.classList.add('today')});document.querySelectorAll('[data-days]').forEach(function(li){var r=li.getAttribute('data-days').split('-');if(n.d>=+r[0]&&n.d<=+r[1])li.classList.add('today')});}
/* reveal */
var rvs=[].slice.call(document.querySelectorAll('.rv'));
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){root.classList.add('js');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.06});rvs.forEach(function(el){io.observe(el)});}
/* tabs */
document.querySelectorAll('[data-tabs]').forEach(function(w){var tabs=[].slice.call(w.querySelectorAll('[role=tab]'));
 function sel(i,f){tabs.forEach(function(t,k){var on=k===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;var p=document.getElementById(t.getAttribute('aria-controls'));p.hidden=!on;if(on){p.classList.remove('show');void p.offsetWidth;p.classList.add('show')}});if(f)tabs[i].focus();}
 tabs.forEach(function(t,k){t.addEventListener('click',function(){sel(k)});t.addEventListener('keydown',function(e){var i=null;if(e.key==='ArrowRight')i=(k+1)%tabs.length;if(e.key==='ArrowLeft')i=(k-1+tabs.length)%tabs.length;if(e.key==='Home')i=0;if(e.key==='End')i=tabs.length-1;if(i!==null){e.preventDefault();sel(i,true)}})});});
/* process steps */
var st=[].slice.call(document.querySelectorAll('.step')),cur=0,fill=document.querySelector('.steps .fill'),num=document.getElementById('stage-num');
if(st.length){var go=function(i,f){cur=(i+st.length)%st.length;st.forEach(function(b,k){var on=k===cur;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;b.classList.toggle('done',k<cur);var p=document.getElementById(b.getAttribute('aria-controls'));p.hidden=!on;if(on){p.classList.remove('show');void p.offsetWidth;p.classList.add('show')}});
 if(num)num.textContent='0'+(cur+1);if(fill)fill.style.height=(st[cur].offsetTop-st[0].offsetTop)+'px';if(f)st[cur].focus();};
 st.forEach(function(b,k){b.addEventListener('click',function(){go(k)});b.addEventListener('keydown',function(e){if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();go(k+1,true)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();go(k-1,true)}})});
 var pv=document.getElementById('st-prev'),nx=document.getElementById('st-next');if(pv)pv.addEventListener('click',function(){go(cur-1)});if(nx)nx.addEventListener('click',function(){go(cur+1)});
 window.addEventListener('resize',function(){if(fill)fill.style.height=(st[cur].offsetTop-st[0].offsetTop)+'px'});go(0);}
/* expanders */
function exp(sel,card){document.querySelectorAll(sel).forEach(function(b){b.addEventListener('click',function(){var c=b.closest(card),o=!c.classList.contains('open');c.classList.toggle('open',o);b.setAttribute('aria-expanded',o);var tl=b.querySelector('.tl');if(tl)tl.textContent=o?'Show less':'Read more';})})}
exp('.svc .tog','.svc');exp('.wc-tog','.wc');exp('.ai button','.ai');
/* eligibility guide */
var f=document.getElementById('checker');
if(f){var res=document.getElementById('chk-result'),bars=[].slice.call(f.querySelectorAll('.progress i'));
var M={yes:'<h3>It may be worth asking about the EPD Waiver</h3><p>From your answers, the EPD Waiver may be worth a closer look. Applications go through the DC Department of Aging and Community Living (DACL) at <a href="tel:+12027245626">202-724-5626</a>. Only the District decides who qualifies.</p><p>Have questions about how it works? We are glad to explain.</p><p><a class="btn btn-primary" href="tel:+12025384426">Call 202-538-4426</a></p>',
no:'<h3>The EPD Waiver may not fit right now</h3><p>From your answers, this program may not be the right fit at the moment. Other help may still be available in DC. DACL can talk through options at <a href="tel:+12027245626">202-724-5626</a>, and you are welcome to call us with questions.</p>',
ns:'<h3>Not sure is a normal place to start</h3><p>Many families begin right here. Call us and we will explain each part in plain words, or ask DACL at <a href="tel:+12027245626">202-724-5626</a>.</p><p><a class="btn btn-primary" href="tel:+12025384426">Call 202-538-4426</a></p>'};
function upd(){var v=[0,1,2,3].map(function(i){var c=f.querySelector('input[name=q'+i+']:checked');return c?c.value:null});bars.forEach(function(b,i){b.classList.toggle('on',!!v[i])});
 if(!v.every(Boolean)){var left=v.filter(function(x){return !x}).length;res.classList.remove('ready');res.innerHTML='<h3>Your next step will show here</h3><p>'+left+(left===1?' question':' questions')+' left. Take your time.</p>';return}
 res.classList.add('ready');res.innerHTML=v.indexOf('no')>-1?M.no:(v.indexOf('ns')>-1?M.ns:M.yes);}
f.addEventListener('change',upd);var rs=document.getElementById('chk-reset');if(rs)rs.addEventListener('click',function(){f.reset();upd()});}
/* forms (Web3Forms; sends nothing while the key is the placeholder) */
document.querySelectorAll('form.qv-form').forEach(function(form){
 var sum=form.querySelector('.errsum'),ok=document.getElementById(form.getAttribute('data-ok'));
 function setErr(fld,msg){var w=fld.closest('.f');if(!w)return;var e=w.querySelector('.err');w.classList.toggle('bad',!!msg);fld.setAttribute('aria-invalid',msg?'true':'false');if(e)e.textContent=msg||'';}
 form.addEventListener('submit',function(ev){ev.preventDefault();var errs=[];
  var nm=form.querySelector('[name=name]'),ph=form.querySelector('[name=phone]'),em=form.querySelector('[name=email]');
  setErr(nm,'');if(ph)setErr(ph,'');if(em)setErr(em,'');
  if(!nm.value.trim()){setErr(nm,'Please enter your name.');errs.push(nm)}
  var pv=ph?ph.value.trim():'',ev2=em?em.value.trim():'';
  if(!pv&&!ev2){setErr(ph||em,'Please give a phone number or an email address so we can reach you.');errs.push(ph||em)}
  if(pv&&pv.replace(/\D/g,'').length<10){setErr(ph,'Please check the phone number. It should have 10 digits.');errs.push(ph)}
  if(ev2&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ev2)){setErr(em,'Please check the email address.');errs.push(em)}
  if(errs.length){if(sum){sum.textContent=errs.length===1?'Please fix 1 item below.':'Please fix '+errs.length+' items below.';sum.classList.add('show')}errs[0].focus();return}
  if(sum)sum.classList.remove('show');
  if(form.querySelector('[name=botcheck]').checked)return;
  var done=function(){form.hidden=true;if(ok){ok.classList.add('show');ok.setAttribute('tabindex','-1');ok.focus()}};
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(QV_FORM.accessKey)){done();return}
  var fd=new FormData(form);fd.set('access_key',QV_FORM.accessKey);fd.set('subject',QV_FORM.subject);fd.set('from_name',QV_FORM.fromName);if(ev2)fd.set('replyto',ev2);
  var btn=form.querySelector('[type=submit]');btn.disabled=true;
  fetch(QV_FORM.endpoint,{method:'POST',headers:{Accept:'application/json'},body:fd}).then(function(r){return r.json()}).then(function(j){btn.disabled=false;if(j&&j.success)done();else throw 0}).catch(function(){btn.disabled=false;if(sum){sum.textContent='Sorry, the message did not go through. Please call 202-538-4426 or email mnche@queenvisionhs.com.';sum.classList.add('show')}});
 });});
/* toc highlight */
var toc=[].slice.call(document.querySelectorAll('.toc a'));
if(toc.length&&'IntersectionObserver' in window){var to=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){toc.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-30% 0px -60% 0px'});toc.forEach(function(a){var s=document.getElementById(a.getAttribute('href').slice(1));if(s)to.observe(s)})}
})();
/* where we serve: quadrant filter */
(function(){var g=document.querySelector('[data-wws-grid]'),bar=document.querySelector('[data-wws-filter]');if(!g||!bar)return;var cnt=bar.querySelector('[data-wws-count]'),bs=[].slice.call(bar.querySelectorAll('button[data-f]')),cards=[].slice.call(g.querySelectorAll('.ward-card')),N={NW:'Northwest',NE:'Northeast',SE:'Southeast',SW:'Southwest'};bar.hidden=false;
bs.forEach(function(b){b.addEventListener('click',function(){var f=b.getAttribute('data-f'),n=0;bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});cards.forEach(function(c){var on=f==='all'||(' '+c.getAttribute('data-q')+' ').indexOf(' '+f+' ')>-1;c.hidden=!on;if(on)n++});g.setAttribute('data-f',f);cnt.textContent=f==='all'?'Showing all 8 wards.':'Showing '+n+' wards with parts in '+N[f]+' DC.'})});
if(location.hash&&/^#ward-\d$/.test(location.hash)){var t=document.querySelector(location.hash);if(t)t.hidden=false}})();

(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var SH=[['M60 90h80l-6 60H66z','mini','Mini crossbody or wallet on a chain','Just the essentials: phone, cards and keys.',8],['M48 80h104l-8 90H56z','small','Small shoulder or crossbody bag','Room for daily basics and a few extras.',20],['M40 70h120l-10 110H50z','medium','Medium top handle or bucket bag','Comfortable for a full day out.',40],['M30 66h140l-12 124H42z','large','Large tote or satchel','Space for work, travel and everything in between.',62]];
function sz(){var t=0,n=0;[].slice.call(document.querySelectorAll('#sz-i button.on')).forEach(function(b){t+=+b.dataset.v;n++;});var i=t<=4?0:t<=10?1:t<=18?2:3,s=SH[i];$('sz-shape').setAttribute('d',s[0]);$('sz-fill').style.height=Math.min(62,t*2.6)+'%';$('sz-k').textContent=s[1];$('sz-t').textContent=s[2];$('sz-d').textContent=s[3];
 $('sz-x').textContent=n?n+' items selected. '+(i===3?'Look for a structured base and sturdy handles to carry the weight comfortably.':i===0?'A slim chain or detachable strap keeps it versatile.':'Interior pockets help keep smaller items easy to find.'):'Tap your everyday items to begin.';}
if($('sz-t')){[].slice.call(document.querySelectorAll('#sz-i button')).forEach(function(b,k){if(k<3)b.classList.add('on');b.addEventListener('click',function(){b.classList.toggle('on');sz();});});sz();}
function chips(id,f,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});cb();});});}
var L='smooth',U=3,C='n',LD={smooth:[3,1,'A soft cloth and a cream conditioner suit smooth leather.'],pebble:[4,1,'Pebbled grain is forgiving; condition the handles most.'],suede:[0,1,'Never condition suede; brush it and use a suede protector spray.'],patent:[0,2,'Patent needs no conditioner; wipe with a damp cloth and store separately to avoid colour transfer.'],exotic:[4,1,'Embossed finishes need a gentle conditioner applied with the grain.']};
var MO='JFMAMJJASOND'.split('');
function cr(){var d=LD[L],cond=d[0]?Math.max(1,Math.round(12/(d[0]*U/3*(C==='d'?1.5:1)))):0,cl=Math.max(1,Math.round(12/(12*U/3))),h='';
 for(var m=0;m<12;m++){var c=cond&&m%cond===0,w=true;h+='<div><i>'+(w?'<u style="animation-delay:'+(m*40)+'ms"></u>':'')+(c?'<b style="animation-delay:'+(m*40+100)+'ms"></b>':'')+'</i>'+MO[m]+'</div>';}$('cr-y').innerHTML=h;
 var wipe=U===3?'Every week':U===2?'Every two weeks':'After each use';var items=[['#EFD9D1','Dust and wipe',wipe],[ '#B08D57',d[0]?'Condition':'Brush or protect',d[0]?'Every '+cond+' month'+(cond>1?'s':''):'Every 3 months'],['#fff','Deep check of seams and hardware',U===3?'Every 3 months':'Twice a year']];
 if(C==='h')items.push(['#9FD3C7','Air out to prevent mould','Every month']);$('cr-t').innerHTML=items.map(function(x){return '<li><i style="background:'+x[0]+'"></i><b>'+x[1]+'</b><em>'+x[2]+'</em></li>';}).join('');
 $('cr-x').textContent=d[2]+(C==='d'?' Dry air dries leather faster, so condition a little more often.':C==='h'?' In humid weather store bags with silica packets and leave space for air.':'');}
if($('cr-y')){chips('cr-l',function(v){L=v;},cr);chips('cr-u',function(v){U=+v;},cr);chips('cr-c',function(v){C=v;},cr);cr();}
})();

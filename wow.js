(function(){'use strict';
var D=document,H=D.documentElement,RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
if(H.getAttribute('data-wow'))return;H.setAttribute('data-wow','1');
var page=location.pathname.split('/').pop()||'index.html';
var css=''
+'@keyframes wfade{from{opacity:0}to{opacity:1}}'
+'@keyframes wrise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}'
+'@keyframes wring{0%{transform:scale(.5);opacity:.85}100%{transform:scale(3.4);opacity:0}}'
+'@keyframes wblink{0%,100%{opacity:1}50%{opacity:.55}}'
+'@media(prefers-reduced-motion:no-preference){'
+'body{animation:wfade .45s ease backwards}'
+'.hero h1,.hero .lede,.hero .btn{animation:wrise .8s cubic-bezier(.2,.7,.2,1) backwards}.hero .lede{animation-delay:.12s}.hero .btn{animation-delay:.24s}'
+'.hero .pic{animation:wrise 1s cubic-bezier(.2,.7,.2,1) .2s backwards}'
+'.wring{transform-box:fill-box;transform-origin:center;animation:wring 2.4s ease-out infinite}.wring.b{animation-delay:1.2s}'
+'.hero .pic .bay{animation:wblink 2.4s ease-in-out infinite}'
+'.wrev{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}.wrev.win{opacity:1;transform:none}'
+'.btn{transition:transform .18s ease,box-shadow .18s ease}.btn:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(212,0,111,.25)}'
+'.cards>div{transition:transform .25s ease,box-shadow .25s ease,opacity .7s ease}.cards>div.win:hover,.cards>div:not(.wrev):hover{transform:translateY(-4px);box-shadow:0 14px 30px rgba(15,24,29,.12)}'
+'}'
+'.wprog{position:absolute;left:0;bottom:0;height:3px;background:#d4006f;transition:width .9s ease;pointer-events:none}'
+'.wpart{position:absolute;right:18px;top:50%;transform:translateY(-50%);font-size:13px;font-weight:600;color:#5b6f7c;pointer-events:none;display:none}'
+'@media(min-width:1000px){.wpart{display:block}}'
+'.wprogbar{height:3px;background:#e6ebee}.wprogbar i{display:block;height:3px;width:0;background:#d4006f;transition:width .9s ease}'
+'.wdone{margin:18px 0;padding:16px 18px;border-radius:10px;background:#e8f6ee;border:1px solid #9fd3b4;color:#14532d;font-weight:600;animation:wrise .5s ease backwards}'
+'.wconf{position:fixed;top:-16px;width:9px;height:14px;z-index:99;pointer-events:none}'
+'.cert{box-shadow:0 20px 50px rgba(15,24,29,.14)}.wpdf{text-align:center;margin-top:10px}'
+'@media print{.cert{box-shadow:none}.wconf,.wprogbar,.wpdf{display:none!important}}'
+'.wpin .rows{display:block}'
+'.wstage{position:sticky;top:20px;height:calc(100vh - 40px);box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(28px,4vw,64px)}'
+'.wstage-art{position:relative;border:1px solid #d9e0e4;border-radius:12px;background:#fff;overflow:hidden}'
+'.wstage-art .art{position:absolute;inset:0;width:auto;height:auto;max-width:none;margin:0;display:grid;place-items:center;opacity:0;transition:opacity .5s ease;border:0;border-radius:0;aspect-ratio:auto;background:none}'
+'.wstage-art .art.on{opacity:1}.wstage-art .art svg{width:min(86%,560px);height:auto;max-height:86%}'
+'.wstage-list{align-self:start;border-bottom:1px solid #d9e0e4}'
+'.witem{border-top:1px solid #d9e0e4;overflow:hidden;max-height:70vh;transition:max-height .5s ease,opacity .4s ease}'
+'.witem.up{max-height:0;opacity:0;border-top-color:transparent}'
+'.witem h3{margin:0;padding:16px 0 8px;cursor:pointer;font-size:clamp(26px,4.4vh,38px);transition:font-size .3s ease,padding .3s ease}'
+'.witem.done h3{font-size:clamp(17px,2.6vh,20px);padding:9px 0}'
+'.wbody{overflow:hidden;max-height:0;opacity:0;transition:max-height .5s ease,opacity .4s ease}'
+'.witem.open .wbody{max-height:50vh;opacity:1;padding-bottom:16px}.wbody p{font-size:clamp(16px,2.4vh,19px);margin:0}';
var s=D.createElement('style');s.textContent=css;D.head.appendChild(s);
function safe(f){try{f()}catch(e){if(window.console)console.warn('wow',e)}}
function confetti(){if(RM||!D.body.animate)return;var cols=['#d4006f','#0f3460','#ff4fa3','#9fb2bd','#f2b705'];for(var i=0;i<70;i++){(function(i){var e=D.createElement('div');e.className='wconf';e.style.left=(Math.random()*100)+'vw';e.style.background=cols[i%cols.length];D.body.appendChild(e);var a=e.animate([{transform:'translateY(0) rotate(0deg)',opacity:1},{transform:'translateY('+(innerHeight+60)+'px) rotate('+(360+Math.random()*720)+'deg)',opacity:.9}],{duration:1800+Math.random()*1600,delay:Math.random()*500,easing:'cubic-bezier(.2,.6,.4,1)'});a.onfinish=function(){e.remove()};setTimeout(function(){e.remove()},4800)})(i)}}
safe(function(){if(page!=='services.html')return;if(!matchMedia('(min-width:760px)').matches)return;var rows=D.querySelector('main .rows');if(!rows)return;var st=[].slice.call(rows.querySelectorAll('.srow'));if(st.length<2)return;H.classList.add('wpin');var OFF=20,stage=D.createElement('div');stage.className='wstage';var arts=D.createElement('div');arts.className='wstage-art';var list=D.createElement('div');list.className='wstage-list';var items=[],A=[];st.forEach(function(r,i){var a=r.querySelector('.art'),d=r.lastElementChild;arts.appendChild(a);A.push(a);d.className='witem';var h=d.querySelector('h3'),b=D.createElement('div');b.className='wbody';while(h.nextSibling)b.appendChild(h.nextSibling);d.appendChild(b);list.appendChild(d);items.push(d);r.remove();h.addEventListener('click',function(){go(i)})});stage.appendChild(arts);stage.appendChild(list);rows.appendChild(stage);function seg(){return Math.round(innerHeight*.6)}function top(){return rows.getBoundingClientRect().top+scrollY-OFF}function size(){rows.style.height=(stage.offsetHeight+seg()*(items.length-1)+Math.round(innerHeight*.3))+'px'}function go(i){scrollTo({top:top()+i*seg()+4,behavior:'smooth'})}var cur=-1;function upd(){var i=Math.floor((scrollY-top())/seg());i=Math.max(0,Math.min(items.length-1,i));if(i===cur)return;cur=i;items.forEach(function(d,k){d.classList.toggle('done',k<i);d.classList.toggle('open',k===i);d.classList.toggle('up',k>i)});A.forEach(function(a,k){a.classList.toggle('on',k===i)})}size();upd();addEventListener('scroll',upd,{passive:true});addEventListener('resize',function(){size();cur=-1;upd()})});
safe(function(){var bay=D.querySelector('.hero .pic .bay');if(!bay||RM)return;var ns='http://www.w3.org/2000/svg';['','b'].forEach(function(c){var r=D.createElementNS(ns,'circle');r.setAttribute('cx','91');r.setAttribute('cy','171');r.setAttribute('r','16');r.setAttribute('fill','none');r.setAttribute('stroke','#ff4fa3');r.setAttribute('stroke-width','3');r.setAttribute('class','wring '+c);bay.parentNode.appendChild(r)})});
safe(function(){if(RM||!('IntersectionObserver' in window))return;var els=D.querySelectorAll('main .cards>div,main .rows>a,main .rows>div:not(.wstage),main .narrow,main .split>*');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('win');io.unobserve(e.target)}})},{threshold:.12});[].forEach.call(els,function(e){if(e.getBoundingClientRect().top<innerHeight*.92)return;e.classList.add('wrev');io.observe(e)})});
safe(function(){var order=['sop-av-07.html','sop-av-07-references.html','sop-av-07-tools.html','sop-av-07-procedure.html','sop-av-07-checklist.html','sop-av-07-quick-card.html','quiz.html'];var i=order.indexOf(page);if(i<0)return;var pct=((i+1)/order.length*100)+'%';var toc=D.querySelector('nav.toc');if(toc){var b=D.createElement('i');b.className='wprog';b.style.width='0';toc.appendChild(b);var t=D.createElement('span');t.className='wpart';t.textContent='Part '+(i+1)+' of '+order.length;toc.appendChild(t);setTimeout(function(){b.style.width=pct},80)}else{var site=D.querySelector('.site');if(!site)return;var w=D.createElement('div');w.className='wprogbar';w.title='Part '+(i+1)+' of '+order.length;var b2=D.createElement('i');w.appendChild(b2);site.parentNode.insertBefore(w,site.nextSibling);setTimeout(function(){b2.style.width=pct},80)}});
safe(function(){var ck=D.getElementById('ck');if(!ck)return;var msg=null;function chk(){var b=ck.querySelectorAll('button'),d=ck.querySelectorAll('button[aria-pressed="true"]').length;if(b.length&&d===b.length){if(!msg){msg=D.createElement('div');msg.className='wdone';msg.setAttribute('role','status');msg.textContent='All '+b.length+' items done. The task is ready for the journey log entry or maintenance release.';ck.parentNode.insertBefore(msg,ck.nextSibling);confetti()}}else if(msg){msg.remove();msg=null}}ck.addEventListener('click',function(){setTimeout(chk,0)});var r=D.getElementById('reset');if(r)r.addEventListener('click',function(){setTimeout(chk,0)})});
safe(function(){var app=D.getElementById('app');if(!app||!('MutationObserver' in window))return;new MutationObserver(function(){var c=app.querySelector('.cert');if(!c||c.getAttribute('data-w'))return;c.setAttribute('data-w','1');var row=c.querySelector('.row');if(row){var d=new Date(),p=function(n){return(n<10?'0':'')+n};var no='AV07-'+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+(1000+Math.floor(Math.random()*9000));var x=D.createElement('div'),b=D.createElement('b');b.textContent='Certificate no.';x.appendChild(b);x.appendChild(D.createTextNode(no));row.appendChild(x)}var acts=app.querySelector('.certacts'),pr=D.getElementById('pr');if(acts&&pr){var sv=D.createElement('button');sv.type='button';sv.className='btn line';sv.textContent='Save as PDF';sv.addEventListener('click',function(){window.print()});acts.insertBefore(sv,pr.nextSibling);var h=D.createElement('p');h.className='small noprint wpdf';h.textContent='To save a PDF, choose "Save as PDF" as the printer in the print window.';acts.parentNode.insertBefore(h,acts.nextSibling)}confetti()}).observe(app,{childList:true})});
})();

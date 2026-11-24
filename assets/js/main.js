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
var RB=[[1,1,'1×1',1.9],[2,2,'2×2',1.75],[3,1,'3×1',1.5],[1,0,'flat',1.15]],SZ=[[14,'Small (14 cm)'],[17,'Medium (17 cm)'],[20,'Large (20 cm)']],rp=0;
function rib(){var r=RB[rp],c=+$('rb-c').value,sz=SZ[+$('rb-s').value],rest=sz[0],maxw=rest*r[3],st=Math.max(0,(c-rest)/(maxw-rest));$('rb-cv').textContent=c+' cm';$('rb-sv').textContent=sz[1];
 var pos=Math.min(1,st),t,d;if(c<rest*1.02){t='Loose';d='The cuff barely stretches, so the sock may slide down.';}else if(st<=.7){t='Just right';d='Enough tension to stay up without digging in.';}else if(st<=1){t='Snug';d='Holding firmly. You may see light marks after a long day.';}else{t='Too tight';d='Past its comfortable stretch. Try a larger size or a wider rib.';}
 $('rb-m').style.left='calc('+(pos*100)+'% - 3px)';$('rb-t').textContent=t;$('rb-d').textContent=d;$('rb-pct').textContent='stretch '+Math.round(Math.max(0,(c-rest)/rest*100))+'%';
 var W=380*Math.min(1,.45+.55*Math.min(1.1,c/maxw)),x0=(400-W)/2,n=24,cw=W/n,s='';for(var i=0;i<n;i++){var k=r[0]+r[1],m=i%k,isK=r[1]===0||m<r[0],x=x0+i*cw;var h=isK?200:190,y=isK?30:35;var gap=isK?cw*.08:cw*.22;s+='<rect class="col" x="'+(x+gap)+'" y="'+y+'" width="'+(cw-2*gap)+'" height="'+h+'" rx="'+(cw/2)+'" fill="'+(isK?'#FF6B4A':'#C9472E')+'" stroke="#1E2D5A" stroke-width="2"/>';
  for(var j=0;j<6;j++){s+='<path d="M'+(x+gap+2)+' '+(y+18+j*32)+'q'+((cw-2*gap)/2-2)+' 10 '+(cw-2*gap-4)+' 0" stroke="#FFF6EA" stroke-width="2" fill="none" opacity="'+(isK?.9:.4)+'"/>';}}$('rb-svg').innerHTML=s;}
if($('rb-c')){['rb-c','rb-s'].forEach(function(i){$(i).addEventListener('input',rib);});var pb=[].slice.call(document.querySelectorAll('#rb-p button'));pb.forEach(function(b){b.setAttribute('aria-pressed',b.classList.contains('on'));b.addEventListener('click',function(){rp=+b.dataset.v;pb.forEach(function(o){o.classList.toggle('on',o===b);o.setAttribute('aria-pressed',o===b);});rib();});});rib();}
var F=[['Cotton','#FF6B4A',[2,2,1,4,1]],['Merino','#FFC94A',[5,3,2,4,4]],['Nylon','#7FD1B9',[1,5,2,2,3]],['Elastane','#B9A7F2',[0,2,5,1,2]]],K=['Warmth','Durability','Stretch','Breathable'],V=[75,0,22,3];
function bl(){var sk='',a=0;F.forEach(function(f,i){sk+=f[1]+' '+a+'% '+(a+V[i])+'%,';a+=V[i];});$('bl-sk').style.background='conic-gradient('+sk.slice(0,-1)+')';
 $('bl-lg').innerHTML=F.map(function(f,i){return '<span><i style="background:'+f[1]+'"></i>'+f[0]+' '+V[i]+'%</span>';}).join('');F.forEach(function(f,i){$('bl-v'+i).value=V[i];$('bl-o'+i).textContent=V[i]+'%';});
 var sc=[0,1,2,3].map(function(k){var s=0;F.forEach(function(f,i){s+=f[2][k]*V[i]/100;});if(k===2)s=Math.min(5,s+V[3]/3);if(k===1)s=Math.min(5,s+(V[2]>15?.6:0));return Math.max(1,Math.min(5,Math.round(s)));});
 $('bl-st').innerHTML=K.map(function(k,i){return '<div><dt>'+k+'</dt><dd aria-label="'+sc[i]+' out of 5">'+'●'.repeat(sc[i])+'<span style="opacity:.25">'+'●'.repeat(5-sc[i])+'</span></dd></div>';}).join('');
 var n=[];if(V[2]<10)n.push('Add some nylon so heels and toes last longer.');if(V[3]<2)n.push('A little elastane (2–5%) keeps the cuff up.');if(V[3]>8)n.push('That is a lot of elastane; the sock may feel tight and hot.');if(V[1]>=50)n.push('Merino-rich: warm, odour-resistant and great for hiking.');if(V[0]>=70)n.push('Cotton-rich: soft and breathable for everyday wear.');$('bl-n').textContent=n.join(' ')||'A balanced everyday blend.';}
function setv(i,val){val=Math.max(0,Math.min(100,val));var rest=100-val,others=[0,1,2,3].filter(function(k){return k!==i;}),sum=others.reduce(function(s,k){return s+V[k];},0);V[i]=val;if(sum===0){others.forEach(function(k,j){V[k]=j===0?rest:0;});}else{var acc=0;others.forEach(function(k,j){if(j===others.length-1){V[k]=rest-acc;}else{V[k]=Math.round(V[k]/sum*rest);acc+=V[k];}});}bl();}
if($('bl-sl')){$('bl-sl').innerHTML=F.map(function(f,i){return '<label for="bl-v'+i+'"><span>'+f[0]+'</span><input type="range" id="bl-v'+i+'" min="0" max="100" style="accent-color:'+f[1]+'"><output id="bl-o'+i+'"></output></label>';}).join('');F.forEach(function(f,i){$('bl-v'+i).addEventListener('input',function(){setv(i,+this.value);});});
 [].forEach.call(document.querySelectorAll('.rk-presets button'),function(b){b.addEventListener('click',function(){V=b.dataset.p.split(',').map(Number);bl();});});bl();}
})();

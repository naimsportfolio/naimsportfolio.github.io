(function(){
var d=document,r=d.documentElement;r.classList.add("js");
var nav=d.getElementById("nav");
d.getElementById("menu").onclick=function(){nav.classList.toggle("open")};
nav.addEventListener("click",function(e){if(e.target.tagName==="A")nav.classList.remove("open")});
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});
d.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
var co=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;co.unobserve(x.target);
 var el=x.target,n=+el.dataset.n,s=el.dataset.s||"",st=null;
 (function step(ts){st=st||ts;var p=Math.min((ts-st)/1200,1);el.textContent=Math.round(n*p)+s;if(p<1)requestAnimationFrame(step)})(performance.now())})},{threshold:.6});
d.querySelectorAll("[data-n]").forEach(function(el){co.observe(el)});
function ic(n){return '<svg class="i" aria-hidden="true"><use href="#i-'+n+'"/></svg>'}
['globe','terminal','activity','layers','shield','server','router','network','wifi'].forEach(function(n,i){var e=d.querySelectorAll('.eyebrow')[i];if(e)e.insertAdjacentHTML('afterbegin',ic(n))});
['network','layers','shield'].forEach(function(n,i){var e=d.querySelectorAll('.stat')[i];if(e)e.insertAdjacentHTML('afterbegin',ic(n))});
d.querySelectorAll('.proj').forEach(function(p){
 var b='';
 [['demo','Live Demo','globe'],['github','GitHub','github']].forEach(function(k){
  var u=p.dataset[k[0]];
  if(u&&/^https?:\/\/[^\s"<>]+$/i.test(u))b+='<a class="btn'+(k[0]==='demo'?' p':'')+'" href="'+u+'" target="_blank" rel="noopener">'+ic(k[2])+k[1]+'</a>'});
 if(b)p.insertAdjacentHTML('beforeend','<div class="pact">'+b+'</div>')});
(function(){
var c=d.getElementById('net'),x=c.getContext('2d'),W,H,N=[],P=[],mx=-999,my=-999,col='#4cd4ff',run=!matchMedia('(prefers-reduced-motion:reduce)').matches;
function rgb(){col=getComputedStyle(r).getPropertyValue('--acc').trim()||col}
function size(){var dp=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*dp;c.height=H*dp;x.setTransform(dp,0,0,dp,0,0);
 var n=Math.min(70,Math.round(W*H/22000));N=[];for(var i=0;i<n;i++)N.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()<.15?3.2:1.8});if(!run)draw()}
addEventListener('resize',size);
addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY},{passive:true});
function draw(){
 x.clearRect(0,0,W,H);var L=140;
 for(var i=0;i<N.length;i++){var a=N[i];
  if(run){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
   var dx=a.x-mx,dy=a.y-my,dd=dx*dx+dy*dy;if(dd<14400&&dd>1){var s=Math.sqrt(dd);a.x+=dx/s*.6;a.y+=dy/s*.6}}
  for(var j=i+1;j<N.length;j++){var b=N[j],ex=a.x-b.x,ey=a.y-b.y,q=ex*ex+ey*ey;
   if(q<L*L){x.globalAlpha=(1-Math.sqrt(q)/L)*.5;x.strokeStyle=col;x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();
    if(run&&Math.random()<.0009&&P.length<14)P.push({a:a,b:b,t:0})}}
  x.globalAlpha=.9;x.fillStyle=col;x.beginPath();x.arc(a.x,a.y,a.r,0,6.283);x.fill()}
 for(var k=P.length-1;k>=0;k--){var p=P[k];p.t+=.012;if(p.t>=1){P.splice(k,1);continue}
  var px=p.a.x+(p.b.x-p.a.x)*p.t,py=p.a.y+(p.b.y-p.a.y)*p.t;
  x.globalAlpha=1;x.shadowBlur=12;x.shadowColor=col;x.beginPath();x.arc(px,py,2.6,0,6.283);x.fill();x.shadowBlur=0}
 x.globalAlpha=1}
var f=0;function loop(){if(!d.hidden){if(++f%90===0)rgb();draw()}requestAnimationFrame(loop)}
rgb();size();if(run)loop();
})();
// ===== TYPING LINES: edit the sentences in W =====
(function(){
var W=['I am a Support Engineer.','MikroTik Certified: MTCNA · MTCRE · MTCSE.','I have learned CCNA.','I troubleshoot network issues.','Building reliable networks.'];
var el=d.getElementById('tw');if(!el)return;
if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=W[0];return}
var i=0,j=0,del=false;
function tick(){
 var w=W[i],ms;
 if(!del){j++;el.textContent=w.slice(0,j);ms=75;if(j===w.length){del=true;ms=1600}}
 else{j--;el.textContent=w.slice(0,j);ms=35;if(j===0){del=false;i=(i+1)%W.length;ms=350}}
 setTimeout(tick,ms)}
el.textContent='';tick();
})();
// ===== PROFILE PHOTO: save your photo as assets/images/photo.jpg (.jpeg, .png or .webp also work) =====
(function(){
var box=d.querySelector('.photo');if(!box)return;
var ex=['jpg','jpeg','png','webp'],i=0;
function next(){
 if(i>=ex.length)return;
 var t=new Image();
 t.onload=function(){var ph=box.querySelector('.mono');if(ph)ph.remove();t.alt=d.querySelector('h1').textContent;box.insertBefore(t,box.firstChild)};
 t.onerror=next;
 t.src='assets/images/photo.'+ex[i++];
}
next();
})();
// ===== CERTIFICATE PREVIEW =====
(function(){
var lb=d.getElementById('lb');if(!lb)return;
var im=d.getElementById('lbi'),cp=d.getElementById('lbm'),last=null;
function close(){lb.hidden=true;r.style.overflow='';im.removeAttribute('src');if(last)last.focus()}
d.querySelectorAll('.ccard[data-cert]').forEach(function(c){
 var btn=c.querySelector('[data-pv]'),name=c.querySelector('h3').textContent,t=new Image();
 t.onload=function(){var b=c.querySelector('.badge');b.textContent='';t.alt=name;b.appendChild(t);b.style.cursor='pointer';b.onclick=function(){btn.click()}};
 t.src=c.dataset.cert;
 btn.addEventListener('click',function(){
  last=btn;im.hidden=false;cp.textContent='';im.alt=name;
  im.onload=function(){cp.textContent=name};
  im.onerror=function(){im.hidden=true;cp.textContent='Certificate image not found: '+c.dataset.cert};
  im.src=c.dataset.cert;lb.hidden=false;r.style.overflow='hidden';lb.querySelector('.lbc').focus()})});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.closest('.lbc'))close()});
addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close()});
})();
// ===== CHARTS START: edit the numbers in G to match your profile (values 0-100) =====
(function(){
var G={
 radar:{labels:['Routing','Switching','Access / PON','Monitoring','Troubleshooting','Security'],values:[70,65,85,60,80,50]},
 bars:[['Tool one',85],['Tool two',75],['Tool three',65],['Tool four',55],['Tool five',45]],
 growth:{years:['2022','2023','2024','2025','2026'],series:[{name:'Technical depth',v:[20,35,55,70,82]},{name:'Hands-on projects',v:[10,25,45,60,75]}]},
 mix:[['Operations',40],['Troubleshooting',30],['Configuration',20],['Learning',10]]
};
var C=['#4cd4ff','#5b8cff','#2fd37c','#f5c542','#8d97a6'];
function put(id,h){var e=d.getElementById(id);if(e)e.innerHTML=h}
function P(a){return a[0].toFixed(1)+','+a[1].toFixed(1)}
(function(){
 var L=G.radar.labels,V=G.radar.values,n=L.length,cx=220,cy=165,R=105,h='';
 function pt(i,k){var a=-Math.PI/2+i*2*Math.PI/n;return [cx+Math.cos(a)*R*k,cy+Math.sin(a)*R*k]}
 [25,50,75,100].forEach(function(k){
  h+='<polygon class="gl" points="'+L.map(function(_,i){return P(pt(i,k/100))}).join(' ')+'"/>';
  h+='<text class="gt" x="'+(cx+4)+'" y="'+(cy-R*k/100-3)+'">'+k+'</text>'});
 L.forEach(function(t,i){var p=pt(i,1),q=pt(i,1.2),an=q[0]<cx-5?'end':(q[0]>cx+5?'start':'middle');
  h+='<line class="gl ax" data-i="'+i+'" x1="'+cx+'" y1="'+cy+'" x2="'+p[0].toFixed(1)+'" y2="'+p[1].toFixed(1)+'"/><text class="gt rl" data-i="'+i+'" text-anchor="'+an+'" x="'+q[0].toFixed(1)+'" y="'+(q[1]+3).toFixed(1)+'">'+t+'</text>'});
 h+='<g class="rg"><polygon class="rp" points="'+V.map(function(v,i){return P(pt(i,v/100))}).join(' ')+'"/>';
 V.forEach(function(v,i){var p=pt(i,v/100);h+='<circle class="pt" data-i="'+i+'" cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="3.5" fill="#4cd4ff"/><text class="gt pvl" data-i="'+i+'" x="'+p[0].toFixed(1)+'" y="'+(p[1]-12).toFixed(1)+'" text-anchor="middle">'+v+'</text><circle class="hit" data-i="'+i+'" cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="16"/>'});
 put('g1','<svg viewBox="0 0 440 330" role="img" aria-label="Competency radar chart">'+h+'</g></svg>');
 var b1=d.getElementById('g1');
 if(b1){
  var on1=function(i){b1.classList.add('hv');b1.querySelectorAll('[data-i]').forEach(function(e){e.classList.toggle('on',e.getAttribute('data-i')===i)})};
  var off1=function(){b1.classList.remove('hv');b1.querySelectorAll('.on').forEach(function(e){e.classList.remove('on')})};
  b1.querySelectorAll('.hit,.rl').forEach(function(e){var i=e.getAttribute('data-i');e.addEventListener('pointerenter',function(){on1(i)});e.addEventListener('pointerleave',off1)});
 }
})();
(function(){
 var b='';
 G.bars.forEach(function(r,i){b+='<div class="brow"><span>'+r[0]+'</span><div class="btr"><i class="bfl" style="--w:'+r[1]+'%;transition-delay:'+(i*.12)+'s"></i></div><b class="bv">'+r[1]+'</b></div>'});
 b+='<div class="bax mono"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>';
 put('g2',b);
})();
(function(){
 var Y=G.growth.years,S=G.growth.series,x0=50,x1=500,t=24,b=250,h='';
 function X(i){return x0+i*(x1-x0)/(Y.length-1)}
 function V(v){return b-v/100*(b-t)}
 h+='<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4cd4ff" stop-opacity=".3"/><stop offset="1" stop-color="#4cd4ff" stop-opacity="0"/></linearGradient></defs>';
 [0,25,50,75,100].forEach(function(k){h+='<line class="gl" x1="'+x0+'" x2="'+x1+'" y1="'+V(k)+'" y2="'+V(k)+'"/><text class="gt" x="'+(x0-8)+'" y="'+(V(k)+3)+'" text-anchor="end">'+k+'</text>'});
 Y.forEach(function(y,i){h+='<text class="gt" x="'+X(i)+'" y="272" text-anchor="middle">'+y+'</text>'});
 h+='<line class="ch" x1="0" x2="0" y1="'+t+'" y2="'+b+'"/>';
 S.forEach(function(s,si){
  var p=s.v.map(function(v,i){return (i?'L':'M')+X(i).toFixed(1)+','+V(v).toFixed(1)}).join(' ');
  if(si===0)h+='<path class="area" d="'+p+' L'+x1+','+b+' L'+x0+','+b+' Z" fill="url(#ga)"/>';
  h+='<path class="ln" data-s="'+si+'" pathLength="1" d="'+p+'" stroke="'+C[si]+'" style="transition-delay:'+(si*.3)+'s,0s"/>';
  h+='<g class="area">'+s.v.map(function(v,i){return '<circle class="dp" data-i="'+i+'" data-s="'+si+'" cx="'+X(i).toFixed(1)+'" cy="'+V(v).toFixed(1)+'" r="3.2" fill="'+C[si]+'" stroke="#10141b" stroke-width="1.5"/>'}).join('')+'</g>'});
 put('g3','<svg viewBox="0 0 520 285" role="img" aria-label="Growth trajectory line chart">'+h+'</svg><div class="lgd2 mono">'+S.map(function(s,i){return '<span data-s="'+i+'"><i style="background:'+C[i]+'"></i>'+s.name+'</span>'}).join('')+'</div><div class="tip"></div>');
 var b3=d.getElementById('g3');
 if(b3){
  var sv=b3.querySelector('svg'),tp=b3.querySelector('.tip'),ch=b3.querySelector('.ch'),dps=b3.querySelectorAll('.dp');
  var mv=function(e){
   var r=sv.getBoundingClientRect(),i=Math.round(((e.clientX-r.left)/r.width*520-x0)/(x1-x0)*(Y.length-1));
   i=Math.max(0,Math.min(Y.length-1,i));
   ch.setAttribute('x1',X(i));ch.setAttribute('x2',X(i));b3.classList.add('hv');
   dps.forEach(function(c){c.classList.toggle('on',c.getAttribute('data-i')===String(i))});
   tp.innerHTML='<b>'+Y[i]+'</b>'+S.map(function(s,k){return '<span><i style="background:'+C[k]+'"></i>'+s.name+'<em>'+s.v[i]+'</em></span>'}).join('');
   tp.style.left=(X(i)/520*r.width)+'px';tp.classList.toggle('fl',X(i)>x0+(x1-x0)*.6);tp.classList.add('show');
  };
  var lv=function(){b3.classList.remove('hv');dps.forEach(function(c){c.classList.remove('on')});tp.classList.remove('show')};
  sv.addEventListener('pointermove',mv);sv.addEventListener('pointerdown',mv);sv.addEventListener('pointerleave',lv);
  b3.querySelectorAll('.lgd2 [data-s]').forEach(function(el){
   var k=el.getAttribute('data-s');
   el.addEventListener('pointerenter',function(){b3.classList.add('sh');b3.querySelectorAll('[data-s]').forEach(function(e){e.classList.toggle('on',e.getAttribute('data-s')===k)})});
   el.addEventListener('pointerleave',function(){b3.classList.remove('sh');b3.querySelectorAll('.on').forEach(function(e){e.classList.remove('on')})});
  });
 }
})();
(function(){
 var m=G.mix,cum=0,h='<circle cx="130" cy="130" r="80" fill="none" style="stroke:var(--line)" stroke-width="26" opacity=".5"/>';
 m.forEach(function(s,i){
  h+='<circle class="seg" data-i="'+i+'" cx="130" cy="130" r="80" pathLength="100" transform="rotate(-90 130 130)" stroke="'+C[i%C.length]+'" style="--d:'+(s[1]-1)+' '+(101-s[1])+';stroke-dashoffset:'+(-cum)+';transition-delay:'+(i*.15)+'s,0s,0s"/>';cum+=s[1]});
 h+='<text class="dbig" id="dv" x="130" y="136" text-anchor="middle">100%</text><text class="gt" id="dl" x="130" y="156" text-anchor="middle">FOCUS SPLIT</text>';
 put('g4','<div class="dn"><svg viewBox="0 0 260 260" role="img" aria-label="Operational focus donut chart">'+h+'</svg><ul class="lgd">'+m.map(function(s,i){return '<li data-i="'+i+'"><i style="background:'+C[i%C.length]+'"></i>'+s[0]+'<b>'+s[1]+'%</b></li>'}).join('')+'</ul></div>');
 var box=d.getElementById('g4');
 if(box){
  var dv=d.getElementById('dv'),dl=d.getElementById('dl');
  var on=function(i){box.classList.add('hv');box.querySelectorAll('[data-i]').forEach(function(e){e.classList.toggle('on',e.getAttribute('data-i')===i)});dv.textContent=m[i][1]+'%';dl.textContent=m[i][0].toUpperCase()};
  var off=function(){box.classList.remove('hv');box.querySelectorAll('.on').forEach(function(e){e.classList.remove('on')});dv.textContent='100%';dl.textContent='FOCUS SPLIT'};
  box.querySelectorAll('[data-i]').forEach(function(e){var i=e.getAttribute('data-i');e.addEventListener('pointerenter',function(){on(i)});e.addEventListener('pointerleave',off)});
 }
})();
})();
// ===== CHARTS END =====
(function(){
var sec=d.getElementById('live');if(!sec)return;
function $(i){return d.getElementById(i)}
var cv=$('pc'),cx=cv.getContext('2d'),lg=$('pl'),H=[],L=[],seq=0,tm=null,bad=0,okAny=false,host=location.hostname||'localhost';
function qual(ms){return ms<50?['Excellent','#2fd37c']:ms<100?['Good','#9be15d']:ms<200?['Fair','#f5c542']:['Poor','#ff6b6b']}
function status(t,c){$('pt').textContent=t;sec.querySelector('.dot').style.background=c}
function cs(n){return getComputedStyle(r).getPropertyValue(n).trim()}
function plot(){
 var dp=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;cv.width=w*dp;cv.height=h*dp;cx.setTransform(dp,0,0,dp,0,0);
 var acc=cs('--acc'),ln=cs('--line');cx.clearRect(0,0,w,h);cx.strokeStyle=ln;cx.lineWidth=1;
 for(var g=1;g<4;g++){cx.beginPath();cx.moveTo(0,h*g/4);cx.lineTo(w,h*g/4);cx.stroke()}
 var v=H.filter(function(x){return x!==null}),mx=Math.max(60,Math.max.apply(null,v.concat([0]))*1.2);
 function X(i){return 5+(i+40-H.length)*(w-10)/39}
 function Y(m){return h-8-(m/mx)*(h-16)}
 cx.strokeStyle=acc;cx.lineWidth=2;cx.beginPath();var pen=false;
 H.forEach(function(m,i){if(m===null){pen=false;return}if(pen)cx.lineTo(X(i),Y(m));else{cx.moveTo(X(i),Y(m));pen=true}});cx.stroke();
 H.forEach(function(m,i){if(m===null){cx.fillStyle='#ff6b6b';cx.fillRect(X(i)-1,0,2,h)}else if(i===H.length-1){cx.fillStyle=acc;cx.beginPath();cx.arc(X(i),Y(m),4,0,6.283);cx.fill()}});
 cx.fillStyle=cs('--mute');cx.font='11px '+cs('--mono');cx.fillText(Math.round(mx)+' ms',8,14);
}
function info(){
 var c=navigator.connection,p=['Host: '+host,navigator.onLine?'Online':'Offline'];
 if(c){if(c.effectiveType)p.push('Type: '+c.effectiveType);if(c.downlink)p.push('Downlink: '+c.downlink+' Mbps');if(c.rtt!=null)p.push('Browser RTT: '+c.rtt+' ms')}
 $('pi').innerHTML=p.map(function(x){return '<span>'+x+'</span>'}).join('');
}
function rec(ms){
 seq++;H.push(ms);if(H.length>40)H.shift();
 var v=H.filter(function(x){return x!==null}),n=H.length,lost=n-v.length,avg=0,j=0,i;
 for(i=0;i<v.length;i++)avg+=v[i];avg=v.length?avg/v.length:0;
 for(i=1;i<v.length;i++)j+=Math.abs(v[i]-v[i-1]);j=v.length>1?j/(v.length-1):0;
 function f(x){return v.length?x.toFixed(1):'--'}
 $('pmin').textContent=f(Math.min.apply(null,v));$('pavg').textContent=f(avg);$('pmax').textContent=f(Math.max.apply(null,v));$('pjit').textContent=f(j);$('ploss').textContent=Math.round(lost/n*100)+'%';
 if(ms===null){bad++;L.push('Request timeout for seq='+seq);
  if(!okAny&&bad>=3){$('pv').textContent='--';status('Cannot reach server','#ff6b6b')}else if(okAny)status('Packet lost','#ff6b6b')}
 else{bad=0;okAny=true;var q=qual(ms);$('pv').textContent=ms.toFixed(0);status(q[0],q[1]);L.push('64 bytes from '+host+': seq='+seq+' time=<b>'+ms.toFixed(1)+' ms</b>')}
 while(L.length>4)L.shift();lg.innerHTML=L.join('\n');info();plot();
}
var PU=location.href.split('#')[0].split('?')[0]+'?ping=1';
function ttfb(t0){var e=performance.getEntriesByName(PU).pop(),m=performance.now()-t0;try{performance.clearResourceTimings()}catch(x){}return e&&e.responseStart>e.requestStart?e.responseStart-e.requestStart:m}
function ping(){
 if(d.hidden)return;
 if(!navigator.onLine){rec(null);status('Offline','#ff6b6b');return}
 var ctl=new AbortController(),to=setTimeout(function(){ctl.abort()},4000),t0=performance.now();
 fetch(PU,{method:'HEAD',cache:'no-store',signal:ctl.signal}).then(function(){clearTimeout(to);rec(ttfb(t0))},function(){clearTimeout(to);rec(null)});
}
function start(){
 if(tm)return;tm=-1;
 fetch(PU,{method:'HEAD',cache:'no-store'}).catch(function(){}).then(function(){if(tm===null)return;ping();tm=setInterval(ping,2000)});
}
function stop(){clearInterval(tm);tm=null}
info();plot();
if(location.protocol==='file:'){status('Open through a web server to measure','#f5c542');return}
status('Measuring…','#f5c542');
addEventListener('offline',function(){status('Offline','#ff6b6b');info()});
addEventListener('online',function(){info()});
new IntersectionObserver(function(es){if(es[0].isIntersecting)start();else stop()},{threshold:.1}).observe(sec);
})();
var bar=d.getElementById("bar"),links=[].slice.call(d.querySelectorAll("nav a")),secs=links.map(function(a){return d.querySelector(a.getAttribute("href"))});
addEventListener("scroll",function(){
 var h=r.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+"%";
 var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<140)cur=i});
 links.forEach(function(a,i){a.classList.toggle("on",i===cur)})},{passive:true});
var mail=d.getElementById("mail").textContent;
d.getElementById("copy").onclick=function(){var b=this;
 (navigator.clipboard?navigator.clipboard.writeText(mail):Promise.reject()).then(function(){b.textContent="Copied"},function(){b.textContent="Select it"});
 setTimeout(function(){b.textContent="Copy"},1600)};
d.getElementById("f").onsubmit=function(e){e.preventDefault();
 var s=d.getElementById("s").value||"Portfolio message",
 body="Name: "+d.getElementById("n").value+"\nEmail: "+d.getElementById("e").value+"\n\n"+d.getElementById("m").value;
 d.getElementById("ok").textContent="Opening your email app…";
 location.href="mailto:"+mail+"?subject="+encodeURIComponent(s)+"&body="+encodeURIComponent(body)};
})();

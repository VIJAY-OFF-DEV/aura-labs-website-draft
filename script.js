/* AURA LABS | script.js */
(function(){
"use strict";
var snap = document.getElementById('snap');
var slides = [].slice.call(document.querySelectorAll('.slide'));
var links = [].slice.call(document.querySelectorAll('nav a'));
var dots = [].slice.call(document.querySelectorAll('.dot'));
var bar = document.getElementById('progress');
var pill = document.getElementById('pill');
var sweep = document.getElementById('sweep');
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
var active = 0;
var ticking = false;
var boost = 0;
var prog = 0;
/* TECHNOLOGY CUBES */
var tech = [
['Py','Python','#4b8bbe'],
['JS','JavaScript','#facc15'],
['Ag','AI Agents','#ff9a4d'],
['WB','Web Dev','#34d399'],
['AI','AI & ML','#ff9a4d'],
['Ds','Data','#38bdf8'],
['LL','LLMs','#ffc08a'],
['AU','Automation','#ffb36b']
];
var orb = document.getElementById('orbit');
tech.forEach(function(t,i){
var c = document.createElement('div');
c.className = 'cube';
c.style.setProperty('--a',(i*45)+'deg');
c.style.setProperty('--c',t[2]);


var icon = document.createElement('i');
var title = document.createElement('b');
var label = document.createElement('span');
title.textContent = t[0];
label.textContent = t[1];
icon.appendChild(title);
icon.appendChild(label);
c.appendChild(icon);
orb.appendChild(c);
});
/* TIMELINE */
var ap = document.getElementById('arcp');
var arc = document.getElementById('arc');
var L = ap.getTotalLength();
var ns = 'http://www.w3.org/2000/svg';
[.1,.37,.64,.93].forEach(function(f,k){
var p = ap.getPointAtLength(L*f);
var t = document.createElementNS(ns,'text');
t.setAttribute('x',p.x);
t.setAttribute('y',p.y-22);
t.setAttribute('text-anchor','middle');
t.style.setProperty('--k',k);
t.textContent = ['DISCOVER','RESEARCH','BUILD','EVOLVE'][k];
arc.appendChild(t);
var d = document.createElementNS(ns,'circle');
d.setAttribute('cx',p.x);
d.setAttribute('cy',p.y);
d.setAttribute('r',k==3?9:5);
d.style.setProperty('--k',k);
arc.appendChild(d);
});


/* LOADING SCREEN */
function ready(){
document.body.classList.add('ready');
}
addEventListener('load',function(){
requestAnimationFrame(ready);
});
setTimeout(ready,1800);
/* NAVIGATION */
function movePill(){
var a = links[active];
if(!a) return;
pill.style.width = a.offsetWidth+'px';
pill.style.transform = 'translateX('+a.offsetLeft+'px)';
}
function setActive(i){
if(i===active && slides[i].classList.contains('on')) return;
var changed = i!==active;
active = i;
slides.forEach(function(s,n){
s.classList.toggle('on',n===i);
});
links.forEach(function(l,n){
l.classList.toggle('active',n===i);
});
dots.forEach(function(d,n){
d.classList.toggle('active',n===i);
});
movePill();
if(changed && !reduce){


boost = 1;
sweep.classList.remove('go');
void sweep.offsetWidth;
sweep.classList.add('go');
}
}
/* SCROLL OPTIMIZATION */
function frame(){
ticking = false;
var vh = snap.clientHeight;
var top = snap.scrollTop;
var max = snap.scrollHeight-vh;
var desk = innerWidth>750;
var best = 0;
var bd = 9;
prog = max>0 ? top/max : 0;
bar.style.transform = 'scaleX('+prog+')';
slides.forEach(function(s,i){
var d = (s.offsetTop-top)/vh;
var ad = Math.abs(d);
if(ad<bd){
bd=ad;
best=i;
}
if(ad>1.2 || reduce || !desk) return;
var inn = s.querySelector('.inner');
if(!inn) return;


inn.style.opacity = Math.max(0,1-ad*1.15);
inn.style.transform =
'translate3d(0,'+(d*-70)+'px,0) scale('+(1-ad*.07)+')';
});
setActive(best);
}
function req(){
if(!ticking){
ticking = true;
requestAnimationFrame(frame);
}
}
snap.addEventListener('scroll',req,{passive:true});
addEventListener('resize',function(){
movePill();
sizeFx();
req();
startAnimation();
});
/* SECTION NAVIGATION */
function go(i){
if(i<0 || i>=slides.length) return;
slides[i].scrollIntoView({
behavior:reduce?'auto':'smooth',
block:'start'
});
}
document.querySelectorAll('[data-go]').forEach(function(el){


el.addEventListener('click',function(e){
e.preventDefault();
go(+el.dataset.go);
});
});
/* KEYBOARD */
addEventListener('keydown',function(e){
var target=e.target;
if(target && (target.isContentEditable || /INPUT|TEXTAREA|SELECT|BUTTON|A/.test(target.tagName))) return;
if(e.altKey || e.ctrlKey || e.metaKey) return;
if(e.key==='ArrowDown' || e.key==='PageDown'){
e.preventDefault();
go(Math.min(active+1,slides.length-1));
}
if(e.key==='ArrowUp' || e.key==='PageUp'){
e.preventDefault();
go(Math.max(active-1,0));
}
});
/* POINTER PARALLAX */
if(!reduce && matchMedia('(hover:hover)').matches){
var pointerTick = false;
var pointerX = 0;
var pointerY = 0;
addEventListener('mousemove',function(e){
pointerX = e.clientX/innerWidth*2-1;
pointerY = e.clientY/innerHeight*2-1;
if(pointerTick) return;
pointerTick = true;
requestAnimationFrame(function(){


var x = pointerX.toFixed(3);
var y = pointerY.toFixed(3);
[
document.getElementById('hero'),
document.getElementById('uni')
].forEach(function(el){
el.style.setProperty('--mx',x);
el.style.setProperty('--my',y);
});
pointerTick = false;
});
},{passive:true});
}

/* UNIVERSE: drag, swipe, wheel, keys, buttons (left <-> right) */
var uniEl=document.getElementById('uni');
var cubeIcons=[].slice.call(document.querySelectorAll('.cube i'));
var rot=0,vel=reduce?0:.12,dragging=false,lastX=0,uniRaf=0;
function paintOrbit(){
orb.style.transform='rotateY('+rot+'deg)';
for(var k=0;k<cubeIcons.length;k++){cubeIcons[k].style.transform='rotateY('+(-(k*45)-rot)+'deg)';}
}
function uniLoop(){
uniRaf=0;
if(!dragging){
rot+=vel;
var rest=reduce?0:.12*(vel<0?-1:1);
vel+=(rest-vel)*.04;
}
paintOrbit();
if(active===5||dragging) uniRaf=requestAnimationFrame(uniLoop);
}
function kickUni(){if(!uniRaf) uniRaf=requestAnimationFrame(uniLoop);}
paintOrbit();
uniEl.addEventListener('pointerdown',function(e){
if(e.target.closest('.uni-btn')) return;
dragging=true;lastX=e.clientX;uniEl.classList.add('drag');
try{uniEl.setPointerCapture(e.pointerId);}catch(x){}
kickUni();
});
uniEl.addEventListener('pointermove',function(e){
if(!dragging) return;
var dx=e.clientX-lastX;lastX=e.clientX;
rot+=dx*.35;vel=dx*.35;
});
function endDrag(){dragging=false;uniEl.classList.remove('drag');kickUni();}
uniEl.addEventListener('pointerup',endDrag);
uniEl.addEventListener('pointercancel',endDrag);
uniEl.addEventListener('wheel',function(e){
if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){
e.preventDefault();
rot-=e.deltaX*.2;vel=-e.deltaX*.05;kickUni();
}
},{passive:false});
function nudge(dir){vel=dir*6;kickUni();}
document.getElementById('uniPrev').addEventListener('click',function(){nudge(1);});
document.getElementById('uniNext').addEventListener('click',function(){nudge(-1);});
addEventListener('keydown',function(e){
if(active!==5||e.altKey||e.ctrlKey||e.metaKey) return;
if(e.key==='ArrowLeft'){e.preventDefault();nudge(1);}
if(e.key==='ArrowRight'){e.preventDefault();nudge(-1);}
});
snap.addEventListener('scroll',function(){if(active===5) kickUni();},{passive:true});
/* COPY EMAIL */
var cb = document.getElementById('copyBtn');
cb.addEventListener('click',function(){
var done = function(){
cb.textContent='Copied';
cb.classList.add('done');
setTimeout(function(){
cb.textContent='Copy email';
cb.classList.remove('done');
},2000);
};
if(navigator.clipboard && navigator.clipboard.writeText){
navigator.clipboard.writeText('auralab.off@gmail.com').then(done).catch(fallbackCopy);
}else{
fallbackCopy();
}
function fallbackCopy(){
var field=document.createElement('textarea');
field.value='auralab.off@gmail.com';
field.setAttribute('readonly','');
field.style.position='fixed';
field.style.opacity='0';
document.body.appendChild(field);
field.select();
try{if(document.execCommand('copy')) done(); else cb.textContent='Copy manually';}
catch(err){cb.textContent='Copy manually';}
document.body.removeChild(field);
}
});
/* PARTICLES */
var cv = document.getElementById('fx');
var cx = cv.getContext('2d');
var W,H;
var dpr = Math.min(devicePixelRatio||1, innerWidth<750 ? 1 : 1.35);
var P = [];
function sizeFx(){
W = innerWidth;
H = innerHeight;
cv.width = W*dpr;
cv.height = H*dpr;
cx.setTransform(dpr,0,0,dpr,0,0);
}
sizeFx();
var particleCount = innerWidth<750 ? 0 : 24;
for(var n=0;n<particleCount;n++){
P.push({
x:Math.random(),
y:Math.random(),
r:Math.random()*2+.4,
v:Math.random()*.0004+.00008,
a:Math.random()*.7+.2,
p:Math.random()*6


});
}
/* OPTIMIZED CANVAS RENDERING */
var lastFrame = 0;
var frameInterval = 1000/24;
var animationRunning = false;
function draw(t){
if(document.hidden || reduce || innerWidth<751){
animationRunning = false;
if(cx) cx.clearRect(0,0,W,H);
return;
}
if(t-lastFrame<frameInterval){
requestAnimationFrame(draw);
return;
}
lastFrame = t;
cx.clearRect(0,0,W,H);
cx.globalCompositeOperation='source-over';
P.forEach(function(q){
q.y-=q.v*(1+boost*6);
if(q.y<-.02){
q.y=1.02;
q.x=Math.random();
}
cx.globalAlpha =
q.a*(.6+.4*Math.sin(t*.002+q.p));
cx.fillStyle='#ff9a4d';


cx.shadowBlur=0;
cx.beginPath();
cx.arc(
q.x*W+Math.sin(t*.0005+q.p)*12,
q.y*H,
q.r,
0,
6.283
);
cx.fill();
});
cx.shadowBlur=0;
for(var k=0;k<2;k++){
var ph=t*.0004+k*1.3+prog*5;
var yb=H*(.72-prog*.35)+k*H*.035;
cx.globalAlpha=(.16+boost*.35)*(1-k*.25);
cx.lineWidth=1.2+k*.4;
cx.strokeStyle=k?'rgba(147,51,234,.45)':'rgba(255,192,138,.55)';
cx.beginPath();
cx.moveTo(-20,yb+Math.sin(ph)*60);
cx.bezierCurveTo(
W*.3,
yb-120*Math.cos(ph)-boost*80,
W*.6,
yb+140*Math.sin(ph+1),
W+20,
yb-H*.25+Math.cos(ph)*50
);
cx.stroke();


}
cx.globalCompositeOperation='source-over';
cx.globalAlpha=1;
boost*=.965;
requestAnimationFrame(draw);
}
/* START / STOP BACKGROUND ANIMATION */
function startAnimation(){
if(animationRunning || document.hidden || reduce || innerWidth<750) return;
animationRunning=true;
requestAnimationFrame(draw);
}
document.addEventListener('visibilitychange',function(){
if(!document.hidden){
startAnimation();
}
});
startAnimation();
/* INITIALIZE */
frame();
if(document.fonts && document.fonts.ready){
document.fonts.ready.then(movePill);
}else{
movePill();
}


})();

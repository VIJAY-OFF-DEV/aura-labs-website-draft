/* AURA LABS | style.css */
:root {
--red:#ff5a1f;
--orange:#ff7a1a;
--amber:#ffc08a;
--bg:#07030c;
--muted:#b8adc7;
--ease:cubic-bezier(.16,1,.3,1);
--disp:'Anton','Bebas Neue',Impact,'Arial Narrow',sans-serif;
}
*{
margin:0;
padding:0;
box-sizing:border-box;
}
html,body {
height:100%;
background:var(--bg);
color:#fff;
font-family:'Inter',Arial,Helvetica,sans-serif;
-webkit-font-smoothing:antialiased;
}
html {scroll-behavior:smooth}
a {color:inherit;text-decoration:none}
a:focus-visible,button:focus-visible {
outline:2px solid var(--amber);
outline-offset:3px;
}
svg {


width:20px;
height:20px;
fill:none;
stroke:currentColor;
stroke-width:2;
stroke-linecap:round;
stroke-linejoin:round;
}
#fx {
position:fixed;
inset:0;
width:100%;
height:100%;
z-index:0;
pointer-events:none;
contain:strict;
}
.vig {
position:fixed;
inset:0;
z-index:1;
pointer-events:none;
background:radial-gradient(ellipse at 50% 45%,transparent 35%,rgba(0,0,0,.75));
}
.curtain {
position:fixed;
inset:0;
background:var(--bg);
z-index:2000;
display:grid;
place-items:center;
transition:transform 1s var(--ease) .35s,opacity .4s ease 1s;
}
.curtain span {
font:44px/1 var(--disp);
letter-spacing:8px;
color:var(--red);
transition:opacity .4s;
}
body.ready .curtain {
transform:translateY(-100%);
opacity:0;
pointer-events:none;


}
body.ready .curtain span {opacity:0}
.sweep {
position:fixed;
inset:0;
width:100%;
height:100%;
z-index:900;
pointer-events:none;
filter:drop-shadow(0 0 10px #ff7a1a) drop-shadow(0 0 28px #9333ea);
}
.sweep path {
fill:none;
stroke:url(#sg);
stroke-width:5;
vector-effect:non-scaling-stroke;
stroke-linecap:round;
stroke-dasharray:.35 1.2;
stroke-dashoffset:.35;
opacity:0;
}
.sweep.go path {animation:sw 1.15s var(--ease)}
@keyframes sw {
0% {stroke-dashoffset:.35;opacity:1}
70% {opacity:1}
100% {stroke-dashoffset:-1.2;opacity:0}
}
.progress {
position:fixed;
top:0;
left:0;
right:0;
height:3px;
z-index:1000;
transform-origin:0 50%;
transform:scaleX(0);
background:linear-gradient(90deg,var(--red),var(--amber));
box-shadow:0 0 14px rgba(255,122,26,.7);
}
header {
position:fixed;


top:0;
left:0;
right:0;
z-index:200;
height:72px;
padding:0 4%;
display:flex;
align-items:center;
justify-content:space-between;
background:linear-gradient(rgba(5,3,4,.85),transparent);
}
.brand {
font:30px/1 var(--disp);
letter-spacing:3px;
color:var(--red);
}
nav {
display:flex;
gap:2px;
position:relative;
}
nav a {
padding:10px 16px;
border-radius:30px;
font-size:13px;
color:#cdbfe0;
transition:color .4s var(--ease);
}
nav a:hover,nav a.active {color:#fff}
.pill {
position:absolute;
top:0;
left:0;
height:100%;
width:0;
border-radius:30px;
background:linear-gradient(110deg,#7a1fb8,#ff7a1a);
box-shadow:0 0 22px rgba(147,51,234,.5);
z-index:-1;
transition:transform .6s var(--ease),width .6s var(--ease);
}
.connect {


padding:10px 18px;
border:1px solid rgba(255,122,26,.6);
border-radius:30px;
font-size:13px;
background:rgba(255,122,26,.08);
transition:all .4s var(--ease);
}
.connect:hover {
background:linear-gradient(110deg,#ff7a1a,#7a1fb8);
border-color:transparent;
box-shadow:0 0 26px rgba(255,122,26,.5);
}
.dots {
position:fixed;
right:20px;
top:50%;
transform:translateY(-50%);
display:flex;
flex-direction:column;
gap:12px;
z-index:190;
}
.dot {
width:0;
height:0;
border:6px solid transparent;
border-left:9px solid rgba(255,255,255,.35);
border-right:0;
background:none;
cursor:pointer;
transition:border-left-color .4s,transform .5s var(--ease);
}
.dot.active {
border-left-color:var(--orange);
transform:scale(1.5);
filter:drop-shadow(0 0 6px var(--orange));
}
.snap {
position:relative;
z-index:2;
height:100vh;
height:100dvh;
overflow-y:auto;


scroll-snap-type:y mandatory;
scrollbar-width:none;
overscroll-behavior:contain;
-webkit-overflow-scrolling:touch;
scroll-behavior:smooth;
}
.snap::-webkit-scrollbar {display:none}
.slide {
position:relative;
height:100vh;
height:100dvh;
scroll-snap-align:start;
scroll-snap-stop:always;
display:flex;
flex-direction:column;
justify-content:center;
padding:84px 5% 36px;
overflow:hidden;
}
.inner {
width:100%;
max-width:1240px;
margin:0 auto;
position:relative;
will-change:transform,opacity;
backface-visibility:hidden;
}
.r {
opacity:0;
transform:translate3d(0,34px,0);
transition:opacity .9s var(--ease),transform 1.1s var(--ease);
transition-delay:calc(var(--i,0)*90ms + 120ms);
}
.slide.on .r {
opacity:1;
transform:none;
}
.btn {
display:inline-flex;
align-items:center;
justify-content:center;
gap:10px;


padding:13px 24px;
border-radius:40px;
background:linear-gradient(110deg,#7a1fb8,#ff7a1a);
border:1px solid rgba(255,255,255,.18);
box-shadow:0 0 25px rgba(255,122,26,.35);
font-weight:700;
font-size:14px;
color:#fff;
cursor:pointer;
transition:transform .45s var(--ease),box-shadow .45s var(--ease);
}
.btn:hover {
transform:translateY(-3px);
box-shadow:0 0 38px rgba(255,122,26,.6);
}
.btn.out {
background:rgba(10,6,18,.7);
border-color:rgba(255,150,70,.5);
box-shadow:none;
}
.btn.out:hover {
background:rgba(255,122,26,.15);
border-color:var(--amber);
}
.row {display:flex;gap:12px;flex-wrap:wrap}
/* HERO */
.hero {text-align:center;--mx:0;--my:0}
.kick {
font-size:12px;
letter-spacing:5px;
color:#ffe0c2;
}
.stage {
position:relative;
height:clamp(250px,50vh,520px);
margin:8px 0 6px;
display:flex;
justify-content:center;
align-items:center;
}


.name {
position:absolute;
left:50%;
top:50%;
font:clamp(130px,27vw,400px)/.82 var(--disp);
letter-spacing:4px;
white-space:nowrap;
color:transparent;
background:radial-gradient(rgba(0,0,0,.4) 1px,transparent 1.6px) 0 0/6px 6px,linear-gradient(180deg,#ffe0c2 10%,#ff7a1a 45%,#4a1280);
-webkit-background-clip:text;
background-clip:text;
filter:drop-shadow(0 0 50px rgba(255,122,26,.35));
transform:translate3d(calc(-50% + var(--mx)*-22px),calc(-50% + var(--my)*-12px),0);
transition:transform .6s var(--ease);
}
.hero-img {
position:relative;
z-index:2;
max-height:100%;
max-width:min(80%,420px);
object-fit:contain;
filter:drop-shadow(0 18px 40px rgba(255,90,20,.35));
transform:translate3d(calc(var(--mx)*16px),calc(var(--my)*8px),0);
transition:transform .6s var(--ease);
}
.sub {
font:clamp(22px,2.6vw,32px)/1.1 var(--disp);
letter-spacing:2px;
}
.sub span,.title span {color:var(--orange)}
.intro {
color:#cdbfe0;
line-height:1.6;
max-width:560px;
margin:8px auto 16px;
font-size:15px;
}
.hero .row {justify-content:center}
.meta {
display:flex;


justify-content:center;
gap:26px;
margin-top:18px;
font-size:12.5px;
color:#bba9ca;
flex-wrap:wrap;
}
.meta b {
color:var(--amber);
font:20px var(--disp);
margin-right:6px;
letter-spacing:1px;
}
.icons {
display:flex;
gap:10px;
justify-content:center;
margin-top:16px;
}
.icons a {
width:42px;
height:42px;
display:grid;
place-items:center;
border:1px solid rgba(255,150,70,.3);
border-radius:12px;
background:rgba(14,8,22,.7);
transition:transform .45s var(--ease),border-color .3s,box-shadow .45s;
}
.icons a:hover {
border-color:var(--amber);
transform:translateY(-4px);
box-shadow:0 0 20px rgba(255,122,26,.45);
}
.title {
font:clamp(40px,6vw,76px)/1 var(--disp);
letter-spacing:1px;
margin-bottom:8px;
}
.lead {
color:var(--muted);
font-size:15px;


margin-bottom:22px;
}
.panel {
border:1px solid rgba(255,122,26,.3);
border-radius:24px;
padding:28px;
background:radial-gradient(circle at top right,rgba(147,51,234,.14),transparent 55%),linear-gradient(130deg,rgba(20,10,32,.9),rgba(6,3,12,.94));
box-shadow:0 24px 60px rgba(0,0,0,.8);
}
.about {
display:grid;
grid-template-columns:1.4fr 1fr;
gap:28px;
}
.about p {
color:#d4c5e5;
line-height:1.7;
font-size:15px;
}
.chips {
display:grid;
grid-template-columns:1fr 1fr;
gap:10px;
margin:16px 0 20px;
}
.chip {
padding:11px 13px;
background:rgba(30,16,14,.9);
border:1px solid rgba(255,255,255,.08);
border-radius:14px;
transition:border-color .3s,transform .45s var(--ease);
}
.chip:hover {
border-color:var(--amber);
transform:translateY(-2px);
}
.chip strong {display:block;font-size:13px}
.chip span {font-size:11px;color:#a895b8}
.quote {


display:flex;
flex-direction:column;
justify-content:center;
gap:12px;
text-align:center;
border:1px solid rgba(255,122,26,.45);
border-radius:20px;
padding:24px 18px;
background:linear-gradient(160deg,rgba(75,30,120,.45),rgba(10,5,18,.95));
}
.quote b {
font:26px/1.15 var(--disp);
letter-spacing:1px;
}
.quote em {
font-style:normal;
font-size:13px;
color:#bba9ca;
line-height:1.5;
}
.quote small {font-size:12px;color:#ffc08a}
/* TIMELINE */
.arc {
width:100%;
height:auto;
max-height:30vh;
overflow:visible;
}
.arc path {
stroke:url(#ag);
stroke-width:3;
fill:none;
stroke-dasharray:1;
stroke-dashoffset:1;
transition:stroke-dashoffset 2.2s var(--ease) .3s;
filter:drop-shadow(0 0 8px #ff7a1a);
}
.slide.on .arc path {stroke-dashoffset:0}
.arc text {
font:22px var(--disp);


fill:#ffe0c2;
letter-spacing:2px;
opacity:0;
transition:opacity .8s ease calc(var(--k)*.35s + .8s);
}
.slide.on .arc text {opacity:1}
.arc circle {
fill:#fff;
filter:drop-shadow(0 0 10px #ff7a1a);
opacity:0;
transition:opacity .6s ease calc(var(--k)*.35s + .8s);
}
.slide.on .arc circle {opacity:1}
.fan {
display:flex;
justify-content:center;
perspective:1300px;
margin-top:6px;
}
.fc {
--y:calc(var(--k,0)*-14px);
flex:0 1 240px;
margin-left:-14px;
padding:20px;
border-radius:18px;
background:linear-gradient(155deg,rgba(34,18,48,.95),rgba(10,6,18,.97));
border:1px solid rgba(255,255,255,.1);
opacity:0;
transform:translateY(calc(var(--y) + 70px)) rotateY(var(--ry,-14deg));
transition:opacity .9s ease calc(var(--k)*.12s + .4s),transform 1s var(--ease) calc(var(--k)*.12s + .4s),border-color .3s,box-shadow .4s;
}
.slide.on .fc {
opacity:1;
transform:translateY(var(--y)) rotateY(var(--ry,-14deg));
}
.slide.on .fc:hover {
transform:translateY(calc(var(--y) - 14px)) rotateY(0) scale(1.05);
z-index:9;
border-color:var(--amber);
box-shadow:0 18px 40px rgba(255,122,26,.3);


transition-delay:0s;
}
.fc.hot {
background:linear-gradient(155deg,rgba(110,40,12,.95),rgba(30,12,8,.97));
border-color:rgba(255,150,70,.7);
box-shadow:0 0 40px rgba(255,122,26,.35);
}
.fan.gap .fc {
margin-left:0;
flex-basis:300px;
}
.fan.gap {
gap:20px;
}
.tag {
font:16px var(--disp);
letter-spacing:2px;
color:var(--amber);
}
.fc h3 {
font:22px/1.1 var(--disp);
letter-spacing:1px;
margin:6px 0 8px;
}
.fc p {
color:var(--muted);
line-height:1.6;
font-size:13.5px;
}
.fc .link {
display:inline-block;
margin-top:14px;
color:var(--amber);
font-weight:700;
font-size:13.5px;
}
.fc .link:hover {text-decoration:underline}
/* TECHNOLOGY ORBIT */


.uni {
position:relative;
height:min(64vh,560px);
perspective:1300px;
text-align:center;
}
.uni .tx {
position:absolute;
inset:0;
display:flex;
flex-direction:column;
align-items:center;
justify-content:center;
z-index:5;
pointer-events:none;
}
.side {
position:absolute;
top:50%;
transform:translateY(-50%);
font:18px/1.7 var(--disp);
letter-spacing:4px;
color:rgba(255,255,255,.28);
z-index:4;
}
.side.l {left:0}
.side.rr {right:0;text-align:right}
.tilt {
position:absolute;
inset:0;
transform-style:preserve-3d;
transform:rotateX(calc(-12deg + var(--my,0)*-6deg)) rotateY(calc(var(--mx,0)*8deg));
transition:transform .6s var(--ease);
}
.orbit {
position:absolute;
left:50%;
top:50%;
width:0;
height:0;
transform-style:preserve-3d;
animation:spin 34s linear infinite;
--R:clamp(150px,30vw,380px);


}
@keyframes spin {to {transform:rotateY(360deg)}}
.cube {
position:absolute;
left:-58px;
top:-58px;
width:116px;
height:116px;
transform:rotateY(var(--a)) translateZ(var(--R));
transform-style:preserve-3d;
}
.cube i {
display:flex;
flex-direction:column;
align-items:center;
justify-content:center;
gap:4px;
width:100%;
height:100%;
border-radius:22px;
font-style:normal;
background:linear-gradient(145deg,rgba(60,38,32,.9),rgba(14,8,8,.95));
border:1px solid rgba(255,255,255,.14);
box-shadow:0 0 30px color-mix(in srgb,var(--c) 35%,transparent),inset 0 1px 0
rgba(255,255,255,.18);
animation:unspin 34s linear infinite;
}
@keyframes unspin {
from {transform:rotateY(calc(var(--a)*-1))}
to {transform:rotateY(calc(var(--a)*-1 - 360deg))}
}
.cube b {
font:34px/1 var(--disp);
color:var(--c);
}
.cube span {font-size:11px;color:#d8c8c0}
.ringx {
position:absolute;
left:50%;
top:50%;
width:min(86vw,800px);


height:min(86vw,800px);
transform:translate(-50%,-50%) rotateX(74deg);
border:1px solid rgba(255,122,26,.3);
border-radius:50%;
box-shadow:0 0 60px rgba(147,51,234,.18),inset 0 0 60px rgba(147,51,234,.1);
}
/* CONTACT */
.contact p {
color:#d4c5e5;
line-height:1.75;
margin-bottom:20px;
font-size:16px;
max-width:640px;
}
.mail {
display:inline-flex;
align-items:center;
gap:14px;
flex-wrap:wrap;
padding:14px 20px;
background:rgba(30,16,14,.95);
border:1px solid rgba(255,122,26,.4);
border-radius:18px;
margin-bottom:22px;
}
.mail small {
display:block;
font-size:11px;
color:var(--amber);
margin-bottom:2px;
}
.mail a {font-size:17px;font-weight:700}
.mail a:hover {color:var(--amber)}
.copy {
background:rgba(147,51,234,.2);
border:1px solid rgba(255,122,26,.5);
color:#fff1e0;
padding:8px 14px;
border-radius:12px;
font-size:12px;
font-weight:700;
cursor:pointer;


transition:background .3s,color .3s;
}
.copy:hover {
background:var(--amber);
color:#05030a;
}
.copy.done {
background:#20e879;
color:#05030a;
border-color:#20e879;
}
.foot {
position:absolute;
bottom:14px;
left:0;
right:0;
text-align:center;
color:#7d6c8d;
font-size:12.5px;
}
/* AURA LABS CORE VISUAL */
.aura-core{
position:relative;z-index:2;width:clamp(130px,22vw,240px);aspect-ratio:1;border-radius:50%;
background:radial-gradient(circle at 35% 30%,#fff 0%,#ffe0c2 3%,#ff9a4d 12%,#b8340f 30%,#4a1280 58%,transparent 72%);
box-shadow:0 0 35px #9333ea,0 0 90px rgba(255,122,26,.6),0 0 160px rgba(126,34,206,.4);
animation:auraPulse 4s ease-in-out infinite;
}
.aura-core:before,.aura-core:after{content:"";position:absolute;inset:-17%;border:1px solid rgba(255,192,138,.55);border-radius:50%;transform:rotateX(65deg) rotateZ(-25deg)}
.aura-core:after{inset:-28%;transform:rotateX(65deg) rotateZ(35deg);border-color:rgba(255,122,26,.35)}
@keyframes auraPulse{0%,100%{scale:1;filter:brightness(1)}50%{scale:1.07;filter:brightness(1.3)}}
/* GLASSMORPHIC PRICING PATHS */
.pricing-slide{overflow-y:auto;justify-content:flex-start;padding-top:108px;padding-bottom:58px}
.pricing-heading{text-align:center;max-width:760px;margin:0 auto 28px}
.pricing-eyebrow{font-size:10px;letter-spacing:4px;color:#ffc08a;margin-bottom:12px}
.pricing-heading .lead{margin:12px auto 0;max-width:650px;line-height:1.65}
.pricing-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;align-items:stretch}
.price-card{position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;min-height:510px;padding:25px 23px 22px;border-radius:25px;border:1px solid rgba(255,192,138,.19);background:linear-gradient(145deg,rgba(255,255,255,.105),rgba(255,255,255,.025) 48%,rgba(126,34,206,.09)),rgba(15,9,27,.48);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);box-shadow:inset 0 1px 0 rgba(255,255,255,.13),0 24px 65px rgba(0,0,0,.32);transition:transform .5s var(--ease),border-color .4s,box-shadow .5s}
.price-card:before{content:"";position:absolute;z-index:-1;inset:-1px;background:radial-gradient(circle at 12% 0%,rgba(255,150,70,.2),transparent 38%);opacity:.8;pointer-events:none}
.price-card:hover{transform:translateY(-9px);border-color:rgba(255,192,138,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 28px 75px rgba(76,29,149,.28)}
.price-card.featured{border-color:rgba(255,150,70,.58);background:linear-gradient(150deg,rgba(147,51,234,.2),rgba(255,255,255,.055) 45%,rgba(15,9,27,.72)),rgba(20,10,35,.66);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 0 45px rgba(147,51,234,.17),0 24px 65px rgba(0,0,0,.35)}
.price-card.psycho:before{background:radial-gradient(circle at 90% 0%,rgba(232,121,249,.22),transparent 42%)}
.price-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:27px}
.path-index{font-size:9px;letter-spacing:2.2px;color:#c4b5d6;font-weight:700}
.path-orb{width:34px;height:34px;border-radius:50%;display:block;box-shadow:0 0 22px currentColor,inset 0 0 12px rgba(255,255,255,.7)}
.nova-orb{color:#a78bfa;background:radial-gradient(circle at 35% 30%,#fff,#c4b5fd 20%,#7c3aed 65%,#2e1065)}
.vortex-orb{color:#ff9a4d;background:radial-gradient(circle at 35% 30%,#fff,#ffe0c2 18%,#9333ea 58%,#3b0764)}
.psycho-orb{color:#e879f9;background:radial-gradient(circle at 35% 30%,#fff,#f5d0fe 18%,#c026d3 58%,#4a044e)}
.path-kicker{font-size:9px;letter-spacing:2.5px;color:#c4b5d6;margin-bottom:9px}
.price-card h3{font:clamp(27px,3vw,37px)/1 var(--disp);letter-spacing:1px;margin-bottom:9px}
.price-card h3 span{color:#ff9a4d}
.price-card.psycho h3 span{color:#e879f9}
.path-desc{font-size:14px;font-weight:700;color:#fff1e0;margin-bottom:12px}
.path-summary{font-size:12px;line-height:1.7;color:#bfb1ce;min-height:62px;margin-bottom:17px}
.price-card ul{list-style:none;display:grid;gap:11px;margin:0 0 25px;padding:0}
.price-card li{position:relative;padding-left:19px;color:#e8def1;font-size:11.5px;line-height:1.45}
.price-card li:before{content:"";position:absolute;left:0;top:5px;width:7px;height:7px;border-radius:50%;background:#ff9a4d;box-shadow:0 0 10px rgba(255,150,70,.8)}
.price-card.psycho li:before{background:#e879f9;box-shadow:0 0 10px rgba(232,121,249,.8)}
.path-cta{margin-top:auto;display:flex;align-items:center;justify-content:space-between;padding:13px 15px;border-radius:13px;border:1px solid rgba(255,192,138,.28);background:rgba(255,122,26,.09);font-size:12px;font-weight:700;transition:background .3s,border-color .3s,transform .3s}
.path-cta span{font-size:17px;color:#ffc08a}
.path-cta:hover{background:rgba(255,122,26,.22);border-color:rgba(255,192,138,.65);transform:translateY(-2px)}
.featured .path-cta{background:linear-gradient(110deg,rgba(107,33,168,.75),rgba(255,122,26,.65));border-color:rgba(233,213,255,.4)}
.popular-label{position:absolute;top:0;right:20px;padding:7px 11px;border-radius:0 0 10px 10px;background:linear-gradient(110deg,#7e22ce,#ff9a4d);font-size:8px;letter-spacing:1.5px;font-weight:800;color:#fff}
.pricing-note{text-align:center;margin:20px auto 0;color:#9384a4;font-size:10.5px;line-height:1.6;max-width:700px}
@media(max-width:950px){.pricing-grid{grid-template-columns:1fr;max-width:620px;margin:0 auto}.price-card{min-height:0}.path-summary{min-height:0}.pricing-slide{height:auto;min-height:100vh}}
@media(max-width:750px){.pricing-slide{padding-top:132px;padding-bottom:60px}.pricing-heading{margin-bottom:22px}.pricing-eyebrow{font-size:9px;letter-spacing:2.5px}.price-card{padding:22px 20px;border-radius:21px}.price-card h3{font-size:34px}.price-card li{font-size:12px}.pricing-grid{gap:15px}.pricing-note{padding:0 10px}}
@media(prefers-reduced-motion:reduce){.price-card,.path-cta{transition:none}}

/* RESPONSIVE */
@media(max-width:1050px) {
nav a {padding:9px 10px;font-size:12px}
.about {grid-template-columns:1fr}
}
@media(max-width:750px) {
header {
height:auto;
padding:10px 4%;
flex-wrap:wrap;
gap:8px;
}
.brand {font-size:24px}
nav {
order:3;
width:100%;
overflow-x:auto;
justify-content:space-between;
scrollbar-width:none;
}


nav a {
padding:7px 8px;
font-size:11px;
white-space:nowrap;
}
.connect {
font-size:11px;
padding:8px 12px;
}
.dots,.side {display:none}
.snap {scroll-snap-type:y proximity}
.slide {
height:auto;
min-height:100vh;
min-height:100dvh;
padding:124px 5% 48px;
}
.chips {grid-template-columns:1fr}
.panel {padding:18px}
.fan {
flex-direction:column;
align-items:center;
gap:12px;
perspective:none;
}
.fc,.fan.gap .fc {
flex-basis:auto;
width:100%;
margin:0;
--y:0px;
--ry:0deg;
}
.arc {max-height:20vh}
.arc text {font-size:38px}
.cube {
left:-40px;
top:-40px;
width:80px;


height:80px;
}
.cube b {font-size:24px}
.cube span {font-size:9px}
.orbit {--R:130px}
.uni {height:420px}
.hero-img {max-width:75%}
}
@media(prefers-reduced-motion:reduce) {
*,*:before,*:after {
animation:none!important;
transition-duration:.01ms!important;
transition-delay:0s!important;
}
html,.snap {scroll-behavior:auto}
.r,.fc {opacity:1;transform:none}
.curtain {display:none}
.arc path {stroke-dashoffset:0}
.arc text,.arc circle {opacity:1}
}

/* PERFORMANCE: lighter rendering on phones */
@media(max-width:750px){
  #fx{display:none}
  .vig{background:radial-gradient(ellipse at 50% 40%,transparent 48%,rgba(0,0,0,.58))}
  .inner{will-change:auto!important}
  .slide.on .inner{will-change:opacity!important}
  .aura-core{animation:none;box-shadow:0 0 24px rgba(147,51,234,.55),0 0 55px rgba(126,34,206,.25)}
  .aura-core:before,.aura-core:after{opacity:.55}
  .orbit{animation:none!important}
  .cube i{animation:none!important}
  .cube{transform:rotateY(var(--a)) translateZ(var(--R))}
  .ringx{box-shadow:none}
  .fc,.panel,.chip,.btn,.icons a{box-shadow:none}
  .fc{transition:opacity .35s ease,transform .35s ease,border-color .2s}
  .slide{scroll-snap-stop:normal}
  .sweep{display:none}
}
@media(max-width:420px){
  .slide{padding-left:4%;padding-right:4%}
  .title{font-size:clamp(36px,10vw,52px)}
  .intro{font-size:13px}
  .fc p,.about p{font-size:13px}
  .uni{height:350px}
}

/* ACCESSIBILITY + PRODUCTION RESPONSIVE POLISH */
.skip-link{
  position:fixed;left:14px;top:12px;z-index:3000;
  padding:10px 14px;border-radius:10px;
  background:#fff1e0;color:#170b24;font-weight:700;
  transform:translateY(-160%);transition:transform .2s ease;
}
.skip-link:focus{transform:translateY(0)}
button,a{-webkit-tap-highlight-color:transparent}
button{font:inherit}
::selection{background:rgba(255,122,26,.45);color:#fff}

@media (min-width:751px) and (max-width:900px){
  header{height:auto;min-height:72px;flex-wrap:wrap;padding:12px 4%;gap:10px}
  nav{order:3;width:100%;justify-content:space-between}
  .slide{height:auto;min-height:100vh;min-height:100dvh;padding-top:112px;padding-bottom:56px}
  .fan{flex-wrap:wrap;gap:14px}
  .fc,.fan.gap .fc{flex:1 1 calc(50% - 14px);margin:0;--y:0px;--ry:0deg}
  .arc{max-height:22vh}
}
@media (max-height:760px) and (min-width:751px){
  .slide{height:auto;min-height:100vh;min-height:100dvh;padding-top:94px;padding-bottom:44px}
  .stage{height:clamp(190px,38vh,320px)}
  .uni{height:clamp(330px,58vh,480px)}
  .arc{max-height:22vh}
}
@media(max-width:750px){
  .slide{height:auto;min-height:100vh;min-height:100dvh;justify-content:flex-start;padding-top:132px;padding-bottom:64px;overflow:visible}
  .inner{max-width:620px}
  .stage{height:clamp(205px,34vh,290px)}
  .name{font-size:clamp(112px,30vw,210px)}
  .kick{font-size:10px;letter-spacing:3px}
  .sub{font-size:clamp(21px,5.7vw,29px);line-height:1.2}
  .intro{max-width:520px}
  .meta{gap:12px 18px}
  .fan{width:100%}
  .fc,.fan.gap .fc{min-width:0}
  .foot{position:relative;bottom:auto;margin-top:26px;padding:0 12px}
  .contact .mail{width:100%;justify-content:space-between}
  .mail a{font-size:clamp(14px,4vw,17px)}
  .btn{min-height:44px}
  .copy{min-height:40px}
  .sweep{display:none}
}
@media(max-width:380px){
  header{padding-left:3%;padding-right:3%}
  nav a{padding:7px 6px;font-size:10px}
  .connect{padding:8px 10px}
  .slide{padding-left:4%;padding-right:4%}
  .title{font-size:clamp(34px,9.5vw,44px)}
  .mail{gap:8px;padding:12px}
  .copy{padding:7px 9px}
}
@media(hover:none){
  .fc:hover,.btn:hover,.icons a:hover,.chip:hover{transform:none}
}
@media(prefers-reduced-motion:reduce){
  #fx,.sweep{display:none!important}
  .aura-core{animation:none!important}
}


/* BUILD PAGE */
.build-slide .title{margin-bottom:14px}
.iaa{display:flex;align-items:center;gap:22px;padding:16px 22px;border-radius:20px;border:1px solid rgba(255,122,26,.4);background:linear-gradient(110deg,rgba(122,31,184,.28),rgba(255,122,26,.16)),rgba(14,7,22,.7);margin-bottom:16px}
.iaa-mark{font:clamp(44px,7vw,84px)/1 var(--disp);letter-spacing:4px;background:linear-gradient(120deg,#b46bff,#ff7a1a);-webkit-background-clip:text;background-clip:text;color:transparent}
.iaa-copy{display:flex;flex-direction:column;gap:4px;text-align:left}
.iaa-copy small{font-size:10px;letter-spacing:4px;color:var(--amber)}
.iaa-copy b{font:clamp(20px,2.6vw,32px)/1.1 var(--disp);letter-spacing:2px}
.iaa-copy span{font-size:13.5px;color:var(--muted);max-width:640px}
.bgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.bt{position:relative;padding:14px 15px 15px;border-radius:16px;border:1px solid rgba(255,255,255,.12);background:linear-gradient(145deg,rgba(255,255,255,.06),rgba(14,7,22,.78));text-align:left;transition:opacity .9s var(--ease),transform .5s var(--ease),border-color .3s,box-shadow .3s}
.slide.on .bt:hover{transform:translateY(-4px);border-color:var(--amber);box-shadow:0 14px 34px rgba(255,122,26,.22)}
.bt .tag{display:block;font-size:10px;letter-spacing:2.5px;color:var(--amber);margin-bottom:6px}
.bt h3{font:19px/1.15 var(--disp);letter-spacing:1px;margin-bottom:6px}
.bt p{font-size:12px;line-height:1.5;color:var(--muted)}
.bt-n{position:absolute;top:10px;right:13px;font:13px var(--disp);color:rgba(255,255,255,.22);letter-spacing:2px}
@media(max-width:980px){.bgrid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.bgrid{grid-template-columns:1fr}.iaa{flex-direction:column;align-items:flex-start;gap:6px}}
/* UNIVERSE: draggable */
.uni{cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.uni.drag{cursor:grabbing}
.orbit{animation:none!important;will-change:transform}
.cube i{animation:none!important}
.uni-btn{position:absolute;bottom:-14px;z-index:6;width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,192,138,.45);background:rgba(20,10,32,.7);color:#fff;font-size:28px;line-height:1;cursor:pointer;display:grid;place-items:center;transition:background .3s,border-color .3s}
.uni-btn:hover{background:rgba(255,122,26,.3);border-color:var(--amber)}
.uni-btn.prev{left:calc(50% - 150px)}.uni-btn.next{right:calc(50% - 150px)}
.uni-hint{position:absolute;left:0;right:0;bottom:0;z-index:6;font-size:10px;letter-spacing:4px;color:rgba(255,255,255,.4);pointer-events:none}
.foot{display:flex;flex-direction:column;gap:3px;padding:0 12px}
.foot .tm{font-size:11px;letter-spacing:.5px;color:#9a86a8}
.foot .tm b{color:var(--amber);font-weight:700}

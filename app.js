(function(){
"use strict";
var WA="https://wa.me/61470528741";
gsap.registerPlugin(ScrollTrigger);

/* loader failsafe */
var loader=document.getElementById("loader");
function killLoader(){if(loader)loader.classList.add("done");}
window.addEventListener("load",function(){setTimeout(killLoader,350);});
setTimeout(killLoader,1800);

/* smooth scroll */
var lenis=null;
if(window.Lenis){lenis=new Lenis({lerp:.09,smoothWheel:true});
lenis.on("scroll",ScrollTrigger.update);
gsap.ticker.add(function(t){lenis.raf(t*1000);});
gsap.ticker.lagSmoothing(0);}

/* menu */
var menuBtn=document.getElementById("menuBtn");
if(menuBtn)menuBtn.addEventListener("click",function(){
document.body.classList.toggle("menu-open");
if(lenis){document.body.classList.contains("menu-open")?lenis.stop():lenis.start();}
});
var menuImg=document.getElementById("menuImg");
document.querySelectorAll(".menu-links a").forEach(function(a){
a.addEventListener("mouseenter",function(){if(menuImg&&a.dataset.img)menuImg.src=a.dataset.img;});
});

/* page wipe */
document.querySelectorAll("a[data-wipe]").forEach(function(a){
a.addEventListener("click",function(e){
var href=a.getAttribute("href");
if(!href||href.charAt(0)==="#")return;
e.preventDefault();document.body.classList.remove("menu-open");
gsap.to("#wipe",{scaleY:1,transformOrigin:"bottom",duration:.55,ease:"power4.inOut",
onComplete:function(){window.location.href=href;}});
});
});

/* header theme flip */
var darkEls=document.querySelectorAll(".manifesto,.hall,.bridge,footer,.socials.dark-sec");
if(document.body.classList.contains("dark"))document.body.classList.add("hdr-dark");
if(darkEls.length&&"IntersectionObserver" in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){
if(e.isIntersecting)document.body.classList.add("hdr-dark");
else if(!document.body.classList.contains("dark"))document.body.classList.remove("hdr-dark");});},
{rootMargin:"-30px 0px -92% 0px"});
darkEls.forEach(function(el){io.observe(el);});}

/* blob canvas (hero) */
var cv=document.getElementById("blob");
if(cv){var ctx=cv.getContext("2d"),W,H,mx=.5,my=.5,t=0;
function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;}
size();window.addEventListener("resize",size);
window.addEventListener("pointermove",function(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight;});
var blobs=[];for(var i=0;i<7;i++)blobs.push({x:Math.random(),y:Math.random(),r:.16+Math.random()*.22,p:Math.random()*6.28,s:.4+Math.random()*.6});
(function draw(){t+=.008;ctx.clearRect(0,0,W,H);
blobs.forEach(function(b,i){
var x=(b.x+Math.sin(t*b.s+b.p)*.05+(mx-.5)*.06*(i%3))*W;
var y=(b.y+Math.cos(t*b.s*.8+b.p)*.05+(my-.5)*.06*(i%2))*H;
var r=b.r*Math.min(W,H)*(1+Math.sin(t+b.p)*.12);
ctx.beginPath();
for(var a=0;a<=6.3;a+=.35){var rr=r*(1+Math.sin(a*3+t*2+b.p)*.16);
var px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*1.25;
a===0?ctx.moveTo(px,py):ctx.lineTo(px,py);}
ctx.closePath();ctx.fillStyle=i%2?"rgba(216,222,210,.75)":"rgba(227,231,220,.9)";ctx.fill();});
requestAnimationFrame(draw);})();}

/* hero shrink + script */
var hero=document.querySelector(".hero");
if(hero){gsap.timeline({scrollTrigger:{trigger:".hero-wrap",start:"top top",end:"+=110%",scrub:1,pin:true}})
.fromTo(hero,{filter:"saturate(1)"},{scale:.62,borderRadius:26,filter:"saturate(.35)",ease:"power2.inOut"},0)
.to(".hero-meta,.hero-sub,.liquid,.hero-script",{opacity:0,y:-30,ease:"none"},0)
.to(".shrink-note",{opacity:1,y:-10,ease:"none"},.45);}

/* line reveals */
document.querySelectorAll(".line-mask>span").forEach(function(s,i){
gsap.to(s,{y:0,duration:1.1,ease:"expo.out",delay:(i%4)*.08,
scrollTrigger:{trigger:s,start:"top 88%"}});});
document.querySelectorAll(".reveal").forEach(function(el){
gsap.to(el,{opacity:1,y:0,duration:1,ease:"expo.out",
scrollTrigger:{trigger:el,start:"top 90%"}});});

/* horizontal pans */
document.querySelectorAll(".hwrap").forEach(function(wrap){
var track=wrap.querySelector(".htrack");if(!track)return;
var dist=function(){return Math.max(0,track.scrollWidth-innerWidth);};
gsap.to(track,{x:function(){return -dist();},ease:"none",
scrollTrigger:{trigger:wrap,start:"top top",end:function(){return "+="+dist();},
scrub:1,pin:true,invalidateOnRefresh:true}});});

/* parallax */
document.querySelectorAll("[data-parallax]").forEach(function(el){
gsap.fromTo(el,{yPercent:-parseFloat(el.dataset.parallax)||-8},
{yPercent:parseFloat(el.dataset.parallax)||8,ease:"none",
scrollTrigger:{trigger:el.parentElement,start:"top bottom",end:"bottom top",scrub:1}});});
document.querySelectorAll(".doors .side.l").forEach(function(el){
gsap.from(el,{xPercent:-60,ease:"none",scrollTrigger:{trigger:".doors",start:"top bottom",end:"center center",scrub:1}});});
document.querySelectorAll(".doors .side.r").forEach(function(el){
gsap.from(el,{xPercent:60,ease:"none",scrollTrigger:{trigger:".doors",start:"top bottom",end:"center center",scrub:1}});});

/* fan spread */
document.querySelectorAll(".fan").forEach(function(fan){
var figs=fan.querySelectorAll("figure"),n=figs.length;
figs.forEach(function(f,i){var c=i-(n-1)/2;
gsap.fromTo(f,{rotate:0,y:60},{rotate:c*5,y:Math.abs(c)*16,ease:"none",
scrollTrigger:{trigger:fan,start:"top 95%",end:"center center",scrub:1}});});});

/* counters */
document.querySelectorAll(".counter b").forEach(function(b){
var end=parseFloat(b.dataset.count),obj={v:0};
ScrollTrigger.create({trigger:b,start:"top 88%",once:true,onEnter:function(){
gsap.to(obj,{v:end,duration:1.6,ease:"expo.out",onUpdate:function(){
b.textContent=Math.round(obj.v);}});}});});

/* Sydney next-Saturday countdown */
function sydneyNow(){return new Date(new Date().toLocaleString("en-US",{timeZone:"Australia/Sydney"}));}
function nextSaturday(){var n=sydneyNow(),d=new Date(n);
d.setHours(22,0,0,0);
var add=(6-d.getDay()+7)%7;
if(add===0&&n>d)add=7;
d.setDate(d.getDate()+add);return d;}
var target=nextSaturday();
function pad(x){return String(x).padStart(2,"0");}
function tick(){var diff=target-sydneyNow();
if(diff<0){target=nextSaturday();diff=target-sydneyNow();}
var s=Math.floor(diff/1000);
var vals={d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60};
document.querySelectorAll("[data-cd]").forEach(function(el){
el.textContent=pad(vals[el.dataset.cd]);});}
tick();setInterval(tick,1000);
var ns=document.getElementById("nextSat");
if(ns)ns.textContent=target.toLocaleDateString("en-AU",{weekday:"short",day:"numeric",month:"short"}).toUpperCase();

/* saturdays rows (next 6) */
var rowsEl=document.getElementById("satRows");
if(rowsEl){var imgs=["assets/hero.webp","assets/dance.webp","assets/booth.webp","assets/bottle.webp"];
var first=nextSaturday(),html="";
for(var i=0;i<6;i++){var d=new Date(first);d.setDate(d.getDate()+i*7);
var label=(d.getDate()===19&&d.getMonth()===11&&d.getFullYear()===2026)?"Grand <span class='ser'>opening</span>":"Saturday <span class='ser'>night</span>";
html+="<a class='row' data-img='"+imgs[i%4]+"' target='_blank' rel='noopener' href='"+WA+"?text="+encodeURIComponent("Hi ZAYA, tickets for Saturday "+d.toDateString()+" please")+"'>"
+"<span class='d'>"+pad(d.getDate())+"<br>"+d.toLocaleDateString("en-AU",{month:"short"}).toUpperCase()+"</span>"
+"<span class='t'>"+label+"</span>"
+"<span class='m'>10 PM — 3 AM<br>Potts Point</span>"
+"<span class='arrow-btn'>↗</span></a>";}
rowsEl.innerHTML=html;}

/* cursor preview */
var prev=document.getElementById("preview");
if(prev&&matchMedia("(pointer:fine)").matches){
window.addEventListener("pointermove",function(e){
gsap.to(prev,{x:e.clientX-150,y:e.clientY-110,duration:.5,ease:"power3.out"});});
document.querySelectorAll(".row").forEach(function(r){
r.addEventListener("mouseenter",function(){prev.src=r.dataset.img;
gsap.to(prev,{opacity:1,scale:1,rotate:-3,duration:.35});});
r.addEventListener("mouseleave",function(){
gsap.to(prev,{opacity:0,scale:.9,duration:.3});});});}
})();

/* liquid strip follows pointer (own code) */
(function(){var hero=document.querySelector(".hero"),liq=document.querySelector(".liquid");
if(!hero||!liq)return;var ty=.36,cy=.36,rot=0;
hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();
ty=Math.min(.78,Math.max(.16,(e.clientY-r.top)/r.height));});
(function tick(){var d=ty-cy;cy+=d*.075;rot+=((-d*26)-rot)*.08;
liq.style.top=(cy*100)+"%";
liq.style.transform="translate(-50%,-50%) rotate("+rot.toFixed(2)+"deg)";
liq.style.borderRadius=(50+Math.sin(cy*22)*4)+"% "+(46+Math.cos(cy*19)*4)+"% "+(52+Math.sin(cy*17)*4)+"% "+(48+Math.cos(cy*23)*4)+"%/62% 58% 42% 38%";
requestAnimationFrame(tick);})();})();

/* missing-sections behaviour */
(function(){
var mq2=document.getElementById("mq2");
if(mq2){var words=["Afro House","House","Ibiza-inspired","Euro anthems","VIP booths","Bottle service","Birthdays","Saturdays only"];
var html=words.map(function(w,i){return i%2?'<span class="ser">'+w+'</span>':"<span>"+w+"</span>"}).join("");
mq2.innerHTML=html+html;
gsap.to(mq2,{xPercent:-50,ease:"none",duration:26,repeat:-1});}
var bn=document.getElementById("bigNum");
if(bn){gsap.fromTo(bn,{scale:.45},{scale:1.9,ease:"none",
scrollTrigger:{trigger:".bignum",start:"top top",end:"+=150%",scrub:1,pin:true}});}
/* saturday strip + seasons */
function nextSats(n){var out=[],d=new Date();d.setDate(d.getDate()+((6-d.getDay()+7)%7||7));
for(var i=0;i<n;i++){out.push(new Date(d));d.setDate(d.getDate()+7)}return out}
var sats=nextSats(6),idx=0,ts=document.getElementById("tsDate");
function fmt(d){return d.toLocaleDateString("en-AU",{weekday:"short",day:"numeric",month:"short"}).toUpperCase()}
if(ts){ts.textContent=fmt(sats[0]);
document.getElementById("tsPrev").onclick=function(){idx=(idx+5)%6;ts.textContent=fmt(sats[idx])};
document.getElementById("tsNext").onclick=function(){idx=(idx+1)%6;ts.textContent=fmt(sats[idx])};}
var sr=document.getElementById("seasonRows");
if(sr){sr.innerHTML=sats.map(function(d,i){
var label=(d.getDate()===19&&d.getMonth()===11)?"Grand opening":(i===0?"Next Saturday":"Saturday");
return '<div class="season-row"><span>'+fmt(d)+'</span><span>'+label+'</span><b>10 PM — 3 AM</b></div>'}).join("");}
/* venue booth cycle */
var g=document.getElementById("vcBooths"),lab=document.getElementById("vcLabel"),cur=0;
if(g){var NS="http://www.w3.org/2000/svg",rects=[];
for(var i=0;i<14;i++){var r=document.createElementNS(NS,"rect");
var top=i<7,x=top?60+i*72:60+(i-7)*72,y=top?104:238;
r.setAttribute("x",x);r.setAttribute("y",y);r.setAttribute("width",56);r.setAttribute("height",34);
r.setAttribute("rx",8);r.setAttribute("fill","none");r.setAttribute("stroke","#606558");r.setAttribute("stroke-width","1.5");
g.appendChild(r);rects.push(r);}
function paint(){rects.forEach(function(r,i){var on=i===cur;
r.setAttribute("stroke",on?"#D2FF00":"#606558");r.setAttribute("fill",on?"rgba(210,255,0,.16)":"none")});
lab.textContent="Booth "+String(cur+1).padStart(2,"0")+" / 14"}
paint();
document.getElementById("vcPrev").onclick=function(){cur=(cur+13)%14;paint()};
document.getElementById("vcNext").onclick=function(){cur=(cur+1)%14;paint()};}
/* store parallax */
document.querySelectorAll(".store-photos .sp").forEach(function(el,i){
gsap.to(el,{y:(i-1)*-46,ease:"none",scrollTrigger:{trigger:".store",start:"top bottom",end:"bottom top",scrub:1}});});
})();
(function(){var m=document.getElementById("mq1");
if(m&&!m.innerHTML){var t="";for(var i=0;i<8;i++)t+="<span>ZAYA — Saturdays only ✦ 10 PM — 3 AM ✦ Potts Point ✦&nbsp;</span>";
m.innerHTML=t;if(window.gsap)gsap.to(m,{xPercent:-50,ease:"none",duration:30,repeat:-1});}})();
(function(){var b2=document.getElementById("booths2");
if(b2){var imgs=["assets/booth.webp","assets/hero-crowd.webp","assets/bottle.webp","assets/dance.webp"],h="";
for(var i=1;i<=14;i++){var n=String(i).padStart(2,"0");
h+="<a class='booth' target='_blank' rel='noopener' href='https://wa.me/61470528741?text="+encodeURIComponent("Hi ZAYA, booth "+n+" enquiry for this Saturday")+"'>"
+"<img src='"+imgs[i%4]+"' alt='Booth "+n+"' loading='lazy'><span class='lab'>Booth <b>"+n+"</b></span></a>";}
b2.innerHTML=h;}})();

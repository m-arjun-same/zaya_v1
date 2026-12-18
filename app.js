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
var darkEls=document.querySelectorAll(".message,.story,.hall,footer,.socials.dark-sec");
if(document.body.classList.contains("dark"))document.body.classList.add("hdr-dark");
if(darkEls.length&&"IntersectionObserver" in window){
var io=new IntersectionObserver(function(es){es.forEach(function(e){
if(e.isIntersecting)document.body.classList.add("hdr-dark");
else if(!document.body.classList.contains("dark"))document.body.classList.remove("hdr-dark");});},
{rootMargin:"-30px 0px -92% 0px"});
darkEls.forEach(function(el){io.observe(el);});}

/* hero shrink + script */
var hero=document.querySelector(".hero");
if(hero){gsap.timeline({scrollTrigger:{trigger:".hero-wrap",start:"top top",end:"+=70%",scrub:1,pin:true}})
.fromTo(hero,{filter:"saturate(1)"},{scale:.86,borderRadius:28,filter:"saturate(.75)",ease:"power2.inOut"},0)
.to(".hero-name,.hero-side,.hero .ticket",{opacity:0,y:-30,ease:"none"},0)
.to(".shrink-note",{opacity:1,y:-10,ease:"none"},.45);}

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
if(rowsEl){var imgs=["assets/real/z26.webp","assets/real/z26.webp","assets/real/z26.webp","assets/real/z26.webp"];
var first=nextSaturday(),html="";
for(var i=0;i<6;i++){var d=new Date(first);d.setDate(d.getDate()+i*7);
var label=(d.getDate()===19&&d.getMonth()===11&&d.getFullYear()===2026)?"Grand <span class='ser'>opening</span>":"Saturday <span class='ser'>night</span>";
html+="<a class='row' data-img='"+imgs[i%4]+"' target='_blank' rel='noopener' href='"+WA+"?text="+encodeURIComponent("Hi ZAYA, tickets for Saturday "+d.toDateString()+" please")+"'>"
+"<span class='d'>"+pad(d.getDate())+"<br>"+d.toLocaleDateString("en-AU",{month:"short"}).toUpperCase()+"</span>"
+"<span class='t'>"+label+"</span>"
+"<span class='m'>10 PM — 3 AM<br>Potts Point</span>"
+"<span class='arrow-btn'>↗</span></a>";}
rowsEl.innerHTML=html;}

})();

/* missing-sections behaviour */
(function(){
var mq2=document.getElementById("mq2");
if(mq2){var words=["Afro House","House","Ibiza-inspired","Euro anthems","VIP booths","Bottle service","Birthdays","Saturdays only"];
var html=words.map(function(w,i){return i%2?'<span class="ser">'+w+'</span>':"<span>"+w+"</span>"}).join("");
mq2.innerHTML=html+html;
gsap.to(mq2,{xPercent:-50,ease:"none",duration:26,repeat:-1});}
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
})();
(function(){var m=document.getElementById("mq1");
if(m&&!m.innerHTML){var t="";for(var i=0;i<8;i++)t+="<span>ZAYA — Saturdays only ✦ 10 PM — 3 AM ✦ Potts Point ✦&nbsp;</span>";
m.innerHTML=t;if(window.gsap)gsap.to(m,{xPercent:-50,ease:"none",duration:30,repeat:-1});}})();
(function(){var b2=document.getElementById("booths2");
if(b2){var moments=[["real/z02","The booths"],["real/z17","The DJ"],["real/z19","Birthdays"],["real/z12","The floor"],["real/z25","Grand opening"],["real/z04","VIP"],["real/z22","Bottles"],["real/z07","Afro House"],["real/z08","The room"],["real/z28","Bottle service"],["real/z06","Lasers"],["real/z14","Sparklers"],["real/z18","Confetti"],["real/z10","Peak hour"],["real/z26","Hands up"],["real/z16","Euro anthems"]];var h="";
for(var i=1;i<=16;i++){var n=String(i).padStart(2,"0");
h+="<a class='booth' target='_blank' rel='noopener' href='https://wa.me/61470528741?text="+encodeURIComponent("Hi ZAYA, tickets and tables for this Saturday please")+"'>"
+"<img src='assets/"+moments[i-1][0]+".webp' alt='"+moments[i-1][1]+"' loading='lazy'><span class='lab'>"+moments[i-1][1]+" <b>Sat</b></span></a>";}
b2.innerHTML=h;}})();

/* booking calendar */
(function(){
var grid=document.getElementById("calGrid"); if(!grid)return;
var months=[{y:2026,m:11},{y:2027,m:0},{y:2027,m:1}],mi=0;
var sel=new Date(2026,11,19),type="Entry tickets",qty=2;
var names=["January","February","March","April","May","June","July","August","September","October","November","December"];
function isGrand(d){return d.getFullYear()===2026&&d.getMonth()===11&&d.getDate()===19}
function fmt(d){return d.toLocaleDateString("en-AU",{weekday:"long",day:"numeric",month:"short",year:"numeric"})}
function render(){
 var Y=months[mi].y,M=months[mi].m;
 document.getElementById("calTitle").innerHTML=names[M]+' <span class="ser">'+Y+'</span>';
 document.getElementById("calPrev").disabled=mi===0;
 document.getElementById("calNext").disabled=mi===months.length-1;
 var first=new Date(Y,M,1),start=(first.getDay()+6)%7,days=new Date(Y,M+1,0).getDate(),h="";
 for(var i=0;i<start;i++)h+='<div class="cal-day" style="border:none"></div>';
 for(var d=1;d<=days;d++){var dt=new Date(Y,M,d),sat=dt.getDay()===6&&dt>=new Date(2026,11,19);
  var cls="cal-day"+(sat?" sat":"")+(sat&&dt.getTime()===sel.getTime()?" sel":"")+(isGrand(dt)?" sold":"");
  var tag=sat?(isGrand(dt)?"Sold out":"ZAYA"):"";
  h+='<button class="'+cls+'" '+(sat?'data-day="'+d+'"':"disabled")+'>'+d+(tag?"<small>"+tag+"</small>":"")+"</button>";}
 grid.innerHTML=h;
 grid.querySelectorAll("[data-day]").forEach(function(b){
  b.onclick=function(){sel=new Date(Y,M,+b.dataset.day);render();panel()};});
}
function panel(){
 document.getElementById("bkDate").textContent=fmt(sel);
 document.getElementById("bkEvent").textContent=isGrand(sel)?"Grand opening":"Saturday at ZAYA";
 document.getElementById("bkStatus").textContent=isGrand(sel)?"Sold out on Eventbrite":"On sale";
 document.getElementById("bkPrice").textContent=isGrand(sel)?"$43.66":"$33.08";
 var name=document.getElementById("bkName").value.trim();
 var msg="Hi ZAYA, I'd like to book: "+type+" — "+fmt(sel)+", 10 PM–3 AM, "+qty+" guests"+(name?". Name: "+name:"")+". Please confirm availability.";
 document.getElementById("bkGo").href="https://wa.me/61470528741?text="+encodeURIComponent(msg);
}
document.getElementById("calPrev").onclick=function(){if(mi>0){mi--;render()}};
document.getElementById("calNext").onclick=function(){if(mi<months.length-1){mi++;render()}};
document.querySelectorAll("#bkTypes button").forEach(function(b){
 b.onclick=function(){document.querySelectorAll("#bkTypes button").forEach(function(x){x.classList.remove("on")});
 b.classList.add("on");type=b.dataset.type;panel()};});
document.getElementById("qMinus").onclick=function(){qty=Math.max(1,qty-1);document.getElementById("qVal").textContent=qty;panel()};
document.getElementById("qPlus").onclick=function(){qty=Math.min(30,qty+1);document.getElementById("qVal").textContent=qty;panel()};
document.getElementById("bkName").addEventListener("input",panel);
render();panel();
})();

/* story mobile: widen field so photos/quotes are readable at 390 */
if(innerWidth<820){document.querySelectorAll(".sf,.sf-quote,.sf-chip").forEach(function(el){
 var l=parseFloat(el.style.left),w=parseFloat(el.style.width);
 if(!isNaN(l))el.style.left=(l*1.5)+"vw";
 if(!isNaN(w))el.style.width=(w*1.5)+"vw";});}
/* story scrub — horizontal + bg dark→sage→cream */
(function(){
var sec=document.getElementById("story");if(!sec||!window.gsap||!window.ScrollTrigger)return;
var track=sec.querySelector(".story-track");
gsap.to(track,{x:function(){return -(track.scrollWidth-innerWidth)},ease:"none",
 scrollTrigger:{trigger:sec,start:"top top",end:function(){return "+="+(track.scrollWidth-innerWidth)},
 pin:true,scrub:1,invalidateOnRefresh:true,
 onUpdate:function(self){var p=self.progress;
  var c1=[13,12,18],c2=[36,22,58],c3=[13,12,18],c;
  if(p<.5){var t=p*2;c=c1.map(function(v,i){return Math.round(v+(c2[i]-v)*t)})}
  else{var t2=(p-.5)*2;c=c2.map(function(v,i){return Math.round(v+(c3[i]-v)*t2)})}
  sec.style.background="rgb("+c.join(",")+")";
  sec.style.color="#F4F4ED";
 }}});
})();

/* owner song + hero DJ parallax */
(function(){
var btn=document.getElementById("songBtn"),au=document.getElementById("ownerSong");
if(btn&&au){btn.addEventListener("click",function(){
 if(au.paused){au.play();document.body.classList.add("song-on");btn.querySelector(".song-ico").textContent="❚❚";}
 else{au.pause();document.body.classList.remove("song-on");btn.querySelector(".song-ico").textContent="▶";}
});}
})();

/* about play toggles owner song */
(function(){
var ap=document.getElementById("aboutPlay"),au=document.getElementById("ownerSong"),sb=document.getElementById("songBtn");
if(!ap||!au)return;
ap.addEventListener("click",function(){if(sb)sb.click();});
au.addEventListener("play",function(){ap.textContent="❚❚";});
au.addEventListener("pause",function(){ap.textContent="▶";});
})();

/* ===== proper motion system: cinematic, transform/opacity only ===== */
(function(){
if(!window.gsap||!window.ScrollTrigger)return;
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
gsap.defaults({ease:"power3.out",duration:.95});
var fine=matchMedia("(pointer:fine)").matches;

/* scroll progress */
var bar=document.createElement("div");bar.id="scrollProgress";document.body.appendChild(bar);
gsap.to(bar,{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:.3}});

/* hero intro */
if(document.querySelector(".hero")){
 var tl=gsap.timeline({delay:.5,defaults:{ease:"power4.out"}});
 tl.from("header",{y:-26,opacity:0,duration:.8},0)
   .from(".hn-ser,.hn-grot",{y:70,opacity:0,duration:1.15,stagger:.13},0)
   .from(".hero-bust",{y:90,opacity:0,duration:1.25},.15)
   .from(".hero .ticket,.hero-side,.song-btn",{y:26,opacity:0,duration:.85,stagger:.1},.55);
 /* DJ + name drift apart on scroll (inside hero shrink pin) */
 gsap.to(".hero-bust",{yPercent:6,ease:"none",
  scrollTrigger:{trigger:".hero-wrap",start:"top top",end:"+=70%",scrub:1}});
 gsap.to(".dj-glow",{opacity:.25,scale:.92,ease:"none",
  scrollTrigger:{trigger:".hero-wrap",start:"top top",end:"+=70%",scrub:1}});
 /* gentle pointer depth, desktop only */
 if(fine){
  var dj=document.querySelector(".hero-bust"),nm=document.querySelector(".hero-name"),
      tx=0,ty=0,cx=0,cy=0;
  document.querySelector(".hero").addEventListener("pointermove",function(e){
   tx=(e.clientX/innerWidth-.5)*14;ty=(e.clientY/innerHeight-.5)*-10;});
  gsap.ticker.add(function(){cx+=(tx-cx)*.045;cy+=(ty-cy)*.045;
   if(dj)dj.style.translate=cx.toFixed(2)+"px 0px";
   if(nm)nm.style.translate="0px "+cy.toFixed(2)+"px";});
 }
}

/* headings + copy reveal once, in reading order */
gsap.utils.toArray("section h1:not(.sr):not(.venue-title),section h2,section h3").forEach(function(el){
 if(el.closest(".story-manifesto"))return;
 gsap.from(el,{y:54,opacity:0,duration:1.05,
  scrollTrigger:{trigger:el,start:"top 88%",once:true}});
});
gsap.utils.toArray(".about-p,.door p,.store-head p,.partners-head p,.hall-head p,.page-intro p,.statement p,.cal-note").forEach(function(el){
 gsap.from(el,{y:30,opacity:0,duration:.9,delay:.08,
  scrollTrigger:{trigger:el,start:"top 90%",once:true}});
});

/* cards / rows stagger in batches */
ScrollTrigger.batch(".booth,.row,.season-row,.sched-row,.laurels li,.counter,.spaces-grid figure,.store-row figure,.bwcollage figure,.logo-row span",{
 start:"top 94%",
 onEnter:function(els){gsap.from(els,{y:38,opacity:0,duration:.85,stagger:.07,overwrite:true});}
});

/* image reveals: clip opens, photo settles from slight zoom */
gsap.utils.toArray(".about-media,.store-main,.page-intro img,.bridge,.fan figure,.venue-card img,.chapter img").forEach(function(el){
 gsap.fromTo(el,{clipPath:"inset(9% 6% 9% 6% round 18px)"},
  {clipPath:"inset(0% 0% 0% 0% round 18px)",duration:1.2,ease:"power4.out",
   scrollTrigger:{trigger:el,start:"top 88%",once:true}});
 var img=(el.tagName==="IMG"||el.tagName==="VIDEO")?el:el.querySelector("img,video");
 if(img)gsap.from(img,{scale:1.16,duration:1.4,ease:"power3.out",
  scrollTrigger:{trigger:el,start:"top 88%",once:true}});
});

/* scrub parallax — slow, layered, never covering text */
function par(sel,from,to,trig){
 gsap.utils.toArray(sel).forEach(function(el){
  gsap.fromTo(el,from,Object.assign({},to,{ease:"none",
   scrollTrigger:{trigger:trig||el,start:"top bottom",end:"bottom top",scrub:1.1}}));});
}
par(".bridge img",{yPercent:-9,scale:1.18},{yPercent:9,scale:1.18},".bridge");
par(".about-media video",{yPercent:-5},{yPercent:5},".about-club");
par(".store-main img",{yPercent:-5,scale:1.12},{yPercent:5,scale:1.12},".store");
par(".doors .side.l",{xPercent:-16,opacity:.4},{xPercent:0,opacity:1},".doors");
par(".doors .side.r",{xPercent:16,opacity:.4},{xPercent:0,opacity:1},".doors");
par(".partners .diag",{x:-34},{x:34},".partners");
par(".bignum b",{xPercent:3},{xPercent:-3},".bignum");
par(".foot-figure",{y:46,opacity:.35},{y:0,opacity:1},"footer");
par(".neon-l",{x:36},{x:-10},".about-club");
par(".neon-r",{x:-36},{x:10},".about-club");

/* fan: cards rise and settle into the arc once */
document.querySelectorAll(".fan").forEach(function(fan){
 var figs=fan.querySelectorAll("figure"),n=figs.length;
 figs.forEach(function(f,i){var c=i-(n-1)/2;
  gsap.from(f,{y:70,rotate:0,opacity:0,duration:1,delay:i*.07,
   scrollTrigger:{trigger:fan,start:"top 86%",once:true},
   onComplete:function(){gsap.to(f,{rotate:c*4.5,y:Math.abs(c)*14,duration:.9,ease:"power3.out"});}});
 });
});

/* story manifesto lines build as the section arrives */
gsap.utils.toArray(".story-manifesto .mline").forEach(function(l,i){
 gsap.from(l,{yPercent:60,opacity:0,duration:.9,delay:i*.07,
  scrollTrigger:{trigger:".story",start:"top 72%",once:true}});
});
})();

/* about bg video: play only while section is on screen */
(function(){
var vs=document.querySelectorAll(".about-bg-video,.about-media-video,.page-bg-video");if(!vs.length)return;
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
if(navigator.connection&&navigator.connection.saveData)return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){
 if(e.isIntersecting){var p=e.target.play();if(p)p.catch(function(){});}
 else e.target.pause();
});},{threshold:.12});
vs.forEach(function(v){io.observe(v);});
})();

/* TOMORROW grand opening: scrolling tapes + countdown */
(function(){
var stage=document.getElementById("tomorrow");if(!stage)return;
var OPEN=Date.parse("2026-12-19T11:00:00Z"),CLOSE=OPEN+5*3600e3,NOW=Date.now();
var SAT0=Date.parse("2026-12-18T13:00:00Z"); /* Sat 19 Dec 00:00 Sydney */
var state=NOW<SAT0?"tomorrow":NOW<CLOSE?"tonight":"weekly";
function nextSaturday(){
 var parts=new Intl.DateTimeFormat("en-AU",{timeZone:"Australia/Sydney",weekday:"short",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",hour12:false}).formatToParts(new Date());
 var o={};parts.forEach(function(x){o[x.type]=x.value});
 var days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],dow=days.indexOf(o.weekday);
 var add=(6-dow+7)%7;if(add===0&&+o.hour>=22)add=7;
 var base=Date.UTC(+o.year,+o.month-1,+o.day+add,22,0,0);
 /* Sydney offset at that date */
 var off=new Intl.DateTimeFormat("en-US",{timeZone:"Australia/Sydney",timeZoneName:"longOffset"}).formatToParts(new Date(base)).find(function(x){return x.type==="timeZoneName"}).value;
 var m=off.match(/GMT([+-]\d+)/),hrs=m?+m[1]:11;
 return base-hrs*3600e3;
}
var CFG={
 tomorrow:{word:"TOMORROW",kicker:"GRAND OPENING",meta:"SAT 19 DEC · 10 PM–3 AM",tape:"TOMORROW",tape2:"SAT 19 DEC",target:OPEN,label:"DOORS OPEN IN"},
 tonight:{word:"TONIGHT",kicker:"GRAND OPENING",meta:"TONIGHT · 10 PM–3 AM",tape:"TONIGHT",tape2:"GRAND OPENING",target:OPEN,label:"DOORS OPEN IN"},
 weekly:{word:"EVERY SATURDAY",kicker:"ZAYA SYDNEY",meta:"SATURDAYS · 10 PM–3 AM",tape:"EVERY SATURDAY",tape2:"SATURDAYS ONLY",target:nextSaturday(),label:"NEXT SATURDAY IN"}
}[state];
var phrase='<i>ZAYA SYDNEY</i><i>⚠</i><i>'+CFG.kicker+'</i><i>≫≫</i><i>'+CFG.tape+'</i><i>⚠</i><i>'+CFG.tape2+'</i><i>≫≫</i>';
stage.querySelectorAll(".tmr-track").forEach(function(t){t.innerHTML=phrase.repeat(6)});
var word=document.getElementById("tmrWord");
word.textContent=CFG.word;
stage.querySelector(".tmr-kicker").textContent=CFG.kicker;
stage.querySelector(".tmr-meta").textContent=CFG.meta;
var cdLabel=document.getElementById("tmrCdLabel");if(cdLabel)cdLabel.textContent=CFG.label;
word.innerHTML=[...word.textContent].map(function(c){return "<span>"+c+"</span>"}).join("");
function fit(){word.style.fontSize="100px";var w=word.scrollWidth;word.style.fontSize=Math.min(240,innerWidth*0.93/w*100)+"px"}
fit();addEventListener("resize",fit);if(document.fonts)document.fonts.ready.then(fit);
var letters=[...word.children],plate=document.getElementById("tmrPlate"),
tapes=[...stage.querySelectorAll(".tmr-tape")].map(function(el){return{el:el,track:el.firstElementChild,dir:+el.dataset.dir,speed:+el.dataset.speed,base:el.classList.contains("tmr-back")?-4:el.classList.contains("tmr-front")?-3.2:2.4}});
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,lastY=scrollY,vel=0,drift=0,px=0,py=0,tx=0,ty=0;
var copy=document.getElementById("tmrCopy"),glow=document.getElementById("tmrGlow"),bar=document.getElementById("tmrBar");
var staged=[stage.querySelector(".tmr-kicker"),stage.querySelector(".tmr-meta"),stage.querySelector(".tmr-addr"),stage.querySelector(".tmr-cta")];
stage.addEventListener("pointermove",function(e){tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2});
(function frame(){
 var r=stage.getBoundingClientRect(),vh=innerHeight;
 if(r.bottom>-vh&&r.top<vh*2){
  var p=Math.min(1,Math.max(0,-r.top/(r.height-vh)));
  var enter=Math.min(1,Math.max(0,(vh-r.top)/(vh*0.75)));
  vel+=((scrollY-lastY)-vel)*0.12;
  if(!reduced)drift+=0.55+Math.min(14,Math.abs(vel)*0.55);
  var exit=Math.min(1,Math.max(0,(p-0.78)/0.22)),now=performance.now();
  px+=(tx-px)*0.06;py+=(ty-py)*0.06;
  var skew=Math.max(-7,Math.min(7,vel*0.35));
  tapes.forEach(function(t,i){
   var w=t.track.scrollWidth/2,x=-((drift*t.speed)%w);
   var wave=reduced?0:Math.sin(now/420+i*2.1)*7;
   var slide=(1-enter)*130*t.dir+exit*-90*t.dir;
   t.track.style.transform="translateX("+(t.dir>0?x-w/2:-x-w/2)+"px)";
   t.el.style.transform="translateX("+slide+"px) rotate("+(t.base+(p-0.5)*3.4*t.dir+exit*4*t.dir)+"deg) translateY("+((p-0.5)*44*t.speed*t.dir+wave)+"px) skewX("+skew*t.dir+"deg)";
  });
  plate.style.transform="translate("+(-px*16)+"px,"+((p-0.5)*-52-py*12)+"px) rotate("+((p-0.5)*1.6+px*0.5)+"deg) scale("+(1.05+p*0.09+exit*0.06)+")";
  plate.style.filter="saturate("+(1+p*0.35)+") brightness("+(1-exit*0.45)+")";
  if(glow)glow.style.opacity=0.45+enter*0.55-exit*0.7;
  if(bar)bar.style.transform="scaleX("+p+")";
  if(copy){copy.style.opacity=1-exit*0.92;
   copy.style.transform="translate("+(px*12)+"px,calc(-50% + "+((1-enter)*70-exit*90+py*8)+"px)) scale("+(1-exit*0.09)+")";}
  staged.forEach(function(el,i){
   if(!el)return;var q=Math.min(1,Math.max(0,enter*1.7-0.25-i*0.16));
   el.style.opacity=q;el.style.transform="translateY("+((1-q)*30)+"px)";});
  letters.forEach(function(s,i){
   var q=Math.min(1,Math.max(0,enter*1.5-i*0.07));
   var idle=reduced?0:Math.sin(now/520+i*0.85)*3.5*q;
   s.style.opacity=q;
   s.style.transform="translateY("+((1-q)*52+idle-exit*i*7)+"px) rotate("+((1-q)*4-exit*3)+"deg) skewX("+skew+"deg) scale("+(1+Math.abs(skew)*0.008)+")";
  });
 }
 lastY=scrollY;requestAnimationFrame(frame);
})();
var target=CFG.target,cd=document.getElementById("tmrCd");
setInterval(function(){
 if(state==="tonight"&&Date.now()>=OPEN){if(cdLabel)cdLabel.textContent="DOORS";cd.textContent="OPEN NOW";return}
 var s=Math.max(0,Math.floor((target-Date.now())/1000)),d=Math.floor(s/86400);s%=86400;
 function pad(n){return String(n).padStart(2,"0")}
 cd.textContent=(d?d+"D ":"")+pad(Math.floor(s/3600))+":"+pad(Math.floor(s%3600/60))+":"+pad(s%60);
},250);
})();

/* diagonal character section: panels slide, character parallax */
(function(){
var sec=document.getElementById("saturdayNights");if(!sec||!sec.classList.contains("diag-sec"))return;
var panels=[...sec.querySelectorAll(".diag-panel")],char=sec.querySelector("#diagCharWrap"),
list=[...sec.querySelectorAll(".diag-list > *")],name=sec.querySelector(".diag-name");
var CHARS=[
{img:"assets/char-dj.png",name:"The DJ",sub:"AFRO HOUSE · HOUSE · IBIZA ANTHEMS",panels:["z22","z05","z23","z20"]},
{img:"assets/char-host.png",name:"The Host",sub:"STEVIE MELANI · OWNER · EVERY SATURDAY",panels:["z17","z12","z14","z08"]},
{img:"assets/char-vip.png",name:"The VIP",sub:"BOOTHS · BOTTLE SERVICE · BOOK DIRECT",panels:["z04","z22","z28","z26"]},
{img:"assets/char-birthday.png",name:"The Birthday Star",sub:"BIRTHDAY PACKAGES · YOUR NIGHT, YOUR TABLE",panels:["z19","z18","z25","z10"]},
{img:"assets/hero-visor2.png",name:"The Protagonist",sub:"YOU · THIS SATURDAY · 10 PM — 3 AM",panels:["z16","z27","z29","z30"]}];
var items=[...sec.querySelectorAll(".diag-item")],cur=0,timer=null;
var imgA=document.getElementById("diagChar"),imgB=document.getElementById("diagCharB"),front=imgA,back=imgB;
function show(n){
 if(n===cur&&front.src)return;
 cur=n;var c=CHARS[n];
 items.forEach(function(el,i){el.classList.toggle("on",i===n)});
 /* character slides in from the diagonal slide, old one slides out opposite */
 back.src=c.img;
 back.style.transition="none";
 back.style.transform="translateX(calc(-50% - 46%)) translateY(7%) rotate(-5deg)";
 back.style.opacity="0";
 requestAnimationFrame(function(){requestAnimationFrame(function(){
  back.style.transition="";
  back.style.transform="translateX(-50%) translateY(0) rotate(0deg)";
  back.style.opacity="1";
  front.style.transform="translateX(calc(-50% + 34%)) translateY(-4%) rotate(4deg)";
  front.style.opacity="0";
 })});
 var t=front;front=back;back=t;
 document.getElementById("diagName").textContent=c.name;
 document.getElementById("diagSub").textContent=c.sub;
 /* slide images slide inside their diagonal panels, staggered */
 panels.forEach(function(el,i){
  var img=el.querySelector("img");
  img.animate([{transform:"scale(1.18) translateY(0)",opacity:1},
   {transform:"scale(1.18) translateY(-9%)",opacity:0,offset:.45},
   {transform:"scale(1.18) translateY(9%)",opacity:0,offset:.55},
   {transform:"scale(1.18) translateY(0)",opacity:1}],
   {duration:760,delay:i*90,easing:"cubic-bezier(.22,1,.36,1)"});
  setTimeout(function(){img.src="assets/real/"+c.panels[i]+".webp"},340+i*90);
 });
}
function cycle(){clearInterval(timer);timer=setInterval(function(){
 var r=sec.getBoundingClientRect();
 if(r.top<innerHeight&&r.bottom>0)show((cur+1)%CHARS.length);
},3600)}
items.forEach(function(el,i){
 el.addEventListener("click",function(){show(i);cycle()});
 el.addEventListener("pointerenter",function(){if(matchMedia("(hover:hover)").matches){show(i);cycle()}});
});
cycle();
var reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
var px=0,py=0,tx=0,ty=0,lastY=scrollY,vel=0;
sec.addEventListener("pointermove",function(e){tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2});
(function frame(){
 var vh=innerHeight,r=sec.getBoundingClientRect();
 vel+=((scrollY-lastY)-vel)*0.12;lastY=scrollY;
 if(r.bottom>-vh&&r.top<vh*2){
  var p=Math.min(1,Math.max(0,-r.top/(r.height-vh)));
  var enter=Math.min(1,Math.max(0,(vh-r.top)/(vh*0.8)));
  px+=(tx-px)*0.055;py+=(ty-py)*0.055;
  var skew=reduced?0:Math.max(-5,Math.min(5,vel*0.28));
  panels.forEach(function(el,i){
   var dir=i%2?1:-1,depth=0.5+i*0.28;
   el.style.transform="translate("+(dir*(1-enter)*90+px*-18*depth)+"px,"+((p-0.5)*-130*depth)+"px) skewX("+skew+"deg)";
   el.style.opacity=0.35+enter*0.65;
  });
  char.style.transform="translateX(calc(-50% + "+(px*16)+"px)) translateY("+((1-enter)*80+(p-0.5)*-24+py*8)+"px) rotate("+(px*0.7)+"deg) scale("+(0.94+p*0.1)+")";
  list.forEach(function(el,i){
   var q=Math.min(1,Math.max(0,enter*1.6-i*0.13));
   el.style.opacity=q;el.style.transform="translateX("+((1-q)*-34)+"px)";});
  if(name){name.style.opacity=enter;
   name.style.transform="translateX(-50%) translateY("+((1-enter)*36)+"px)";}
 }
 requestAnimationFrame(frame);
})();
})();

/* accordion characters: hover/tap expands diagonal panel exact like video */
(function(){
var sec=document.getElementById("saturdayNights");if(!sec||!sec.classList.contains("acc-sec"))return;
var panels=[...sec.querySelectorAll(".acc-panel")],items=[...sec.querySelectorAll(".acc-item")],cur=0,timer=null;
function show(n){
 cur=n;
 panels.forEach(function(el,i){el.classList.toggle("on",i===n)});
 items.forEach(function(el,i){el.classList.toggle("on",i===n)});
}
function cycle(){clearInterval(timer);timer=setInterval(function(){
 var r=sec.getBoundingClientRect();
 if(r.top<innerHeight&&r.bottom>0)show((cur+1)%panels.length);
},3400)}
panels.concat(items).forEach(function(el){
 var n=+el.dataset.c;
 el.addEventListener("pointerenter",function(){if(matchMedia("(hover:hover)").matches){show(n);cycle()}});
 el.addEventListener("click",function(){show(n);cycle()});
});
cycle();
})();

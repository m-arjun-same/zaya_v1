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
ctx.closePath();ctx.fillStyle=i%2?"rgba(216,222,210,.38)":"rgba(227,231,220,.45)";ctx.fill();});
requestAnimationFrame(draw);})();}

/* hero shrink + script */
var hero=document.querySelector(".hero");
if(hero){gsap.timeline({scrollTrigger:{trigger:".hero-wrap",start:"top top",end:"+=110%",scrub:1,pin:true}})
.fromTo(hero,{filter:"saturate(1)"},{scale:.62,borderRadius:26,filter:"saturate(.35)",ease:"power2.inOut"},0)
.to(".hero-name,.hero-side,.hero .ticket",{opacity:0,y:-30,ease:"none"},0)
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
if(b2){var moments=[["real/z02","The booths"],["real/z17","The DJ"],["real/z19","Birthdays"],["real/z12","The floor"],["real/z25","Grand opening"],["real/z04","VIP"],["real/z22","Bottles"],["real/z07","Afro House"],["real/z08","The room"],["real/z28","Bottle service"],["real/z06","Lasers"],["real/z14","Sparklers"],["real/z18","Confetti"],["real/z10","Peak hour"],["real/z26","Hands up"],["real/z16","Euro anthems"]];var h="";
for(var i=1;i<=16;i++){var n=String(i).padStart(2,"0");
h+="<a class='booth' target='_blank' rel='noopener' href='https://wa.me/61470528741?text="+encodeURIComponent("Hi ZAYA, tickets and tables for this Saturday please")+"'>"
+"<img src='assets/"+moments[i-1][0]+".webp' alt='"+moments[i-1][1]+"' loading='lazy'><span class='lab'>"+moments[i-1][1]+" <b>Sat</b></span></a>";}
b2.innerHTML=h;}})();

/* Hero helmet effect — own WebGL: fluid cursor reveals visor portrait.
   Behaviour/values learned from mirror study: movement intensity .075,
   ease .025, hover reveal 1.5s expo, bg #F8F8F3, lime #D2FF00,
   cursor tones #CFD2C5/#E8E8DF, outline #CBCBB9. */
(function(){
var cv=document.getElementById("heroGL"); if(!cv)return;
var gl=cv.getContext("webgl",{alpha:false,antialias:true}); if(!gl)return;
var hero=document.querySelector(".hero");
function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(s));return null}return s}
var vs=sh(gl.VERTEX_SHADER,"attribute vec2 p;varying vec2 vUv;void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}");
var fs=sh(gl.FRAGMENT_SHADER,`
precision highp float;varying vec2 vUv;
uniform sampler2D tHead,tVisor,tFluid;
uniform float uTime,uHover,uAspect;uniform vec2 uTilt;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p*=2.03;a*=.5;}return v;}
void main(){
 vec2 uv=vUv;
 float n=fbm(uv*vec2(uAspect,1.)*3.+vec2(uTime*.03,uTime*.02));
 vec3 bg=mix(vec3(.973,.973,.953),vec3(.949,.949,.918),smoothstep(.35,.75,n));
 bg=mix(bg,vec3(.824,1.,0.),smoothstep(.80,.94,n)*.10);
 float contour=smoothstep(.012,.0,abs(fract(n*7.)-.5)-.44);
 bg=mix(bg,vec3(.796,.796,.725),contour*.16);
 float fluid=texture2D(tFluid,uv).r;
 vec2 duv=uv+vec2(n-.5)*.012*(0.5+fluid*2.2);
 float ph=0.96; float pw=ph*0.83/uAspect;
 vec2 puv=vec2((duv.x-.5)/pw+.5+uTilt.x,(duv.y-0.0)/ph+uTilt.y);
 float inside=step(0.,puv.x)*step(puv.x,1.)*step(0.,puv.y)*step(puv.y,1.);

 vec4 head=texture2D(tHead,puv);
 vec4 visor=texture2D(tVisor,puv);
 float reveal=clamp(fluid*2.4+uHover,0.,1.);
 reveal=smoothstep(.08,.42,reveal);
 float edge=smoothstep(.10,.18,fluid)*(1.-smoothstep(.30,.55,fluid));
 vec4 person=mix(head,visor,reveal);
 vec3 col=bg;
 col=mix(col,vec3(.812,.824,.773),edge*inside*person.a*.8);
 col=mix(col,person.rgb,inside*person.a);
 gl_FragColor=vec4(col,1.);
}`);
if(!vs||!fs)return;
var prog=gl.createProgram();gl.attachShader(prog,vs);gl.attachShader(prog,fs);gl.linkProgram(prog);
if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return;
gl.useProgram(prog);
var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
var loc=gl.getAttribLocation(prog,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
function tex(unit){var t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t}
function loadTex(unit,src,done){var t=tex(unit),img=new Image();
img.onload=function(){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);done&&done()};
img.src=src;return t}
var ready=0;function onReady(){if(++ready===2)hero.classList.add("gl-on")}
loadTex(0,"assets/hero-bust2.png",onReady);
loadTex(1,"assets/hero-visor2.png",onReady);
/* fluid trail canvas */
var fc=document.createElement("canvas");fc.width=256;fc.height=256;
var fx=fc.getContext("2d");fx.fillStyle="#000";fx.fillRect(0,0,256,256);
var fluidTex=tex(2);
var mouse={x:.5,y:.55,px:.5,py:.55,down:false};
hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();
mouse.x=(e.clientX-r.left)/r.width;mouse.y=1-(e.clientY-r.top)/r.height;});
hero.addEventListener("touchmove",function(e){var t=e.touches[0],r=hero.getBoundingClientRect();
mouse.x=(t.clientX-r.left)/r.width;mouse.y=1-(t.clientY-r.top)/r.height;},{passive:true});
var hover={v:0};
var ticket=document.querySelector(".hero .ticket");
if(ticket){ticket.addEventListener("mouseenter",function(){
gsap.to(hover,{v:1,duration:1.5,ease:"expo.inOut",overwrite:true})});
ticket.addEventListener("mouseleave",function(){
gsap.to(hover,{v:0,duration:1.5,ease:"expo.inOut",overwrite:true})});}
var U={};["tHead","tVisor","tFluid","uTime","uHover","uAspect","uTilt"].forEach(function(n){U[n]=gl.getUniformLocation(prog,n)});
gl.uniform1i(U.tHead,0);gl.uniform1i(U.tVisor,1);gl.uniform1i(U.tFluid,2);
var tilt={x:0,y:0},start=performance.now(),demo=0;
setTimeout(function(){var t0=performance.now();
(function sweep(now){var t=(now-t0)/1600;if(t>1)return;
mouse.x=.28+.44*t;mouse.y=.62-.22*Math.sin(t*Math.PI);
requestAnimationFrame(sweep)})(t0)},900);
function resize(){var r=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
cv.width=r.width*d;cv.height=r.height*d;gl.viewport(0,0,cv.width,cv.height)}
resize();addEventListener("resize",resize);
(function frame(now){
 requestAnimationFrame(frame);
 if(ready<2)return;
 /* fade trail */
 fx.globalCompositeOperation="source-over";fx.fillStyle="rgba(0,0,0,0.022)";fx.fillRect(0,0,256,256);
 var dx=mouse.x-mouse.px,dy=mouse.y-mouse.py,speed=Math.hypot(dx,dy);
 if(speed>0.0004){var steps=Math.min(24,Math.ceil(speed*220));
  for(var i=0;i<steps;i++){var t=i/steps,x=(mouse.px+dx*t)*256,y=(1-(mouse.py+dy*t))*256;
   var rad=26+Math.min(46,speed*420);
   var g=fx.createRadialGradient(x,y,0,x,y,rad);
   g.addColorStop(0,"rgba(255,255,255,0.9)");g.addColorStop(1,"rgba(255,255,255,0)");
   fx.fillStyle=g;fx.beginPath();fx.arc(x,y,rad,0,7);fx.fill();}}
 mouse.px=mouse.x;mouse.py=mouse.y;
 gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,fluidTex);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,fc);
 tilt.x+=(((mouse.x-.5)*.075)-tilt.x)*.09;
 tilt.y+=(((mouse.y-.5)*-.05)-tilt.y)*.09;
 gl.uniform1f(U.uTime,(now-start)/1000);
 gl.uniform1f(U.uHover,hover.v);
 gl.uniform1f(U.uAspect,cv.width/cv.height);
 gl.uniform2f(U.uTilt,tilt.x,tilt.y);
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
})(performance.now());
})();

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

/* motion layer — reveal, clip, parallax, progress, magnetic */
(function(){

var targets=document.querySelectorAll("section h1,section h2,.manifesto p,.cal-wrap,.book-panel,.venue-cta,.soc-links,.meta-row,.bk-types,.spaces-grid figure");
targets.forEach(function(el,i){el.classList.add("rv");el.style.transitionDelay=(i%4)*70+"ms"});
document.querySelectorAll("figure,.bridge,.collage figure,.fan figure").forEach(function(el){el.classList.add("rv-img")});
var io=new IntersectionObserver(function(es){es.forEach(function(e){
 if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".rv,.rv-img").forEach(function(el){io.observe(el)});
/* parallax on big images */
var px=[].slice.call(document.querySelectorAll(".bridge img,.collage img,.spaces-grid img"));
if(px.length&&matchMedia("(pointer:fine)").matches){
 var tick=false;
 addEventListener("scroll",function(){if(tick)return;tick=true;
  requestAnimationFrame(function(){tick=false;
   px.forEach(function(img){var r=img.parentElement.getBoundingClientRect();
    if(r.bottom<0||r.top>innerHeight)return;
    var p=(r.top+r.height/2-innerHeight/2)/innerHeight;
    img.style.translate="0 "+(p*-26)+"px"})})},{passive:true});
}
/* magnetic pills */
if(matchMedia("(pointer:fine)").matches){
 document.querySelectorAll(".pill,.menu-btn").forEach(function(el){
  el.addEventListener("mousemove",function(e){var r=el.getBoundingClientRect();
   el.style.transform="translate("+((e.clientX-r.left-r.width/2)*.18)+"px,"+((e.clientY-r.top-r.height/2)*.28)+"px)"});
  el.addEventListener("mouseleave",function(){el.style.transform=""});
 });
}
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
  var c1=[40,44,32],c2=[150,156,138],c3=[244,244,237],c;
  if(p<.5){var t=p*2;c=c1.map(function(v,i){return Math.round(v+(c2[i]-v)*t)})}
  else{var t2=(p-.5)*2;c=c2.map(function(v,i){return Math.round(v+(c3[i]-v)*t2)})}
  sec.style.background="rgb("+c.join(",")+")";
  sec.style.color=p>.62?"#282C20":"#F4F4ED";
 }}});
})();

/* scrubbed reveals (replace timed feel) + hall column parallax */
(function(){
if(!window.gsap||!window.ScrollTrigger)return;
document.querySelectorAll(".rv").forEach(function(el){
 gsap.fromTo(el,{y:60,opacity:0},{y:0,opacity:1,ease:"none",
  scrollTrigger:{trigger:el,start:"top 92%",end:"top 62%",scrub:1}});
});
var booths=document.querySelectorAll(".booths .booth");
booths.forEach(function(b,i){
 gsap.to(b,{y:(i%2? -70:30),ease:"none",
  scrollTrigger:{trigger:b.parentElement,start:"top bottom",end:"bottom top",scrub:1}});
});
})();
/* manifesto line build, scrubbed */
(function(){
if(!window.gsap||!window.ScrollTrigger)return;
var lines=document.querySelectorAll(".story-manifesto .mline");
lines.forEach(function(l,i){
 gsap.fromTo(l,{yPercent:110,opacity:0},{yPercent:0,opacity:1,ease:"power3.out",
  scrollTrigger:{trigger:".story",start:"top 78%",end:"top 18%",scrub:1}});
});
})();

/* owner song + hero DJ parallax */
(function(){
var btn=document.getElementById("songBtn"),au=document.getElementById("ownerSong");
if(btn&&au){btn.addEventListener("click",function(){
 if(au.paused){au.play();document.body.classList.add("song-on");btn.querySelector(".song-ico").textContent="❚❚";}
 else{au.pause();document.body.classList.remove("song-on");btn.querySelector(".song-ico").textContent="▶";}
});}
var hero=document.querySelector(".hero"),dj=document.querySelector(".hero-bust");
if(hero&&dj&&matchMedia("(pointer:fine)").matches){
 hero.addEventListener("mousemove",function(e){
  var x=(e.clientX/innerWidth-.5)*18,y=(e.clientY/innerHeight-.5)*10;
  dj.style.translate=x+"px "+y+"px";
 });
}
})();

/* about play toggles owner song */
(function(){
var ap=document.getElementById("aboutPlay"),au=document.getElementById("ownerSong"),sb=document.getElementById("songBtn");
if(!ap||!au)return;
ap.addEventListener("click",function(){if(sb)sb.click();});
au.addEventListener("play",function(){ap.textContent="❚❚";});
au.addEventListener("pause",function(){ap.textContent="▶";});
})();

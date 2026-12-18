/* Venue flip catalogue — own-code WebGL page bend, ctlg-style hero */
(function(){
"use strict";
var PAGES=[
 {name:"MAIN ROOM",kicker:"36 Bayswater Rd",caption:"The floor, the lasers, the drop — every Saturday 10 PM to 3 AM.",video:"assets/venue/main-room.mp4",poster:"assets/real/z24.webp"},
 {name:"VIP BOOTHS",kicker:"Tables",caption:"Fourteen booths around the floor. Book direct on WhatsApp.",video:"assets/venue/vip-booths.mp4",poster:"assets/real/z25.webp"},
 {name:"DJ BOOTH",kicker:"The sound",caption:"Afro House, House, Ibiza-inspired and Euro anthems.",video:"assets/venue/dj-booth.mp4",poster:"assets/real/z26.webp"},
 {name:"BOTTLE SERVICE",kicker:"Premium",caption:"Sparklers and ceremony at your table.",video:"assets/venue/bottle-service.mp4",poster:"assets/real/z27.webp"},
 {name:"BIRTHDAYS",kicker:"Exclusive events",caption:"Your night, handled direct — no dead forms.",video:"assets/venue/birthdays.mp4",poster:"assets/real/z28.webp"},
 {name:"DANCEFLOOR",kicker:"Saturdays only",caption:"Hands up til close. 18+ only.",video:"assets/venue/dancefloor.mp4",poster:"assets/real/z29.webp"},
 {name:"THE BOOTHS",kicker:"Party hall",caption:"Where the night lands between drops.",video:"assets/venue/the-booths.mp4",poster:"assets/real/z30.webp"}
];
var stage=document.getElementById("venueStage"),canvas=document.getElementById("venueGL");
if(!stage||!canvas)return;
var nameEl=document.getElementById("venueName"),kickEl=document.getElementById("venueKicker"),
    countEl=document.getElementById("venueCount"),capEl=document.getElementById("venueCaption"),
    cursor=document.getElementById("venueCursor"),loader=document.getElementById("venueLoader"),
    pct=document.getElementById("venuePct");

/* videos */
var ready=0;
var vids=PAGES.map(function(p,i){
 var v=document.createElement("video");
 v.muted=true;v.loop=true;v.playsInline=true;v.preload=i<2?"auto":"metadata";
 v.poster=p.poster;v.src=p.video;v.setAttribute("aria-hidden","true");
 v.addEventListener("canplay",function(){ready++;pct.textContent=Math.round(ready/PAGES.length*100)+"%";
   if(ready>=2)finishLoad();});
 return v;
});
var loaded=false;
function finishLoad(){if(loaded)return;loaded=true;pct.textContent="100%";
 setTimeout(function(){loader.classList.add("done");document.body.classList.add("venue-in");},250);}
setTimeout(finishLoad,3500); /* never trap the page */

/* editorial grid below */
var grid=document.getElementById("venueGrid");
PAGES.forEach(function(p,i){
 var a=document.createElement("button");a.type="button";a.className="venue-cell vc"+i;
 a.innerHTML='<img src="'+p.poster+'" alt="'+p.name+'"><span class="venue-cell-t">'+p.name+'</span><span class="venue-cell-w">&#10148; FLIP TO PAGE</span>';
 a.addEventListener("click",function(){
   var far=window.scrollY>window.innerHeight*0.5;
   window.scrollTo({top:0,behavior:"smooth"});
   /* flip AFTER reaching hero so the flip is seen, not finished during scroll */
   setTimeout(function(){goTo(i);},far?750:60);
 });
 grid.appendChild(a);
});

/* WebGL */
var gl=canvas.getContext("webgl",{alpha:true,antialias:true});
if(!gl){ /* fallback: poster image page */
 canvas.outerHTML='<img class="venue-fallback" src="'+PAGES[0].poster+'" alt="ZAYA venue">';
 finishLoad();return;
}
var VS=[
"attribute vec2 aUv;varying vec2 vUv;varying float vShade;varying float vZ;",
"uniform float uFlip;uniform float uDir;uniform vec2 uTilt;uniform float uLift;",
"void main(){vUv=aUv;",
" float x=aUv.x; float mx=uDir>0.0?x:1.0-x;",
" float fold=1.0-uFlip*1.22;",
" float r=0.17; float nx=mx; float z=0.0; float shade=1.0;",
" if(uFlip>0.001 && mx>fold){",
"   float d=mx-fold; float ang=min(d/r,3.14159);",
"   nx=fold+sin(ang)*r - max(0.0,d-3.14159*r)*0.9;",
"   z=(1.0-cos(ang))*r;",
"   shade=0.35+0.65*abs(cos(ang));",
" }",
" float px=uDir>0.0?nx:1.0-nx;",
" vec2 pos=vec2(px*2.0-1.0,aUv.y*2.0-1.0);",
" float persp=mix(1.045,0.875,aUv.y);", /* trapezoid: bottom wide, top narrow */
" pos.x*=0.90*persp; pos.y*=0.94;",
" pos.x+=uTilt.x*(aUv.y-0.5)*0.05; pos.y+=uTilt.y*(aUv.x-0.5)*0.03;",
" pos.y+=z*0.10*(aUv.y-0.35);",
" vShade=shade; vZ=z;",
" pos*=1.0+uLift*0.007; gl_Position=vec4(pos,-z*0.6-uLift*0.02,1.0);}"
].join("\n");
var FS=[
"precision mediump float;varying vec2 vUv;varying float vShade;varying float vZ;",
"uniform sampler2D uTex;uniform vec2 uCover;uniform float uDark;",
"void main(){vec2 uv=(vUv-0.5)*uCover+0.5;",
" vec4 c=texture2D(uTex,uv);",
" float edge=smoothstep(0.0,0.012,vUv.x)*smoothstep(1.0,0.988,vUv.x)*smoothstep(0.0,0.012,vUv.y)*smoothstep(1.0,0.988,vUv.y);",
" float grad=mix(0.82,1.0,vUv.y);",
" gl_FragColor=vec4(c.rgb*vShade*grad*uDark,edge);}"
].join("\n");
function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;}
var prog=gl.createProgram();
gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));
gl.linkProgram(prog);gl.useProgram(prog);
var U={};["uFlip","uDir","uTilt","uLift","uTex","uCover","uDark"].forEach(function(n){U[n]=gl.getUniformLocation(prog,n);});
/* grid geometry */
var SEGX=110,SEGY=56,verts=[],idx=[];
for(var y=0;y<=SEGY;y++)for(var x=0;x<=SEGX;x++)verts.push(x/SEGX,y/SEGY);
for(var y2=0;y2<SEGY;y2++)for(var x2=0;x2<SEGX;x2++){
 var a=y2*(SEGX+1)+x2,b=a+1,c=a+SEGX+1,d=c+1;idx.push(a,c,b,b,c,d);}
var vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
var ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);
gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
var aUv=gl.getAttribLocation(prog,"aUv");
gl.enableVertexAttribArray(aUv);gl.vertexAttribPointer(aUv,2,gl.FLOAT,false,0,0);
gl.enable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
function makeTex(){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([10,10,12,255]));
 return t;}
var tex=vids.map(makeTex);
function upload(i){var v=vids[i];if(v.readyState<2)return;
 gl.bindTexture(gl.TEXTURE_2D,tex[i]);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v);}catch(e){}}

/* state */
var cur=0,flip=0,dir=1,anim=null,targetPage=null,tilt={x:0,y:0},tiltT={x:0,y:0};
function pad(n){return (n<10?"0":"")+n;}
function setMeta(i){nameEl.textContent=PAGES[i].name;kickEl.textContent=PAGES[i].kicker;
 capEl.textContent=PAGES[i].caption;countEl.textContent=pad(i+1)+" / "+pad(PAGES.length);}
function playOnly(){vids.forEach(function(v,i){
 var want=i===cur||i===(cur+1)%PAGES.length||i===(cur+PAGES.length-1)%PAGES.length;
 if(want){var p=v.play();if(p)p.catch(function(){});}else v.pause();});}
setMeta(0);playOnly();

function resize(){var r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
 canvas.width=Math.round(r.width*d);canvas.height=Math.round(r.height*d);
 gl.viewport(0,0,canvas.width,canvas.height);}
addEventListener("resize",resize);resize();

function cover(i){var v=vids[i],va=(v.videoWidth||1280)/(v.videoHeight||720),
 pa=(canvas.width/canvas.height)*(0.90*2)/(0.94*2)*1.0;
 /* plane aspect vs video aspect -> crop the longer axis */
 if(va>pa)return[pa/va,1];return[1,va/pa];}
function drawLayer(i,flipAmt,d,dark,lift){
 upload(i);
 gl.uniform1f(U.uFlip,flipAmt);gl.uniform1f(U.uDir,d);
 gl.uniform2f(U.uTilt,tilt.x,tilt.y);gl.uniform1f(U.uDark,dark);gl.uniform1f(U.uLift,lift||0);
 var cv=cover(i);gl.uniform2f(U.uCover,cv[0],cv[1]);
 gl.bindTexture(gl.TEXTURE_2D,tex[i]);gl.uniform1i(U.uTex,0);
 gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
}
var inView=true;
new IntersectionObserver(function(es){inView=es[0].isIntersecting;
 if(inView)playOnly();else vids.forEach(function(v){v.pause();});},{threshold:.05}).observe(stage);
function frame(){
 requestAnimationFrame(frame);
 if(!inView)return;
 tilt.x+=(tiltT.x-tilt.x)*0.06;tilt.y+=(tiltT.y-tilt.y)*0.06;
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 if(flip>0.001){
   var under=targetPage!==null?targetPage:(dir>0?(cur+1)%PAGES.length:(cur+PAGES.length-1)%PAGES.length);
   drawLayer(under,0,1,0.92);
   drawLayer(cur,flip,dir,1,1);
 }else drawLayer(cur,0,1,1);
}
frame();

/* flip control */
function ease(t){return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
function animateFlip(d,from,done,target){
 if(anim)cancelAnimationFrame(anim);
 targetPage=(target===undefined?null:target);
 dir=d;var t0=performance.now(),dur=980*(1-from);
 function step(now){var t=Math.min(1,(now-t0)/dur);
   flip=from+(1-from)*ease(t);
   if(t<1)anim=requestAnimationFrame(step);
   else{anim=null;flip=0;cur=targetPage!==null?targetPage:(cur+d+PAGES.length)%PAGES.length;targetPage=null;setMeta(cur);playOnly();if(done)done();}}
 anim=requestAnimationFrame(step);
}
function goTo(i){if(i===cur)return;
 if(anim){cancelAnimationFrame(anim);anim=null;flip=0;targetPage=null;}
 /* one direct flip straight to the tapped page */
 animateFlip(i>cur?1:-1,0,null,i);}
stage.addEventListener("pointermove",function(e){
 var r=stage.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 cursor.style.transform="translate("+(x+14)+"px,"+(y-8)+"px)";
 cursor.textContent=x>r.width/2?"FLIP PAGE >>":"<< FLIP PAGE";
 tiltT.x=(x/r.width-0.5)*2;tiltT.y=(y/r.height-0.5)*2;
 if(drag){var dx=(e.clientX-drag.x)/r.width;
   flip=Math.max(0,Math.min(1,Math.abs(dx)*1.6));dir=dx<0?1:-1;}
});
stage.addEventListener("pointerleave",function(){tiltT.x=0;tiltT.y=0;});
var drag=null;
stage.addEventListener("pointerdown",function(e){if(anim)return;
 drag={x:e.clientX,t:performance.now()};stage.setPointerCapture(e.pointerId);});
stage.addEventListener("pointerup",function(e){
 if(!drag)return;var r=stage.getBoundingClientRect(),dx=(e.clientX-drag.x)/r.width;
 var wasDrag=Math.abs(dx)>0.04;drag=null;
 if(anim)return;
 if(wasDrag){
   if(flip>0.28)animateFlip(dir,flip);
   else{ /* spring back */
     var from=flip,t0=performance.now();
     (function back(now){var t=Math.min(1,(now-t0)/380);flip=from*(1-ease(t));
       if(t<1)anim=requestAnimationFrame(back);else{anim=null;flip=0;}})(t0);
   }
 }else{
   var x=e.clientX-r.left;
   animateFlip(x>r.width/2?1:-1,0);
 }
});
addEventListener("keydown",function(e){
 if(anim)return;
 if(e.key==="ArrowRight")animateFlip(1,0);
 if(e.key==="ArrowLeft")animateFlip(-1,0);
});
/* manifesto unfold on scroll */
if(window.gsap&&window.ScrollTrigger){
 gsap.registerPlugin(ScrollTrigger);
 gsap.fromTo(".venue-manifesto p",{scaleY:.18,opacity:.25,transformOrigin:"top left"},
  {scaleY:1,opacity:1,ease:"power3.out",
   scrollTrigger:{trigger:".venue-manifesto",start:"top 92%",end:"top 38%",scrub:1}});
 gsap.utils.toArray(".venue-cell").forEach(function(el){
  gsap.fromTo(el,{y:60,opacity:0},{y:0,opacity:1,duration:.95,ease:"power3.out",
   scrollTrigger:{trigger:el,start:"top 94%",once:true}});});
}
})();

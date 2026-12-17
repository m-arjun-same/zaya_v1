/* 3d-curved-carousel — pasted component ported line-by-line to vanilla JS
   (site stack has no React/Tailwind/shadcn). Shaders, spring, bend, drag,
   flick, intro, chromatic split kept exact. Content-only change: slides. */
(function(){
function wrap(i,n){return n>0?((i%n)+n)%n:0}
function offsetOf(i,pos,n){if(n<=0)return 0;return wrap(i-pos+n/2,n)-n/2}
function restFor(pos,velocity,max){max=max||3;var t=pos+Math.max(-max,Math.min(max,velocity*0.18));return Math.round(t)}
function springStep(pos,vel,target,dt,omega){omega=omega||11;var a=(target-pos)*omega*omega-vel*2*omega;var v=vel+a*dt;return[pos+v*dt,v]}
function cardSize(w,h){var cw=Math.min(w<640?w*0.56:w*0.22,h*0.34);return[Math.round(cw),Math.round(cw*1.25)]}
function pad2(n){return n<10?"0"+n:String(n)}
var VERT="attribute vec2 aPos;" +
  "uniform vec2 uRes;uniform vec2 uSize;uniform float uX;uniform float uBend;uniform float uVel;uniform float uIntro;uniform float uLift;" +
  "varying vec2 vUv;varying float vX;" +
  "void main(){" +
  "vec2 p=vec2(uX+(aPos.x-.5)*uSize.x,(aPos.y-.5)*uSize.y);" +
  "p.y-=(1.-uIntro)*uSize.y*.9;" +
  "vec2 n=p/(uRes*.5);" +
  "float x=clamp(n.x,-1.4,1.4);" +
  "n.y*=1.+uBend*x*x;" +
  "n.y+=uVel*.05*sin(aPos.x*3.14159)*(aPos.y-.5);" +
  "n.x*=1.-.06*uBend*x*x;n.y+=uLift;" +
  "vUv=aPos;vX=x;" +
  "gl_Position=vec4(n,0.,1.);}";
var FRAG="precision highp float;" +
  "uniform sampler2D uTex;uniform vec2 uSize;uniform float uAspect;uniform float uVel;uniform float uIntro;uniform float uShift;uniform float uReady;" +
  "varying vec2 vUv;varying float vX;" +
  "float box(vec2 q,vec2 b,float r){vec2 d=abs(q)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}" +
  "void main(){" +
  "float a=uSize.x/uSize.y;vec2 uv=vUv-.5;" +
  "if(uAspect>a)uv.x*=a/uAspect;else uv.y*=uAspect/a;" +
  "uv=uv/1.12+.5;uv.x+=uShift;" +
  "float ca=(.0012+.0045*vX*vX)*(1.+abs(uVel)*1.2);" +
  "vec3 c=vec3(texture2D(uTex,uv+vec2(ca,0.)).r,texture2D(uTex,uv).g,texture2D(uTex,uv-vec2(ca,0.)).b);" +
  "c=mix(vec3(.11,.11,.12),c,uReady);" +
  "c*=1.-.42*min(1.,vX*vX);" +
  "float d=box((vUv-.5)*uSize,uSize*.5,14.);" +
  "float rim=smoothstep(-5.,0.,d);" +
  "c+=rim*.10;" +
  "c+=.07*smoothstep(.55,1.,vUv.y)*(1.-abs(vX));" +
  "float al=smoothstep(.75,-.75,d)*uIntro;" +
  "gl_FragColor=vec4(c*al,al);}";
var CSS=".clc-root{position:relative;width:100%;overflow:hidden;isolation:isolate;outline:none;user-select:none;-webkit-user-select:none;font-family:ui-sans-serif,system-ui,sans-serif}" +
  ".clc-root:focus-visible{box-shadow:inset 0 0 0 2px var(--clc-ink)}" +
  ".clc-glow{position:absolute;inset:-20%;background:radial-gradient(50% 40% at 50% 46%,rgba(255,240,220,.07),transparent 70%);pointer-events:none}" +
  ".clc-grain{position:absolute;inset:0;opacity:.07;mix-blend-mode:overlay;pointer-events:none;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}" +
  ".clc-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y}" +
  ".clc-canvas:active{cursor:grabbing}" +
  ".clc-top{position:absolute;left:clamp(20px,4vw,48px);right:clamp(20px,4vw,48px);top:clamp(18px,3.4vw,36px);display:flex;justify-content:space-between;align-items:center;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--clc-ink);opacity:.62;pointer-events:none}" +
  ".clc-top b{font-weight:500;letter-spacing:.14em}" +
  ".clc-copy{position:absolute;left:clamp(20px,4vw,48px);bottom:clamp(22px,4vw,44px);max-width:min(560px,70%);color:var(--clc-ink);pointer-events:none}" +
  ".clc-kicker{display:block;font-size:11px;letter-spacing:.24em;text-transform:uppercase;opacity:.55;margin-bottom:10px}" +
  ".clc-title{font-family:var(--clc-font);font-weight:400;font-size:clamp(44px,7.2vw,104px);line-height:.92;letter-spacing:-.02em;margin:0;display:block}" +
  ".clc-ch{display:inline-block;transform:translateY(105%) rotate(6deg);opacity:0;transition:transform .9s cubic-bezier(.2,.9,.1,1),opacity .6s ease}" +
  ".clc-line{display:block;overflow:hidden;padding-bottom:.06em}" +
  ".clc-in .clc-ch{transform:none;opacity:1}" +
  ".clc-cap{display:block;margin-top:14px;font-size:14px;line-height:1.5;opacity:0;transform:translateY(10px);transition:opacity .7s ease .25s,transform .7s cubic-bezier(.2,.9,.1,1) .25s;max-width:34ch}" +
  ".clc-in .clc-cap{opacity:.66;transform:none}" +
  ".clc-ctl{position:absolute;right:clamp(20px,4vw,48px);bottom:clamp(22px,4vw,44px);display:flex;flex-direction:column;align-items:flex-end;gap:16px;color:var(--clc-ink)}" +
  ".clc-count{font-size:12px;letter-spacing:.18em;font-variant-numeric:tabular-nums;opacity:.8}" +
  ".clc-count i{font-style:normal;opacity:.45}" +
  ".clc-bar{width:132px;height:2px;border-radius:2px;background:color-mix(in srgb,var(--clc-ink) 16%,transparent);overflow:hidden}" +
  ".clc-bar>span{display:block;height:100%;width:100%;background:var(--clc-ink);transform-origin:0 50%;transition:transform .7s cubic-bezier(.2,.9,.1,1)}" +
  ".clc-btns{display:flex;gap:10px}" +
  ".clc-btn{width:46px;height:46px;border-radius:999px;display:grid;place-items:center;color:var(--clc-ink);cursor:pointer;" +
  "background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.14);" +
  "box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 10px 30px -10px rgba(0,0,0,.7);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);" +
  "transition:transform .35s cubic-bezier(.3,1.6,.5,1),background .3s ease,border-color .3s ease}" +
  ".clc-btn:hover{transform:translateY(-2px) scale(1.06);background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,.06));border-color:rgba(255,255,255,.3)}" +
  ".clc-btn:active{transform:scale(.94)}" +
  ".clc-btn:focus-visible{outline:2px solid var(--clc-ink);outline-offset:3px}" +
  ".clc-btn svg{width:18px;height:18px}" +
  ".clc-fallback{position:absolute;left:50%;top:50%;width:min(62vw,360px);aspect-ratio:4/5;transform:translate(-50%,-50%);object-fit:cover;border-radius:14px;max-width:none}" +
  ".clc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  "@media (max-width:640px){.clc-copy{max-width:calc(100% - 40px);bottom:96px}.clc-ctl{flex-direction:row;align-items:center;left:20px;justify-content:space-between}.clc-bar{width:96px}}" +
  "@media (prefers-reduced-motion:reduce){.clc-ch,.clc-cap,.clc-bar>span,.clc-btn{transition:opacity .2s ease}.clc-ch{transform:none}.clc-cap{transform:none}}";
function grid(segX,segY){var out=[];for(var y=0;y<segY;y++)for(var x=0;x<segX;x++){
var x0=x/segX,x1=(x+1)/segX,y0=y/segY,y1=(y+1)/segY;
out.push(x0,y0,x1,y0,x0,y1,x0,y1,x1,y0,x1,y1)}return new Float32Array(out)}
window.CurvedLensCarousel=function(root,slides,opts){
opts=opts||{};var bend=opts.bend!=null?opts.bend:0.55,label=opts.label||"ZAYA — The Venue";
var n=slides.length;
root.classList.add("clc-root");root.style.height=opts.height||"100svh";
root.style.background=opts.background||"#111112";
root.style.setProperty("--clc-ink",opts.ink||"#F4F4ED");
root.style.setProperty("--clc-font","'Playfair Display',Georgia,serif");
root.tabIndex=0;root.setAttribute("role","region");root.setAttribute("aria-roledescription","carousel");
root.innerHTML='<style>'+CSS+'</style><div class="clc-glow"></div><canvas class="clc-canvas"></canvas><div class="clc-grain"></div>'
+'<div class="clc-top"><b>'+label+'</b><span>Drag to wander</span></div>'
+'<div class="clc-copywrap"></div>'
+'<div class="clc-ctl"><span class="clc-count"></span><span class="clc-bar"><span></span></span>'
+'<div class="clc-btns"><button type="button" class="clc-btn" aria-label="Previous slide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>'
+'<button type="button" class="clc-btn" aria-label="Next slide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button></div></div>';
var canvas=root.querySelector(".clc-canvas"),copyWrap=root.querySelector(".clc-copywrap");
var countEl=root.querySelector(".clc-count"),barEl=root.querySelector(".clc-bar>span");
function chars(text,base){var words=text.split(" "),out="",len=0;
words.forEach(function(word,w){out+='<span style="display:inline-block;white-space:nowrap">';
word.split("").forEach(function(ch,i){out+='<span class="clc-ch" style="transition-delay:'+(base+(len+i)*24)+'ms">'+ch+'</span>'});
out+='</span>';len+=word.length+1;if(w<words.length-1)out+=' '});return out}
var shown=false,index=0;
function setCopy(i){var s=slides[i];
copyWrap.innerHTML='<div class="clc-copy" aria-live="polite">'
+(s.kicker?'<span class="clc-kicker">'+s.kicker+'</span>':'')
+'<h2 class="clc-title"><span class="clc-line">'+chars(s.title,60)+'</span></h2>'
+(s.caption?'<span class="clc-cap">'+s.caption+'</span>':'')+'</div>';
countEl.innerHTML=pad2(i+1)+' <i>/ '+pad2(n)+'</i>';
barEl.style.transform="scaleX("+((i+1)/n)+")";
if(shown)requestAnimationFrame(function(){requestAnimationFrame(function(){
var c=copyWrap.querySelector(".clc-copy");if(c)c.classList.add("clc-in")})});}
setCopy(0);
var gl=canvas.getContext("webgl",{premultipliedAlpha:true,antialias:true,alpha:true});
if(!gl){canvas.insertAdjacentHTML("afterend",'<img class="clc-fallback" src="'+slides[0].image+'" alt="">');shown=true;setCopy(0);return}
function shader(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s}
var prog=gl.createProgram();
gl.attachShader(prog,shader(gl.VERTEX_SHADER,VERT));
gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,FRAG));
gl.linkProgram(prog);
if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){console.warn("3d-curved-carousel: "+gl.getProgramInfoLog(prog));return}
gl.useProgram(prog);
var mesh=grid(36,12),buf=gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.STATIC_DRAW);
var loc=gl.getAttribLocation(prog,"aPos");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
var u={};["uRes","uSize","uX","uBend","uVel","uIntro","uTex","uAspect","uShift","uReady","uLift"].forEach(function(k){u[k]=gl.getUniformLocation(prog,k)});
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
var tex=slides.map(function(s){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([28,28,30,255]));
[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]]
.forEach(function(pv){gl.texParameteri(gl.TEXTURE_2D,pv[0],pv[1])});
var entry={t:t,aspect:0.8,ready:false},img=new Image();img.decoding="async";
img.onload=function(){gl.bindTexture(gl.TEXTURE_2D,t);
gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
entry.aspect=img.naturalWidth/img.naturalHeight;entry.ready=true;kick()};
img.src=s.image;return entry});
var W=1,H=1,dpr=1,cw=1,ch=1,gap=1,pos=0,vel=0,target=0;
var intro=reduced.matches?1:0,introStart=-1;
var dragging=false,dragX=0,dragPos=0,lastX=0,lastT=0,flick=0,raf=0,last=0,visible=true,current=0;
function resize(w,h){W=Math.max(1,w);H=Math.max(1,h);dpr=Math.min(2,window.devicePixelRatio||1);
canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
var cs=cardSize(W,H);cw=cs[0];ch=cs[1];gap=cw*0.14;
gl.viewport(0,0,canvas.width,canvas.height);kick()}
function draw(){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
gl.uniform2f(u.uRes,W,H);gl.uniform2f(u.uSize,cw,ch);gl.uniform1f(u.uBend,bend);
gl.uniform1f(u.uVel,reduced.matches?0:Math.max(-1,Math.min(1,vel*0.12)));
gl.uniform1f(u.uLift,W<640?0.3:0.15);
var step=cw+gap;
for(var i=0;i<n;i++){var d=offsetOf(i,pos,n),x=d*step;
if(Math.abs(x)>W*0.5+step*1.5)continue;
var order=Math.abs(d),t=Math.max(0,Math.min(1,(intro-order*0.12)/0.6)),e=1-Math.pow(1-t,3);
gl.bindTexture(gl.TEXTURE_2D,tex[i].t);
gl.uniform1f(u.uX,x);gl.uniform1f(u.uIntro,e);gl.uniform1f(u.uAspect,tex[i].aspect);
gl.uniform1f(u.uReady,tex[i].ready?1:0);
gl.uniform1f(u.uShift,Math.max(-0.05,Math.min(0.05,-d*0.035)));
gl.drawArrays(gl.TRIANGLES,0,mesh.length/2)}}
function frame(now){raf=0;var dt=last?Math.min(0.05,(now-last)/1000):1/60;last=now;
if(intro<1){if(introStart<0)introStart=now;intro=Math.min(1.5,(now-introStart)/1100);if(intro>=1.5)intro=1}
if(!dragging){if(reduced.matches){pos=target;vel=0}
else{var sv=springStep(pos,vel,target,dt);pos=sv[0];vel=sv[1]}}
var idx=wrap(Math.round(pos),n);
if(idx!==current){current=idx;index=idx;setCopy(idx)}
draw();
var settled=!dragging&&Math.abs(target-pos)<0.0005&&Math.abs(vel)<0.001&&(intro>=1||reduced.matches);
if(settled){pos=target;draw();last=0}
else if(visible)raf=requestAnimationFrame(frame)}
function kick(){if(!raf&&visible)raf=requestAnimationFrame(frame)}
function go(dir){target=Math.round(target)+dir;kick()}
root.querySelectorAll(".clc-btn")[0].onclick=function(){go(-1)};
root.querySelectorAll(".clc-btn")[1].onclick=function(){go(1)};
canvas.addEventListener("pointerdown",function(e){if(e.button!==0)return;
dragging=true;dragX=lastX=e.clientX;lastT=e.timeStamp;dragPos=pos;flick=0;
canvas.setPointerCapture(e.pointerId);kick()});
canvas.addEventListener("pointermove",function(e){if(!dragging)return;
var step=cw+gap,p=dragPos-(e.clientX-dragX)/step;
var dts=Math.max(1,e.timeStamp-lastT)/1000;
flick=flick*0.6+(-(e.clientX-lastX)/step/dts)*0.4;vel=flick;
lastX=e.clientX;lastT=e.timeStamp;pos=p;kick()});
function onUp(){if(!dragging)return;dragging=false;target=restFor(pos,flick);vel=flick;kick()}
canvas.addEventListener("pointerup",onUp);canvas.addEventListener("pointercancel",onUp);
root.addEventListener("keydown",function(e){
if(e.key==="ArrowRight")go(1);else if(e.key==="ArrowLeft")go(-1);else return;e.preventDefault()});
new ResizeObserver(function(en){var r=en[0].contentRect;resize(r.width,r.height)}).observe(root);
new IntersectionObserver(function(en){visible=en[0].isIntersecting;
if(visible){shown=true;setCopy(index);kick()}}).observe(root);
};
})();

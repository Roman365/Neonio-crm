// Сцени на сторінках послуг: рухаються разом із гортанням.
(function(){var d=document,s=d.querySelector(".scn");if(!s)return;
var calm=matchMedia("(prefers-reduced-motion:reduce)").matches,cl=function(x){return x<0?0:x>1?1:x},seg=function(p,a,b){return cl((p-a)/(b-a))},es=function(x){return x*x*(3-2*x)},mix=function(a,b,k){return a+(b-a)*k};
var st=s.querySelector(".stg"),li=s.querySelectorAll(".pt li"),b=s.dataset.b.split(",").map(Number),fab=d.querySelector(".fab"),$=function(q){return[].slice.call(st.querySelectorAll(q))},V=function(k,v){st.style.setProperty("--"+k,v)};
var S={
neon:function(){var on=$(".on path"),g=st.querySelector(".gsg"),of=g.querySelector(".of"),L=[g.querySelector(".gl"),g.querySelector(".co"),g.querySelector(".on")],im=g.querySelector("img"),C=["#fff6ec","#ff2be0","#2aa8ff","#2bf07a","#ffd22e","#ff3b2f","#fff6ec"],c="";
 return function(p){of.style.opacity=seg(p,.02,.08)*(1-seg(p,.3,.4));var dr=seg(p,.05,.3);on.forEach(function(e,i){e.style.strokeDashoffset=(1.02-1.02*cl((dr-e.dataset.i*.75)/.25)).toFixed(3)});
  var out=1-seg(p,.84,.93);L[0].style.opacity=.6*seg(p,.29,.35)*out;L[1].style.opacity=.7*seg(p,.29,.35)*out;L[2].style.opacity=out;im.style.opacity=seg(p,.76,.88);
  var k=C[p<.36?0:Math.min(6,1+Math.floor((p-.36)/.066))];if(k!==c){c=k;g.style.setProperty("--c",k)}g.style.transform="scale("+mix(.94,1.02,p).toFixed(4)+")"}},
halo:function(){return function(p){var o=es(seg(p,.04,.28))*(1-es(seg(p,.6,.84)));V("d",o.toFixed(3));V("ry",mix(0,-46,o).toFixed(2)+"deg");V("rx",mix(0,12,o).toFixed(2)+"deg");V("sc",mix(1,.8,o).toFixed(3));V("l",seg(p,.32,.42).toFixed(3));V("h",(seg(p,.36,.5)*.55+seg(p,.64,.86)*.45).toFixed(3))}},
rgb:function(){var im=$("img"),e=st.querySelector(".eco"),n=-1;return function(p){var k=p<.26?0:p<.44?1:p<.62?2:p<.8?3:4;if(k!==n){n=k;im.forEach(function(x,i){x.classList.toggle("on",i===k)})}e.style.setProperty("--z",mix(.93,1,es(seg(p,0,.3))).toFixed(4))}},
box:function(){return function(p){var o=es(seg(p,.05,.28))*(1-es(seg(p,.5,.76)));V("d",o.toFixed(3));V("ry",mix(-14,-52,o).toFixed(2)+"deg");V("rx",mix(4,14,o).toFixed(2)+"deg");V("sc",mix(.94,.62,o).toFixed(3));V("mvx",mix(0,15,o).toFixed(2)+"em");V("l",seg(p,.26,.36).toFixed(3));V("g",seg(p,.36,.72).toFixed(3))}},
cut:function(){var src=$(".tp path"),ct=st.querySelector(".ct"),tl=st.querySelector(".tl0"),len=src.map(function(e){return e.getTotalLength()}),W=[.06,.06,.36,.52],a=0,T=W.map(function(w){var r=[a,a+w];a+=w;return r}),cp=src.map(function(e){var c=e.cloneNode();ct.appendChild(c);return c});
 return function(p){var q=seg(p,.24,.76),on=q>0&&q<1;cp.forEach(function(c,i){var k=seg(q,T[i][0],T[i][1]);c.style.strokeDasharray=len[i]+" "+len[i];c.style.strokeDashoffset=len[i]*(1-k);if(on&&q>=T[i][0]&&q<=T[i][1]){var z=src[i].getPointAtLength(len[i]*k);tl.setAttribute("transform","translate("+z.x.toFixed(2)+" "+z.y.toFixed(2)+")")}});tl.style.opacity=on?1:0;V("t",seg(p,.02,.12).toFixed(3));V("o",es(seg(p,.79,.95)).toFixed(3))}},
prn:function(){var ly=$(".ly"),nz=st.querySelector(".nz"),n=ly.length;return function(p){var q=seg(p,.24,.76)*n,k=Math.floor(q),f=q-k,on=q>0&&q<n;ly.forEach(function(e,i){e.classList.toggle("up",i<k||k>=n);e.classList.toggle("gh",i>=k&&k<n&&p>.03&&(i%4===0||i===n-1))});
  if(k<n&&on){ly[k].classList.add("up")}var x=k%2?78-56*f:22+56*f,y=50+30*Math.sin(f*Math.PI*4);nz.style.transform="translate3d("+x.toFixed(2)+"em,"+y.toFixed(2)+"em,"+(k*1.5+2).toFixed(2)+"em)";nz.style.opacity=on?1:0;
  V("rx",mix(58,50,seg(p,.76,1)).toFixed(2)+"deg");V("rz",mix(-28,-8,es(p)).toFixed(2)+"deg");V("sc",mix(.8,.9,seg(p,.76,1)).toFixed(3))}}
}[s.dataset.scene]();
var cur=0,act=-1,run=0;
function step(k){if(k===act)return;act=k;li.forEach(function(e,i){e.classList.toggle("on",i===k)})}
function frame(){run=0;var r=s.getBoundingClientRect(),h=innerHeight;if(fab)fab.classList.toggle("on",r.bottom<h*.4);if(r.top>h||r.bottom<0)return;
 var t=cl(-r.top/(r.height-h)),more=false;if(calm)cur=t<.33?b[0]*.95:t<.66?b[1]*.97:1;else{cur+=(t-cur)*.2;if(Math.abs(t-cur)>.0006)more=true;else cur=t}
 S(cur);step(cur<b[0]?0:cur<b[1]?1:2);if(more)go()}
function go(){if(!run)run=requestAnimationFrame(frame)}
S(0);step(0);addEventListener("scroll",go,{passive:true});addEventListener("resize",go);go()})();

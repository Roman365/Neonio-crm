// Анімації головної: вивіски вмикаються, текст загоряється, ескіз стає готовою вивіскою.
(function(){var d=document,q=function(s){return d.querySelector(s)},calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
var cl=function(x){return x<0?0:x>1?1:x},seg=function(p,a,b){return cl((p-a)/(b-a))};
var hero=q(".sg.hero");
// світло йде по трубці з рівною швидкістю, штрих за штрихом, а сяйво на стіні наростає слідом
(function(){if(calm){hero.classList.add("go");return}
var G=[[0,1,2],[3,4],[5,6,7,8],[9],[10],[11]],T=[].map.call(hero.querySelectorAll(".nt"),function(g,i){var p=[].slice.call(g.children),c=d.getElementById("nw"+i),L=c.getTotalLength();p.forEach(function(e){e.style.strokeDasharray=L+" "+(L+40);e.style.strokeDashoffset=L});g.style.visibility="hidden";return{g:g,c:c,p:p,L:L,k:-1}}),
gl=[].slice.call(hero.querySelectorAll(".ng")),hd=hero.querySelector(".nh"),vb=hero.querySelector("svg").viewBox.baseVal,at=0,GAP=26,t0=0,D=3400,TAIL=1100;
T.forEach(function(s){s.a=at;at+=s.L+GAP});var all=at-GAP;
var wg=G.map(function(g){return{a:T[g[0]].a,b:T[g[g.length-1]].a+T[g[g.length-1]].L}});gl.forEach(function(e){e.style.opacity=0});hero.classList.add("go");
function ez(x){return x<.12?x*x/.2112:x>.88?1-(1-x)*(1-x)/.2112:(x-.06)/.88}
function sm(x){x=cl(x);return x*x*(3-2*x)}
function fr(t){if(!t0)t0=t;var e=t-t0,x=cl(e/D),pos=ez(x)*all,tail=sm((e-D)/TAIL),cur=null;
 T.forEach(function(s){var k=cl((pos-s.a)/s.L);if(k>0&&k<1)cur=s;if(k===s.k)return;s.k=k;s.g.style.visibility=k>0?"visible":"hidden";s.p.forEach(function(p){p.style.strokeDashoffset=(s.L*(1-k)).toFixed(1)})});
 gl.forEach(function(g,i){g.style.opacity=(.4*sm((pos-wg[i].a)/(wg[i].b-wg[i].a+90))+.22*tail).toFixed(3)});
 if(cur){var c=cur.c.getPointAtLength(cur.L*cur.k),w=hero.clientWidth/vb.width;hd.style.transform="translate3d("+(c.x*w).toFixed(1)+"px,"+(c.y*w).toFixed(1)+"px,0)"}
 hd.style.opacity=x<1?(sm(e/300)*(cur?1:.6)).toFixed(2):(1-sm((e-D)/420)).toFixed(2);
 if(e<D+TAIL)requestAnimationFrame(fr);else{gl.forEach(function(g){g.style.opacity=""});hd.remove();hero.classList.add("lit")}}
requestAnimationFrame(function(){requestAnimationFrame(fr)})})();
var see=d.querySelectorAll(".sg.see");
if("IntersectionObserver"in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("go");io.unobserve(e.target)}})},{threshold:.35});see.forEach(function(e){io.observe(e)})}else see.forEach(function(e){e.classList.add("go")});

var lit=q(".lit"),ws=[].slice.call(lit.querySelectorAll("span")),proc=q(".proc"),ps=q(".ps"),li=d.querySelectorAll(".pt li"),day=q(".day"),h0=q(".h0"),pc=0,act=-1,run=0;
var tubes=[].slice.call(ps.querySelectorAll(".on path")),ti=tubes.map(function(e){return parseFloat(e.style.getPropertyValue("--i"))||0}),fab=q(".fab");
function step(k){if(k===act)return;act=k;li.forEach(function(e,i){e.classList.toggle("on",i===k)})}
function draw(p){var s=ps.style;
 s.setProperty("--sk",seg(p,.02,.1)*(1-seg(p,.42,.56)));
 var dr=seg(p,.26,.56);tubes.forEach(function(e,i){e.style.strokeDashoffset=(1.02-1.02*cl((dr-ti[i]*.7)/.3)).toFixed(3)});s.setProperty("--gw",seg(p,.54,.62)*(1-seg(p,.76,.86)));
 s.setProperty("--ph",seg(p,.7,.82));s.setProperty("--ln",1-seg(p,.76,.86));
 s.transform="scale("+(.94+.1*p).toFixed(4)+")";step(p<.27?0:p<.68?1:2)}
function frame(){run=0;var vh=innerHeight,more=false,r;
 if(!calm){
  r=h0.getBoundingClientRect();if(r.bottom>0){var k=cl(-r.top/r.height);hero.style.transform="translate3d(0,"+(k*90).toFixed(1)+"px,0) scale("+(1+k*.1).toFixed(4)+")";hero.style.opacity=(1-k*.75).toFixed(3)}
  r=lit.getBoundingClientRect();if(r.top<vh&&r.bottom>0){var p=cl((vh*.82-r.top)/(r.height+vh*.34)),n=ws.length;ws.forEach(function(w,i){w.style.setProperty("--o",(.16+.84*cl(p*(n+3)-i)).toFixed(3))})}
  r=day.getBoundingClientRect();if(r.top<vh&&r.bottom>0)day.style.setProperty("--s",(.92+.08*cl((vh-r.top)/(vh*.7))).toFixed(4));
 }
 r=proc.getBoundingClientRect();if(r.top<vh&&r.bottom>0){var t=cl(-r.top/(r.height-vh));if(calm)pc=t<.33?.2:t<.66?.66:1;else{pc+=(t-pc)*.2;if(Math.abs(t-pc)>.0006)more=true;else pc=t}draw(pc)}
 if(fab)fab.classList.toggle("on",r.bottom<vh*.4);
 if(more)go()}
function go(){if(!run)run=requestAnimationFrame(frame)}
addEventListener("scroll",go,{passive:true});addEventListener("resize",go);go();

// ціна м'яко змінюється
var cp=q("#cp");if(cp&&!calm)new MutationObserver(function(){cp.classList.remove("tick");void cp.offsetWidth;cp.classList.add("tick")}).observe(cp,{childList:true,characterData:true,subtree:true});

// стрічка робіт
var st=q(".strip"),bs=d.querySelectorAll(".wk-b button");
function ends(){bs[0].disabled=st.scrollLeft<8;bs[1].disabled=st.scrollLeft>st.scrollWidth-st.clientWidth-8}
bs.forEach(function(b){b.addEventListener("click",function(){var g=st.querySelector(".gi");st.scrollBy({left:+b.dataset.d*(g.offsetWidth+16)*Math.max(1,Math.floor(st.clientWidth/(g.offsetWidth+16))-1),behavior:calm?"auto":"smooth"})})});
st.addEventListener("scroll",ends,{passive:true});addEventListener("resize",ends);ends();

// фото роботи біля курсора у списку послуг
if(!calm&&matchMedia("(hover:hover) and (pointer:fine)").matches){var pv=d.createElement("div"),im=new Image();pv.className="pv";im.alt="";pv.appendChild(im);d.body.appendChild(pv);var x=0,y=0,tx=0,ty=0,on=false,rf=0;
 var mv=function(){rf=0;x+=(tx-x)*.16;y+=(ty-y)*.16;pv.style.transform="translate3d("+x.toFixed(1)+"px,"+y.toFixed(1)+"px,0)";if(on||Math.abs(tx-x)>.5)rf=requestAnimationFrame(mv)};
 d.querySelectorAll(".sl a").forEach(function(a){a.addEventListener("pointerenter",function(e){if(!a.dataset.img){pv.classList.remove("on");on=false;return}im.src=a.dataset.img;at(e);if(!on){x=tx;y=ty}on=true;pv.classList.add("on");if(!rf)rf=requestAnimationFrame(mv)});a.addEventListener("pointermove",at);a.addEventListener("pointerleave",function(){on=false;pv.classList.remove("on")})});
 function at(e){tx=Math.min(Math.max(e.clientX+28,innerWidth*.7),innerWidth-290);ty=Math.max(12,Math.min(e.clientY-170,innerHeight-360))}
 addEventListener("scroll",function(){on=false;pv.classList.remove("on")},{passive:true})}
})();

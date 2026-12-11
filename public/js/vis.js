// Візуалізатор неонової вивіски: текст, колір, шрифт, вигин, анімація, підкладка, тло.
(function(){
var $=function(s){return document.querySelector(s)},cv=$("#vz"),cx;if(!cv)return;cx=cv.getContext("2d");
var A=-1880,B=62.93,MIN=2200,SPREAD=0.3;
// Ціна за довжиною неону: FIX + довжина(м) × PM. Підібрано за ~180 виконаними замовленнями у гривні (лінійна підгонка).
// Для довідки: матеріали неону (стрічка 1 см 40,72 + силікон 6 мм 36,55) ≈ 77,27 грн/м, це лише собівартість.
var PM=985,FIX=1736,SPREAD2=0.2,PA=0,MINP=2200;
// Ціни можна міняти в CRM (Калькулятор → «Візуалізатор сайту»): вони публікуються в документ pub/vis.
import("https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js").then(function(a){return import("https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js").then(function(f){var app=a.getApps().length?a.getApp():a.initializeApp({apiKey:"AIzaSyCgE4JKUCAQJqTXDdnBSabGOVJK8IhNUpA",authDomain:"neonio-a0e8b.firebaseapp.com",projectId:"neonio-a0e8b"});return f.getDoc(f.doc(f.getFirestore(app),"pub/vis"))})}).then(function(d){var x=d&&d.exists&&d.exists()&&d.data();if(!x)return;if(+x.pm>0)PM=+x.pm;if(x.pa>=0)PA=+x.pa||0;if(x.fix>=0)FIX=+x.fix||0;if(+x.min>0)MINP=+x.min;if(+x.sp>0)SPREAD2=+x.sp/100;redraw()}).catch(function(){});
var COL=[["#f7c98b","Теплий білий"],["#e6f1ff","Холодний білий"],["#ff2d3a","Червоний"],["#ff4fb0","Рожевий"],["#9b4dff","Фіолетовий"],["#2f5bff","Синій"],["#4fc3ff","Блакитний"],["#3ddc6b","Зелений"],["#ffe14a","Жовтий"],["#ff8a2a","Помаранчевий"]];
var FONTS=[["Marck Script","c"],["Pacifico","c"],["Lobster","c"],["Caveat","c"],["Bad Script","c"],["Comfortaa","p"],["Russo One","p"],["Oswald","p"],["Jura","p"],["Rubik","p"],["Montserrat Alternates","p"],["Russo One","d"],["Rubik","d"],["Oswald","d"],["Lobster","d"],["Montserrat Alternates","d"]];
var S={text:"Твій неон",ci:3,fi:0,grp:"c",h:20,arc:0,anim:"none",back:"fig",off:8,bc:"clear",bg:"dark",on:true};
var BGS={dark:"Темний",brick:"Цегла",wall:"Бетон",light:"Світла стіна"};
var W=1400,H=800;cv.width=W;cv.height=H;
var bgc={};function bgCanvas(k){if(bgc[k])return bgc[k];var c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d");
 if(k==="dark"){var r=g.createRadialGradient(W/2,H/2,50,W/2,H/2,W*.7);r.addColorStop(0,"#1b1b22");r.addColorStop(1,"#08080b");g.fillStyle=r;g.fillRect(0,0,W,H)}
 else if(k==="brick"){g.fillStyle="#1a1210";g.fillRect(0,0,W,H);var bh=44,bw=110,rs=function(n){return(Math.sin(n*12.9898)*43758.5453)%1};for(var y=0,row=0;y<H;y+=bh,row++)for(var x=-(row%2)*bw/2;x<W;x+=bw){var v=Math.abs(rs(x*.13+y*.7));g.fillStyle="rgb("+(52+v*26|0)+","+(30+v*14|0)+","+(26+v*10|0)+")";g.fillRect(x+3,y+3,bw-6,bh-6)}var d=g.createRadialGradient(W/2,H/2,100,W/2,H/2,W*.7);d.addColorStop(0,"rgba(0,0,0,0)");d.addColorStop(1,"rgba(0,0,0,.65)");g.fillStyle=d;g.fillRect(0,0,W,H)}
 else if(k==="wall"){g.fillStyle="#3a3c42";g.fillRect(0,0,W,H);for(var i=0;i<9000;i++){g.fillStyle="rgba("+(Math.random()<.5?"255,255,255":"0,0,0")+","+Math.random()*.06+")";g.fillRect(Math.random()*W,Math.random()*H,2,2)}var e=g.createRadialGradient(W/2,H/2,100,W/2,H/2,W*.7);e.addColorStop(0,"rgba(0,0,0,0)");e.addColorStop(1,"rgba(0,0,0,.5)");g.fillStyle=e;g.fillRect(0,0,W,H)}
 else{var l=g.createLinearGradient(0,0,0,H);l.addColorStop(0,"#e7e4df");l.addColorStop(1,"#cfcac3");g.fillStyle=l;g.fillRect(0,0,W,H)}
 return bgc[k]=c}
function lighten(c,k){var n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;r=Math.round(r+(255-r)*k);g=Math.round(g+(255-g)*k);b=Math.round(b+(255-b)*k);return"rgb("+r+","+g+","+b+")"}
function hsl(h){return"hsl("+(((h%360)+360)%360)+",100%,60%)"}
function fontStr(f,px){return(f[1]==="p"||f[1]==="d"?"700 ":"400 ")+px+'px "'+f[0]+'", sans-serif'}
// Розкладка: повертає символи з позиціями
function layout(g,o){
 var lines=o.text.split("\n").map(function(s){return s.replace(/\s+$/,"")}).filter(function(s,i,a){return s.length||a.length===1});if(!lines.length)lines=[""];
 var f=FONTS[o.fi],base=100;g.font=fontStr(f,base);
 var ws=lines.map(function(l){return g.measureText(l).width}),w0=Math.max.apply(null,ws.concat([1])),lh=base*1.2,h0=lines.length*lh;
 var arcPad=Math.abs(o.arc)/100*w0*.18;
 var s=Math.min((o.W*.8)/w0,(o.H*.55-arcPad*.4)/h0);if(s>3)s=3;
 var px=base*s,L=px*1.2,tw=w0*s,th=lines.length*L;
 var chars=[],cy0=o.H/2-th/2+L/2,cx0=o.W/2,mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;
 g.font=fontStr(f,px);
 lines.forEach(function(line,li){var cy=cy0+li*L,tot=g.measureText(line).width,th2=o.arc/100*Math.PI*.9,R=Math.abs(th2)>.01?tot/th2:0,acc=0;
  for(var i=0;i<line.length;i++){var ch=line[i],cw=g.measureText(ch).width,mid=acc+cw/2-tot/2,x,y,rot=0;acc+=cw;
   if(R){var a=mid/R;x=cx0+R*Math.sin(a);y=cy+R*(1-Math.cos(a));rot=a}else{x=cx0+mid;y=cy}
   if(ch!==" "){chars.push({ch:ch,x:x,y:y,rot:rot,i:chars.length});mnx=Math.min(mnx,x-px*.4);mxx=Math.max(mxx,x+px*.4);mny=Math.min(mny,y-px*.55);mxy=Math.max(mxy,y+px*.5)}}});
 var bw=Math.max(mxx-mnx,1),bh=Math.max(mxy-mny,1),cmpp=o.h/Math.max(th,1);
 return{chars:chars,px:px,f:f,bbox:{x:mnx,y:mny,w:bw,h:bh},wcm:Math.round(bw*cmpp),hcm:Math.round(Math.max(bh*cmpp,o.h)),cmpp:cmpp,th:th}}
function glyph(g,c,fn){g.save();g.translate(c.x,c.y);g.rotate(c.rot);g.textAlign="center";g.textBaseline="middle";fn(c.ch);g.restore()}
function colorFor(o,n,idx,t,base){
 var m=o.anim;if(m==="rgb")return{c:hsl(t*70),a:1};if(m==="rainbow")return{c:hsl(t*40+idx*360/Math.max(n,1)),a:1};
 if(m==="chase"){var head=(t*7)%n,d=Math.abs(idx-head);d=Math.min(d,n-d);return{c:base,a:.2+.8*Math.max(0,1-d/3)}}
 if(m==="fill"){var p=((t*.5)%1.5)*n;return{c:base,a:idx<p?1:.18}}
 if(m==="twinkle"){var v=Math.sin(t*4+idx*2.3)*Math.sin(t*2.7+idx*1.1);return{c:base,a:v>.3?1:.35}}
 return{c:base,a:1}}
// Довжина неону: периметр контуру літер ділимо на 2 (центральна лінія); для «подвійної лінії» береться весь периметр.
var LC={},AC={};
function backArea(L,o){if(o.back==="none")return 0;var offcm=o.off/10;if(o.back==="rect"){var b=L.bbox;return(b.w*L.cmpp+2*offcm)*(b.h*L.cmpp+2*offcm)/1e4}
 var key=[o.text,o.fi,o.arc,o.h,o.off,o.W,o.H].join("|");if(AC[key]!==undefined)return AC[key];var SC=1,b=L.bbox,pad=Math.ceil(L.px*.3+offcm/L.cmpp),x0=Math.floor(b.x-pad),y0=Math.floor(b.y-pad),w=Math.ceil((b.w+2*pad)*SC),h=Math.ceil((b.h+2*pad)*SC);if(w<2||h<2||w*h>9e6)return AC[key]=0;
 var c=document.createElement("canvas");c.width=w;c.height=h;var g=c.getContext("2d",{willReadFrequently:true});g.translate(-x0,-y0);g.fillStyle="#000";g.strokeStyle="#000";g.lineJoin="round";g.lineWidth=2*offcm/L.cmpp;g.font=fontStr(L.f,L.px);L.chars.forEach(function(ch){glyph(g,ch,function(t){g.strokeText(t,0,0);g.fillText(t,0,0)})});
 var d=g.getImageData(0,0,w,h).data,n=0;for(var i=3;i<d.length;i+=4)if(d[i]>127)n++;return AC[key]=n*L.cmpp*L.cmpp/1e4}
function neonLen(L,o){var key=[o.text,o.fi,o.arc,o.h,o.W,o.H].join("|");if(LC[key]!==undefined)return LC[key];
 var SC=2,b=L.bbox,pad=Math.ceil(L.px*.3),x0=Math.floor(b.x-pad),y0=Math.floor(b.y-pad),w=Math.ceil((b.w+2*pad)*SC),h=Math.ceil((b.h+2*pad)*SC);
 if(w<2||h<2||w*h>9e6)return LC[key]=0;
 var c=document.createElement("canvas");c.width=w;c.height=h;var g=c.getContext("2d",{willReadFrequently:true});g.scale(SC,SC);g.translate(-x0,-y0);g.fillStyle="#000";g.font=fontStr(L.f,L.px);
 L.chars.forEach(function(ch){glyph(g,ch,function(t){g.fillText(t,0,0)})});
 var d=g.getImageData(0,0,w,h).data,f=0,i,x,y,a,r,dn;
 for(y=0;y<h-1;y++)for(x=0;x<w-1;x++){i=(y*w+x)*4+3;a=d[i]>127;if(a!==(d[i+4]>127))f++;if(a!==(d[i+w*4]>127))f++}
 var per=f*Math.PI/4/SC*L.cmpp;var dbl=FONTS[o.fi][1]==="d";
 return LC[key]=dbl?per:per/2}
function draw(g,o,t){
 g.clearRect(0,0,o.W,o.H);g.drawImage(bgCanvas(o.bg),0,0,o.W,o.H);
 var L=layout(g,o),k=o.W/1400,base=COL[o.ci][0],n=L.chars.length,pcm=1/L.cmpp,offpx=o.off/10*pcm,dbl=FONTS[o.fi][1]==="d";
 g.lineJoin="round";g.lineCap="round";
 // підкладка
 if(o.back!=="none"&&n){g.save();var clear=o.bc==="clear";
  if(o.back==="rect"){var b=L.bbox,pd=offpx;g.beginPath();var r=Math.min(40*k,(b.h+2*pd)/4);if(g.roundRect)g.roundRect(b.x-pd,b.y-pd,b.w+2*pd,b.h+2*pd,r);else g.rect(b.x-pd,b.y-pd,b.w+2*pd,b.h+2*pd);
   g.fillStyle=clear?"rgba(200,220,255,.09)":"#050507";g.fill();g.strokeStyle=clear?"rgba(220,235,255,.4)":"rgba(255,255,255,.08)";g.lineWidth=2*k;g.stroke()}
  else{g.font=fontStr(L.f,L.px);g.fillStyle=clear?"rgba(200,220,255,.09)":"#050507";g.strokeStyle=clear?"rgba(200,220,255,.09)":"#050507";g.lineWidth=offpx*2;
   L.chars.forEach(function(c){glyph(g,c,function(ch){g.strokeText(ch,0,0);g.fillText(ch,0,0)})});
   if(clear){g.strokeStyle="rgba(225,238,255,.4)";g.lineWidth=2*k;g.globalCompositeOperation="source-over";g.save();
    // контур: тонка лінія по краю підкладки
    L.chars.forEach(function(c){glyph(g,c,function(ch){g.lineWidth=offpx*2+2*k;g.strokeStyle="rgba(225,238,255,.38)";g.strokeText(ch,0,0)})});g.restore();
    g.fillStyle="rgba(24,26,34,.0)"}}
  g.restore();
  if(o.back==="fig"&&clear){g.save();g.font=fontStr(L.f,L.px);g.globalCompositeOperation="destination-out";g.restore()}}
 // неон
 g.font=fontStr(L.f,L.px);
 var lw=Math.max(2,L.px*.045);
 [ {b:70,a:.35,w:0},{b:34,a:.6,w:0},{b:14,a:1,w:1} ].forEach(function(p){
  L.chars.forEach(function(c){var q=colorFor(o,n,c.i,t,base);if(q.a<=0)return;
   g.save();g.globalAlpha=q.a*p.a;g.shadowColor=q.c;g.shadowBlur=p.b*k*(o.on?1:0);g.fillStyle=q.c;g.strokeStyle=q.c;g.lineWidth=dbl?lw*1.3:lw;
   glyph(g,c,function(ch){if(dbl)g.strokeText(ch,0,0);else{g.fillText(ch,0,0);if(p.w)g.strokeText(ch,0,0)}});g.restore()})});
 // яскраве осердя
 L.chars.forEach(function(c){var q=colorFor(o,n,c.i,t,base);g.save();g.globalAlpha=q.a*.9;g.shadowBlur=0;g.strokeStyle=lighten(/^#/.test(q.c)?q.c:"#ffffff",.7);if(!/^#/.test(q.c))g.strokeStyle="#fff";g.lineWidth=dbl?lw*.35:lw*.28;
  glyph(g,c,function(ch){g.strokeText(ch,0,0)});g.restore()});
 // підпис розміру
 g.save();g.fillStyle=o.bg==="light"?"#333":"#e8eaf2";g.font="600 "+Math.round(26*k)+"px -apple-system,Segoe UI,Arial,sans-serif";g.textAlign="center";
 if(n)g.fillText(L.wcm+" × "+L.hcm+" см",o.W/2,Math.min(o.H-40*k,L.bbox.y+L.bbox.h+offpx+40*k));
 g.textAlign="right";g.fillStyle=o.bg==="light"?"rgba(0,0,0,.45)":"rgba(255,255,255,.45)";g.font="500 "+Math.round(20*k)+"px sans-serif";g.fillText("візуалізація: neonio.com.ua",o.W-24*k,o.H-20*k);g.restore();
 L.len=neonLen(L,o);L.area=backArea(L,o);return L}
// ---------- UI
function opts(){return{text:S.text||" ",ci:S.ci,fi:S.fi,h:Math.max(5,+S.h||20),arc:S.arc,anim:S.anim,back:S.back,off:S.off,bc:S.bc,bg:S.bg,on:true,W:W,H:H}}
var last=null,t0=performance.now(),run=true;
function frame(){if(run){last=draw(cx,opts(),(performance.now()-t0)/1000);upd(last)}
 if(S.anim==="none"){run=false}else{requestAnimationFrame(frame)}}
function kick(){var was=run;run=true;if(S.anim==="none"||!was)requestAnimationFrame(frame)}
function redraw(){run=true;requestAnimationFrame(frame)}
function nf(x){return x.toLocaleString("uk-UA")}
function upd(L){var el=$("#vzp");if(!el||!L)return;var w=L.wcm,h=L.hcm,ln=$("#vzl");if(ln)ln.textContent=L.len>0?"Довжина неону ≈ "+(Math.round(L.len)/100).toLocaleString("uk-UA",{minimumFractionDigits:1,maximumFractionDigits:1})+" м":"";if(!(w>=10&&h>=10)){el.textContent="—";return}
 if(Math.max(w,h)>300){el.textContent="Індивідуально";cur="";return}
 var mid=Math.max(MIN,A+B*(w+h)),sp=SPREAD;if(PM>0&&L.len>0){mid=Math.max(MINP,FIX+L.len/100*PM+(L.area||0)*PA);sp=SPREAD2}var lo=Math.round(mid*(1-sp)/100)*100,hi=Math.round(mid*(1+sp)/100)*100;el.textContent=nf(lo)+" – "+nf(hi)+" грн";cur=w+"×"+h+" см, неон ≈ "+(Math.round(L.len)/100)+" м, "+nf(lo)+" – "+nf(hi)+" грн"}
var cur="";
function btns(id,items,sel,attr){$(id).innerHTML=items.map(function(it,i){return'<button type="button" class="vb'+(sel(i,it)?" on":"")+'" data-'+attr+'="'+(it.v!==undefined?it.v:i)+'">'+(it.t||it)+"</button>"}).join("")}
function build(){
 $("#vzc").innerHTML=COL.map(function(c,i){return'<button type="button" class="sw'+(i===S.ci?" on":"")+'" data-ci="'+i+'" style="--c:'+c[0]+'" title="'+c[1]+'" aria-label="'+c[1]+'"></button>'}).join("");
 var G=[{v:"c",t:"Курсивні"},{v:"p",t:"Друковані"},{v:"d",t:"Подвійна лінія"}];btns("#vzg",G,function(i,it){return it.v===S.grp},"g");
 var fl=FONTS.map(function(f,i){return{f:f,i:i}}).filter(function(x){return x.f[1]===S.grp});
 $("#vzf").innerHTML=fl.map(function(x){return'<button type="button" class="vb'+(x.i===S.fi?" on":"")+'" data-fi="'+x.i+'" style="font-family:\''+x.f[0]+'\',sans-serif">'+x.f[0]+"</button>"}).join("");
 var AN=[{v:"none",t:"Без анімації"},{v:"rgb",t:"RGB перелив"},{v:"rainbow",t:"Веселка"},{v:"chase",t:"Біжучий вогник"},{v:"fill",t:"Наповнення"},{v:"twinkle",t:"Мерехтіння"}];btns("#vza",AN,function(i,it){return it.v===S.anim},"an");
 btns("#vzb",[{v:"fig",t:"Фігурна"},{v:"rect",t:"Прямокутна"},{v:"none",t:"Без підкладки"}],function(i,it){return it.v===S.back},"bk");
 btns("#vzk",[{v:"clear",t:"Прозорий"},{v:"black",t:"Чорний"}],function(i,it){return it.v===S.bc},"bc");
 btns("#vzbg",Object.keys(BGS).map(function(k){return{v:k,t:BGS[k]}}),function(i,it){return it.v===S.bg},"bg")}
function load(){var fam=FONTS.map(function(f){return f}),ps=[];fam.forEach(function(f){ps.push(document.fonts.load(fontStr(f,40),S.text||"Аа"))});return Promise.all(ps).catch(function(){})}
document.addEventListener("click",function(e){var t=e.target.closest("button");if(!t||!document.getElementById("vzroot").contains(t))return;var d=t.dataset;
 if(d.ci!==undefined)S.ci=+d.ci;else if(d.g){S.grp=d.g;var f=FONTS.findIndex(function(x){return x[1]===d.g});if(FONTS[S.fi][1]!==d.g)S.fi=f}
 else if(d.fi!==undefined)S.fi=+d.fi;else if(d.an)S.anim=d.an;else if(d.bk)S.back=d.bk;else if(d.bc)S.bc=d.bc;else if(d.bg)S.bg=d.bg;
 else if(t.id==="vzall"){grid("fonts");return}else if(t.id==="vzcols"){grid("cols");return}else if(t.id==="vzdl"){download();return}else if(t.id==="vzorder"){order();return}
 else if(d.pick!==undefined){var a=d.pick.split(":");if(a[0]==="f"){S.fi=+a[1];S.grp=FONTS[S.fi][1]}else S.ci=+a[1];$("#vzgrid").hidden=true;build();redraw();window.scrollTo({top:cv.getBoundingClientRect().top+scrollY-90,behavior:"smooth"});return}
 else return;build();redraw()});
$("#vzt").addEventListener("input",function(e){S.text=e.target.value;redraw()});
$("#vzh").addEventListener("input",function(e){S.h=e.target.value;redraw()});
$("#vzarc").addEventListener("input",function(e){S.arc=+e.target.value;redraw()});
$("#vzoff").addEventListener("input",function(e){S.off=+e.target.value;$("#vzoffv").textContent=S.off+" мм";redraw()});
// сітка варіантів
function grid(kind){var box=$("#vzgrid"),items=kind==="fonts"?FONTS.map(function(f,i){return{i:i,l:f[0]+(f[1]==="d"?" (подвійна)":"")}}):COL.map(function(c,i){return{i:i,l:c[1]}});
 $("#vzgt").textContent=kind==="fonts"?"Усі шрифти з вашим текстом":"Варіанти у 10 кольорах";box.hidden=false;
 var wrap=$("#vzgi");wrap.innerHTML="";var w=420,h=240;
 items.forEach(function(it){var b=document.createElement("button");b.type="button";b.className="gi";b.dataset.pick=(kind==="fonts"?"f:":"c:")+it.i;var c=document.createElement("canvas");c.width=w;c.height=h;b.appendChild(c);var sp=document.createElement("span");sp.textContent=it.l;b.appendChild(sp);wrap.appendChild(b);
  var o=opts();o.W=w;o.H=h;o.anim="none";if(kind==="fonts")o.fi=it.i;else o.ci=it.i;o.back=S.back==="none"?"none":"fig";draw(c.getContext("2d"),o,0)});
 box.scrollIntoView({behavior:"smooth",block:"start"})}
function download(){cv.toBlob(function(b){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="neonio-vizualizaciya.png";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)},"image/png")}
function order(){var f=document.getElementById("leadForm");if(!f)return;var q=function(n){return f.querySelector("[name="+n+"]")};
 var L=last||draw(cx,opts(),0);if(q("size"))q("size").value=L.wcm+"x"+L.hcm;if(q("calc"))q("calc").value=cur;
 if(q("description"))q("description").value="Візуалізатор: текст «"+S.text.replace(/\n/g," / ")+"», колір "+COL[S.ci][1]+", шрифт "+FONTS[S.fi][0]+(FONTS[S.fi][1]==="d"?" (подвійна лінія)":"")+", підкладка: "+({fig:"фігурна",rect:"прямокутна",none:"без підкладки"})[S.back]+", анімація: "+$("#vza .on").textContent;
 document.getElementById("order").scrollIntoView({behavior:"smooth"})}
build();$("#vzoffv").textContent=S.off+" мм";redraw();
load().then(function(){redraw()});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(redraw);
})();

// Згенеровано з vis.js скриптом tools/en/build.py, руками не міняти.
(function(){
var TN=[["\u041c\u0430\u0442\u0435\u0440\u0456\u0430\u043b \u043e\u0441\u043d\u043e\u0432\u0438","Backing material"],["\u041c\u0430\u0442\u0435\u0440\u0456\u0430\u043b \u043f\u0456\u0434\u043a\u043b\u0430\u0434\u043a\u0438","Backing material"],["\u0422\u0438\u043f \u043d\u0435\u043e\u043d\u0443","Neon type"],["\u041f\u0456\u0434\u043a\u043b\u0430\u0434\u043a\u0430","Backing"],["\u041a\u0440\u0456\u043f\u043b\u0435\u043d\u043d\u044f","Mounting"],["\u0411\u043b\u043e\u043a \u0436\u0438\u0432\u043b\u0435\u043d\u043d\u044f","Power supply"],["\u0414\u0438\u043c\u043c\u0435\u0440","Dimmer"],["\u041a\u043e\u043b\u0456\u0440","Colour"],["\u041f\u0440\u043e\u0437\u043e\u0440\u0438\u0439","Clear"],["\u0411\u0456\u043b\u0438\u0439","White"],["\u0427\u043e\u0440\u043d\u0438\u0439","Black"],["\u041c\u0430\u0442\u043e\u0432\u0438\u0439","Matt"],["\u0414\u0437\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u0438\u0439","Mirror"],["\u041a\u043e\u043b\u044c\u043e\u0440\u043e\u0432\u0438\u0439","Coloured"],["\u0427\u0435\u0440\u0432\u043e\u043d\u0438\u0439","Red"],["\u0411\u0435\u0437","No"],["\u0430\u043a\u0440\u0438\u043b","acrylic"],["\u043d\u0435\u043e\u043d","neon"],["\u041f\u0412\u0425","PVC"],["\u043a\u043e\u043c\u043f\u043e\u0437\u0438\u0442","composite"],["\u0444\u0430\u043d\u0435\u0440\u0430","plywood"],["\u043f\u0443\u043b\u044c\u0442","remote"],["\u043c\u043c","mm"],["\u0441\u043c","cm"]],tn=function(x){var r=String(x||"");TN.forEach(function(p){r=r.replace(new RegExp(p[0],"gi"),function(m,i){var t=p[1];return i&&!/^(PVC)$/.test(t)?t.toLowerCase():t.charAt(0).toUpperCase()+t.slice(1)})});return r.replace(/(\d)(mm|cm)/gi,function(m,a,b){return a+" "+b.toLowerCase()})};
var $=function(s){return document.querySelector(s)},cv=$("#vz"),cx;if(!cv)return;cx=cv.getContext("2d");
var A=-1880,B=62.93,MIN=2200;
var LK=1,EK=1,SPU=-1,PM=985,FIX=1736,SP=0.2,PA=0,PC=0,PD=0,MINP=2200,SH=1,HAVE=false;
import("https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js").then(function(a){return import("https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js").then(function(f){var app=a.getApps().length?a.getApp():a.initializeApp({apiKey:"AIzaSyCgE4JKUCAQJqTXDdnBSabGOVJK8IhNUpA",authDomain:"neonio-a0e8b.firebaseapp.com",projectId:"neonio-a0e8b"});return f.getDoc(f.doc(f.getFirestore(app),"pub/vis"))})}).then(function(d){var x=d&&d.exists&&d.exists()&&d.data();if(!x)return;if(+x.pm>0)PM=+x.pm;if(x.pa>=0)PA=+x.pa||0;if(x.pc>=0)PC=+x.pc||0;if(x.pd>=0)PD=+x.pd||0;if(x.fix>=0)FIX=+x.fix||0;if(+x.min>0)MINP=+x.min;if(x.sp>=0)SP=+x.sp/100;if(x.sh===0||x.sh===false)SH=0;if((x.src===1||x.src===true)&&x.q){if(x.lk>0)LK=+x.lk;if(x.ek>0)EK=+x.ek;if(x.spu!==undefined&&x.spu!==null&&x.spu>=0)SPU=+x.spu;try{Q=JSON.parse(x.q);if(!(Q&&Q.B&&Q.mk>0))Q=null}catch(e){Q=null}}qOpts();redraw()}).catch(function(){});
function loadPubFonts(){import("https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js").then(function(a){return import("https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js").then(function(f){var db=f.getFirestore(a.getApps().length?a.getApp():a.initializeApp({apiKey:"AIzaSyCgE4JKUCAQJqTXDdnBSabGOVJK8IhNUpA",authDomain:"neonio-a0e8b.firebaseapp.com",projectId:"neonio-a0e8b"}));
 return f.getDoc(f.doc(db,"pub/vfonts")).then(function(d){var x=d&&d.exists&&d.exists()&&d.data();if(!x||!x.list||!x.list.length)return;var list=x.list.slice(0,60),jobs=[];
  list.forEach(function(it){if(it.u){jobs.push(f.getDoc(f.doc(db,"pub/vfnt_"+it.id)).then(function(r){var v=r&&r.exists&&r.exists()&&r.data();if(!v||!v.d)return false;var src;if(v.z&&window.DecompressionStream){var bs=atob(v.d.slice(v.d.indexOf(",")+1)),u=new Uint8Array(bs.length);for(var q=0;q<bs.length;q++)u[q]=bs.charCodeAt(q);src=new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}else if(v.z)return false;else src=Promise.resolve("url("+v.d+")");return src.then(function(s){var ff=new FontFace(it.fam,s,{weight:"100 900"});return ff.load().then(function(){document.fonts.add(ff);return true})})}).catch(function(){return false}))}
   else jobs.push(gfont(it.fam))});
  return Promise.all(jobs).then(function(ok){var nf=[];list.forEach(function(it,i){if(ok[i]!==false)nf.push([it.fam,it.g==="c"||it.g==="d"?it.g:"p",it.name||it.fam,+it.lk>0?+it.lk:1])});if(!nf.length)return;FONTS=nf;MC={};SKC={};var cur=FONTS.findIndex(function(z){return z[1]===S.grp});if(S.fi>=FONTS.length||FONTS[S.fi][1]!==S.grp){S.fi=cur>=0?cur:0;S.grp=FONTS[S.fi][1]}lastFK="";build();load().then(function(){redraw()})})})})}).catch(function(){})}
function gfont(fam){return new Promise(function(res){var u="https://fonts.googleapis.com/css2?family="+encodeURIComponent(fam).replace(/%20/g,"+"),t=0;function add(href,fb){var l=document.createElement("link");l.rel="stylesheet";l.href=href;l.onload=function(){document.fonts.load('700 40px "'+fam+'"',"Aa").then(function(){res(true)},function(){res(true)})};l.onerror=function(){l.remove();if(fb)add(u+"&display=swap");else res(false)};document.head.appendChild(l)}add(u+":wght@400;700&display=swap",true);setTimeout(function(){res(true)},8000)})}
var COL=[["#f7c98b","Warm white"],["#e6f1ff","Cool white"],["#ff2d3a","Red"],["#ff4fb0","Pink"],["#9b4dff","Purple"],["#2f5bff","Blue"],["#4fc3ff","Light blue"],["#3ddc6b","Green"],["#ffe14a","Yellow"],["#ff8a2a","Orange"]];
var FONTS=[["Marck Script","c"],["Pacifico","c"],["Lobster","c"],["Caveat","c"],["Bad Script","c"],["Comfortaa","p"],["Russo One","p"],["Oswald","p"],["Jura","p"],["Rubik","p"],["Montserrat Alternates","p"],["Russo One","d"],["Rubik","d"],["Oswald","d"],["Lobster","d"],["Montserrat Alternates","d"]];
function LKf(){var f=S.mode==="text"&&FONTS[S.fi];return LK*((f&&f[3])||1)}
var BGS={dark:"Dark wall",brick:"Brick",wall:"Concrete",light:"Light wall",photo:"Your photo"};
var S={mode:"text",text:"Your neon",ci:3,fi:0,grp:"c",w:60,arc:0,anim:"none",back:"fig",off:8,bc:"clear",bg:"dark",on:true,scale:65,dark:40,glow:50,size:true,mark:true,dx:0,dy:0,thr:60,inv:false,cl:true};
var W=1400,H=800;cv.width=W;cv.height=H;
function fit(){var w=1400,h=800;if(S.bg==="photo"&&PH){var r=PH.width/PH.height;if(r>=1){w=1400;h=Math.round(1400/r)}else{h=1400;w=Math.round(1400*r)}}if(w===W&&h===H)return;S.dx=S.dx/W*w;S.dy=S.dy/H*h;W=w;H=h;cv.width=W;cv.height=H}
var RU={on:false,ok:false,cm:0,a:[.3,.5],b:[.7,.5]};
function ppc(){if(!RU.ok||S.bg!=="photo"||!PH)return 0;var d=Math.hypot((RU.a[0]-RU.b[0])*W,(RU.a[1]-RU.b[1])*H);return RU.cm>0&&d>5?d/RU.cm:0}
var PH=null,LG=null,LGID=0;
var bgc={};function bgCanvas(k){if(bgc[k])return bgc[k];var c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d");
 if(k==="dark"){var r=g.createRadialGradient(W/2,H/2,50,W/2,H/2,W*.7);r.addColorStop(0,"#1b1b22");r.addColorStop(1,"#08080b");g.fillStyle=r;g.fillRect(0,0,W,H)}
 else if(k==="brick"){g.fillStyle="#1a1210";g.fillRect(0,0,W,H);var bh=44,bw=110,rs=function(n){return(Math.sin(n*12.9898)*43758.5453)%1};for(var y=0,row=0;y<H;y+=bh,row++)for(var x=-(row%2)*bw/2;x<W;x+=bw){var v=Math.abs(rs(x*.13+y*.7));g.fillStyle="rgb("+(52+v*26|0)+","+(30+v*14|0)+","+(26+v*10|0)+")";g.fillRect(x+3,y+3,bw-6,bh-6)}var d=g.createRadialGradient(W/2,H/2,100,W/2,H/2,W*.7);d.addColorStop(0,"rgba(0,0,0,0)");d.addColorStop(1,"rgba(0,0,0,.65)");g.fillStyle=d;g.fillRect(0,0,W,H)}
 else if(k==="wall"){g.fillStyle="#3a3c42";g.fillRect(0,0,W,H);for(var i=0;i<9000;i++){g.fillStyle="rgba("+(Math.random()<.5?"255,255,255":"0,0,0")+","+Math.random()*.06+")";g.fillRect(Math.random()*W,Math.random()*H,2,2)}var e=g.createRadialGradient(W/2,H/2,100,W/2,H/2,W*.7);e.addColorStop(0,"rgba(0,0,0,0)");e.addColorStop(1,"rgba(0,0,0,.5)");g.fillStyle=e;g.fillRect(0,0,W,H)}
 else{var l=g.createLinearGradient(0,0,0,H);l.addColorStop(0,"#e7e4df");l.addColorStop(1,"#cfcac3");g.fillStyle=l;g.fillRect(0,0,W,H)}
 return bgc[k]=c}
function drawBg(g,o){if(o.bg==="photo"&&PH){var sc=Math.max(o.W/PH.width,o.H/PH.height),w=PH.width*sc,h=PH.height*sc;g.drawImage(PH,(o.W-w)/2,(o.H-h)/2,w,h)}else g.drawImage(bgCanvas(o.bg==="photo"?"dark":o.bg),0,0,o.W,o.H)}
function lighten(c,k){var n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;r=Math.round(r+(255-r)*k);g=Math.round(g+(255-g)*k);b=Math.round(b+(255-b)*k);return"rgb("+r+","+g+","+b+")"}
function hsl(h){return"hsl("+(((h%360)+360)%360)+",100%,60%)"}
function fontStr(f,px){return(f[1]==="p"||f[1]==="d"?"700 ":"400 ")+px+'px "'+f[0]+'", sans-serif'}
function layoutText(g,o){
 var lines=o.text.split("\n").map(function(s){return s.replace(/\s+$/,"")}).filter(function(s,i,a){return s.length||a.length===1});if(!lines.length)lines=[""];
 var f=FONTS[o.fi],base=100;g.font=fontStr(f,base);
 var ws=lines.map(function(l){return g.measureText(l).width}),w0=Math.max.apply(null,ws.concat([1])),lh=base*1.2,h0=lines.length*lh;
 var arcPad=Math.abs(o.arc)/100*w0*.18;
 var s=Math.min((o.W*.8)/w0,(o.H*.55-arcPad*.4)/h0);if(s>3)s=3;
 var px=base*s,L=px*1.2,th=lines.length*L,chars=[],cy0=o.H/2-th/2+L/2,cx0=o.W/2,mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;
 g.font=fontStr(f,px);
 lines.forEach(function(line,li){var cy=cy0+li*L,tot=g.measureText(line).width,th2=o.arc/100*Math.PI*.9,R=Math.abs(th2)>.01?tot/th2:0,acc=0;
  for(var i=0;i<line.length;i++){var ch=line[i],cw=g.measureText(ch).width,mid=acc+cw/2-tot/2,x,y,rot=0;acc+=cw;
   if(R){var a=mid/R;x=cx0+R*Math.sin(a);y=cy+R*(1-Math.cos(a));rot=a}else{x=cx0+mid;y=cy}
   if(ch!==" "){chars.push({ch:ch,x:x,y:y,rot:rot,i:chars.length});mnx=Math.min(mnx,x-px*.4);mxx=Math.max(mxx,x+px*.4);mny=Math.min(mny,y-px*.55);mxy=Math.max(mxy,y+px*.5)}}});
 var bw=Math.max(mxx-mnx,1),bh=Math.max(mxy-mny,1),cmpp=o.w/bw;
 return fin({chars:chars,px:px,f:f,bbox:{x:mnx,y:mny,w:bw,h:bh}},cmpp)}
function layoutLogo(o){if(!LG)return null;var iw=LG.mask.width,ih=LG.mask.height,sc=Math.min(o.W*.7/iw,o.H*.55/ih),w=iw*sc,h=ih*sc,x=(o.W-w)/2,y=(o.H-h)/2;
 return fin({logo:true,chars:[{i:0,x:o.W/2,y:o.H/2,rot:0}],px:h,bbox:{x:x,y:y,w:w,h:h}},o.w/w)}
function fin(L,cmpp){L.cmpp=cmpp;L.wcm=Math.round(L.bbox.w*cmpp);L.hcm=Math.round(L.bbox.h*cmpp);return L}
function glyph(g,c,fn){g.save();g.translate(c.x,c.y);g.rotate(c.rot);g.textAlign="center";g.textBaseline="middle";fn(c.ch);g.restore()}
var TC=document.createElement("canvas");
function tinted(color){var m=LG.mask;TC.width=m.width;TC.height=m.height;var t=TC.getContext("2d");t.globalCompositeOperation="source-over";t.clearRect(0,0,TC.width,TC.height);t.fillStyle=color;t.fillRect(0,0,TC.width,TC.height);t.globalCompositeOperation="destination-in";t.drawImage(m,0,0);return TC}
function paint(g,L,kind,offpx){
 if(L.logo){if(kind==="stroke")return;var b=L.bbox,col=typeof g.fillStyle==="string"?g.fillStyle:"#fff",im=tinted(col);
  if(offpx>0){for(var a=0;a<24;a++){var r=a*Math.PI/12;g.drawImage(im,b.x+Math.cos(r)*offpx,b.y+Math.sin(r)*offpx,b.w,b.h)}}
  g.drawImage(im,b.x,b.y,b.w,b.h);return}
 L.chars.forEach(function(c){glyph(g,c,function(ch){if(kind!=="stroke")g.fillText(ch,0,0);if(kind==="stroke"||kind==="both")g.strokeText(ch,0,0)})})}
var SKC={};if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener("loadingdone",function(){SKC={};if(typeof MC!=="undefined")MC={};if(typeof redraw==="function")redraw()});
function thinZS(a,w,h){ // Zhang-Suen; a - Uint8Array w*h (1 = форма), з рамкою 1 px
 var ch=true,x,y,i,p2,p3,p4,p5,p6,p7,p8,p9,B,A,step,del=[],n,k;
 while(ch){ch=false;
  for(step=0;step<2;step++){del.length=0;
   for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(!a[i])continue;
    p2=a[i-w];p3=a[i-w+1];p4=a[i+1];p5=a[i+w+1];p6=a[i+w];p7=a[i+w-1];p8=a[i-1];p9=a[i-w-1];
    B=p2+p3+p4+p5+p6+p7+p8+p9;if(B<2||B>6)continue;
    A=(!p2&&p3)+(!p3&&p4)+(!p4&&p5)+(!p5&&p6)+(!p6&&p7)+(!p7&&p8)+(!p8&&p9)+(!p9&&p2);if(A!==1)continue;
    if(step===0){if(p2*p4*p6||p4*p6*p8)continue}else{if(p2*p4*p8||p2*p6*p8)continue}
    del.push(i)}
   for(k=0;k<del.length;k++)a[del[k]]=0;if(del.length)ch=true}}
 return a}
function rdp(P,e){if(P.length<3)return P;var keep=new Uint8Array(P.length),st=[[0,P.length-1]],a,b,i,mx,mi,d,dx,dy,l;keep[0]=keep[P.length-1]=1;
 while(st.length){var r=st.pop();a=r[0];b=r[1];if(b<=a+1)continue;mx=-1;mi=a;dx=P[b][0]-P[a][0];dy=P[b][1]-P[a][1];l=Math.hypot(dx,dy);
  for(i=a+1;i<b;i++){d=l<1e-9?Math.hypot(P[i][0]-P[a][0],P[i][1]-P[a][1]):Math.abs(dy*(P[i][0]-P[a][0])-dx*(P[i][1]-P[a][1]))/l;if(d>mx){mx=d;mi=i}}
  if(mx>e){keep[mi]=1;st.push([a,mi],[mi,b])}}
 var o=[];for(i=0;i<P.length;i++)if(keep[i])o.push(P[i]);return o}
function skelPaths(a,w,h,area){ // -> {paths:[[x,y,...]],len,T} у пікселях растру
 var N=w*h,nb=new Uint8Array(N),i,x,y,d,cnt=0,D=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 function adj(p,q){var dx=Math.abs(p%w-q%w),dy=Math.abs(((p/w)|0)-((q/w)|0));return dx<=1&&dy<=1&&(dx||dy)}
 for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(!a[i])continue;var ns=[];for(d=0;d<8;d++){var q=i+D[d][1]*w+D[d][0];if(a[q])ns.push(q)}if(ns.length===2&&adj(ns[0],ns[1]))a[i]=0}
 for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(!a[i])continue;cnt++;var c=0;for(d=0;d<8;d++)if(a[i+D[d][1]*w+D[d][0]])c++;nb[i]=c}
 if(!cnt)return{paths:[],len:0,T:1};
 var T=Math.max(2,area/cnt),edges=[],used={};
 function nbrs(p){var r=[],q;for(var d=0;d<8;d++){q=p+D[d][1]*w+D[d][0];if(a[q])r.push(q)}return r}
 var pk=function(p,q){return p<q?p*N+q:q*N+p};
 function walk(s0,f){var path=[s0,f],cur=f,prev=s0;used[pk(s0,f)]=1;
  while(nb[cur]===2){var nx=-1,L=nbrs(cur);for(var j=0;j<L.length;j++){if(L[j]!==prev&&!used[pk(cur,L[j])]){nx=L[j];break}}if(nx<0)break;used[pk(cur,nx)]=1;path.push(nx);prev=cur;cur=nx}
  return path}
 for(i=0;i<N;i++){if(!a[i])continue;if(nb[i]===0){edges.push([i]);continue}if(nb[i]===2)continue;
  nbrs(i).forEach(function(f){if(!used[pk(i,f)])edges.push(walk(i,f))})}
 for(i=0;i<N;i++){if(!a[i]||nb[i]!==2)continue;nbrs(i).forEach(function(f){if(!used[pk(i,f)])edges.push(walk(i,f))})}
 var deg={};edges.forEach(function(e){var s=e[0],t=e[e.length-1];deg[s]=(deg[s]||0)+1;deg[t]=(deg[t]||0)+1});
 var thr=T*.5;edges=edges.filter(function(e){var s=e[0],t=e[e.length-1];if(s===t)return true;var l=e.length;if(l<thr&&((nb[s]===1&&nb[t]>2)||(nb[t]===1&&nb[s]>2)))return false;return true});
 var paths=[],len=0;
 edges.forEach(function(e){var P=e.map(function(p){var xx=p%w,yy=(p-xx)/w;return[xx+.5,yy+.5]});
  for(var it=0;it<3;it++){var Q=P.map(function(q,j){if(j===0||j===P.length-1||P.length<5)return q;var j0=Math.max(0,j-2),j1=Math.min(P.length-1,j+2),sx=0,sy=0,c=0;for(var u=j0;u<=j1;u++){sx+=P[u][0];sy+=P[u][1];c++}return[sx/c,sy/c]});P=Q}
  var ext=T*.4,s=e[0],t=e[e.length-1];
  if(e.length>3&&s!==t){if(nb[s]===1){var q0=P[0],q1=P[Math.min(P.length-1,5)],dx=q0[0]-q1[0],dy=q0[1]-q1[1],L=Math.hypot(dx,dy)||1;P.unshift([q0[0]+dx/L*ext,q0[1]+dy/L*ext])}
   if(nb[t]===1){var r0=P[P.length-1],r1=P[Math.max(0,P.length-6)],ex=r0[0]-r1[0],ey=r0[1]-r1[1],M=Math.hypot(ex,ey)||1;P.push([r0[0]+ex/M*ext,r0[1]+ey/M*ext])}}
  for(var u=1;u<P.length;u++)len+=Math.hypot(P[u][0]-P[u-1][0],P[u][1]-P[u-1][1]);
  P=rdp(P,.6);var fl=[];for(u=0;u<P.length;u++)fl.push(P[u][0],P[u][1]);
  if(P.length>1)paths.push(fl);else if(P.length===1)paths.push([P[0][0]-.6,P[0][1],P[0][0]+.6,P[0][1]])});
 return{paths:paths,len:len,T:T}}
function skelOfMask(cv,SCtarget){var w=cv.width+2,h=cv.height+2,im=cv.getContext("2d",{willReadFrequently:true}).getImageData(0,0,cv.width,cv.height).data,a=new Uint8Array(w*h),x,y,ar=0;
 for(y=0;y<cv.height;y++)for(x=0;x<cv.width;x++)if(im[(y*cv.width+x)*4+3]>127){a[(y+1)*w+x+1]=1;ar++}
 thinZS(a,w,h);var R=skelPaths(a,w,h,ar);R.paths=R.paths.map(function(p){var q=p.slice();for(var i=0;i<q.length;i+=2){q[i]-=1;q[i+1]-=1}return q});return R}
function skelChar(L,c){var f=L.f,key=f[0]+f[1]+"|"+c.ch+"|"+Math.round(L.px);if(SKC[key])return SKC[key];
 var SC=Math.max(.5,Math.min(3,200/L.px)),cv=document.createElement("canvas"),g=cv.getContext("2d",{willReadFrequently:true}),fs=fontStr(f,L.px*SC);g.font=fs;g.textAlign="center";g.textBaseline="middle";
 var m=g.measureText(c.ch),l=m.actualBoundingBoxLeft||L.px*.4,r=m.actualBoundingBoxRight||L.px*.4,as=m.actualBoundingBoxAscent||L.px*.5,ds=m.actualBoundingBoxDescent||L.px*.5,pad=4,ox=-l-pad,oy=-as-pad;
 cv.width=Math.max(4,Math.ceil(l+r+2*pad));cv.height=Math.max(4,Math.ceil(as+ds+2*pad));
 if(cv.width*cv.height>4e6)return SKC[key]={paths:[],len:0};
 g=cv.getContext("2d",{willReadFrequently:true});g.font=fs;g.textAlign="center";g.textBaseline="middle";g.fillStyle="#000";g.fillText(c.ch,-ox,-oy);
 var R=skelOfMask(cv),out={paths:R.paths.map(function(p){var q=new Array(p.length);for(var i=0;i<p.length;i+=2){q[i]=(p[i]+ox)/SC;q[i+1]=(p[i+1]+oy)/SC}return q}),len:R.len/SC,T:R.T/SC};
 return SKC[key]=out}
function skelLogo(L){var key="logo|"+LGID;if(SKC[key])return SKC[key];var m=LG.mask,cv=document.createElement("canvas");cv.width=m.width;cv.height=m.height;cv.getContext("2d").drawImage(m,0,0);
 var R=skelOfMask(cv),b=L.bbox,sx=b.w/m.width,sy=b.h/m.height;
 return SKC[key]={paths:R.paths.map(function(p){var q=new Array(p.length);for(var i=0;i<p.length;i+=2){q[i]=b.x+p[i]*sx;q[i+1]=b.y+p[i+1]*sy}return q}),len:R.len*sx,T:R.T*sx,abs:true}}
function skelFor(L,c){return L.logo?skelLogo(L):skelChar(L,c)}
function strokeSk(g,sk){if(!sk)return;g.beginPath();sk.paths.forEach(function(p){if(p.length<4)return;g.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])});g.stroke()}
function drawSk(g,L,c,fn){var sk=c.sk;if(!sk)return;if(sk.abs){if(c.i===0)fn(sk)}else{g.save();g.translate(c.x,c.y);g.rotate(c.rot);fn(sk);g.restore()}}
function perimPx(d,w,h){var f=0,x,y,i,a;for(y=0;y<h-1;y++)for(x=0;x<w-1;x++){i=(y*w+x)*4+3;a=d[i]>127;if(a!==(d[i+4]>127))f++;if(a!==(d[i+w*4]>127))f++}return f*Math.PI/4}
var MC={};
function comps(d,w,h){var seen=new Uint8Array(w*h),n=0,st=[],i,j,x,y,p,cnt,mx=0,sz=[];
 for(i=0;i<w*h;i++){if(seen[i]||d[i*4+3]<=127)continue;cnt=0;st.length=0;st.push(i);seen[i]=1;
  while(st.length){p=st.pop();cnt++;x=p%w;y=(p-x)/w;
   if(x>0&&!seen[p-1]&&d[(p-1)*4+3]>127){seen[p-1]=1;st.push(p-1)}if(x<w-1&&!seen[p+1]&&d[(p+1)*4+3]>127){seen[p+1]=1;st.push(p+1)}
   if(y>0&&!seen[p-w]&&d[(p-w)*4+3]>127){seen[p-w]=1;st.push(p-w)}if(y<h-1&&!seen[p+w]&&d[(p+w)*4+3]>127){seen[p+w]=1;st.push(p+w)}}
  sz.push(cnt);if(cnt>mx)mx=cnt}
 for(j=0;j<sz.length;j++)if(sz[j]>=Math.max(20,mx*.02))n++;return n}
function measure(L,o){var dbl=!L.logo&&FONTS[o.fi][1]==="d",key=[o.mode,LGID,o.text,o.fi,o.arc,o.w,o.W,o.H,o.back,o.off,o.cl?1:0].join("|");if(MC[key])return MC[key];
 var R={len:0,area:0,cut:0,el:0,bw:0,bh:0,base:o.back!=="none"},b=L.bbox,pad=Math.ceil(L.px*.3+o.off/10/L.cmpp),x0=Math.floor(b.x-pad),y0=Math.floor(b.y-pad),offcm=o.off/10;
 function ras(SC,fn){var w=Math.ceil((b.w+2*pad)*SC),h=Math.ceil((b.h+2*pad)*SC);if(w<2||h<2||w*h>9e6)return null;var c=document.createElement("canvas");c.width=w;c.height=h;var g=c.getContext("2d",{willReadFrequently:true});g.scale(SC,SC);g.translate(-x0,-y0);g.fillStyle="#000";g.strokeStyle="#000";g.lineJoin="round";if(!L.logo)g.font=fontStr(L.f,L.px);fn(g);return{d:g.getImageData(0,0,w,h).data,w:w,h:h}}
 var r1=ras(2,function(g){paint(g,L,"fill",0)});if(r1){var per=perimPx(r1.d,r1.w,r1.h)/2*L.cmpp;R.len=(dbl?per*2:per)/100;if(o.cl&&!dbl){var sl=0;if(L.logo)sl=skelLogo(L).len;else L.chars.forEach(function(c){sl+=skelChar(L,c).len});if(sl>0)R.len=sl*L.cmpp/100}if(L.logo)R.el=comps(r1.d,r1.w,r1.h)}
 if(!L.logo)R.el=L.chars.length;if(L.logo&&R.el<1)R.el=1;R.bw=b.w*L.cmpp+(R.base?2*offcm:0);R.bh=b.h*L.cmpp+(R.base?2*offcm:0)
 if(o.back==="rect"){var bw=b.w*L.cmpp+2*offcm,bh=b.h*L.cmpp+2*offcm;R.area=bw*bh/1e4;R.cut=2*(bw+bh)/100}
 else if(o.back==="fig"){var r2=ras(1,function(g){g.lineWidth=2*offcm/L.cmpp;paint(g,L,"both",L.logo?offcm/L.cmpp:0)});if(r2){var n=0,i;for(i=3;i<r2.d.length;i+=4)if(r2.d[i]>127)n++;R.area=n*L.cmpp*L.cmpp/1e4;R.cut=perimPx(r2.d,r2.w,r2.h)*L.cmpp/100}}
 return MC[key]=R}
function colorFor(o,n,idx,t,base){var m=o.anim;if(m==="rgb")return{c:hsl(t*70),a:1};if(m==="rainbow")return{c:hsl(t*40+idx*360/Math.max(n,1)),a:1};
 if(m==="chase"){var head=(t*7)%n,d=Math.abs(idx-head);d=Math.min(d,n-d);return{c:base,a:.2+.8*Math.max(0,1-d/3)}}
 if(m==="fill"){var p=((t*.5)%1.5)*n;return{c:base,a:idx<p?1:.18}}
 if(m==="twinkle"){var v=Math.sin(t*4+idx*2.3)*Math.sin(t*2.7+idx*1.1);return{c:base,a:v>.3?1:.35}}
 return{c:base,a:1}}
function draw(g,o,t,fast){
 g.clearRect(0,0,o.W,o.H);drawBg(g,o);
 var k0=Math.min(o.W,o.H*1.75)/1400;
 if(o.on&&o.dark>0){g.fillStyle="rgba(0,0,0,"+(o.dark/100*.75)+")";g.fillRect(0,0,o.W,o.H)}
 var L=o.mode==="logo"?layoutLogo(o):layoutText(g,o);
 if(!L||!L.chars.length){g.save();g.fillStyle="rgba(255,255,255,.5)";g.font="600 "+Math.round(30*k0)+"px sans-serif";g.textAlign="center";g.fillText(o.mode==="logo"?"Upload a logo or sketch":"Enter text",o.W/2,o.H/2);g.restore();return{empty:true}}
 var k=o.ppc?o.ppc*L.cmpp:o.scale/65,tx=o.W/2+o.dx,ty=o.H/2+o.dy,base=COL[o.ci][0],n=L.chars.length,pcm=1/L.cmpp,offpx=o.off/10*pcm,dbl=!L.logo&&FONTS[o.fi][1]==="d",b=L.bbox;
 var cxb=tx+(b.x+b.w/2-o.W/2)*k,cyb=ty+(b.y+b.h/2-o.H/2)*k;
 if(o.on&&o.glow>0){var q0=colorFor(o,n,0,t,base),rr=Math.max(b.w,b.h)*k*.85,gr=g.createRadialGradient(cxb,cyb,0,cxb,cyb,rr);gr.addColorStop(0,q0.c);gr.addColorStop(1,"rgba(0,0,0,0)");g.save();g.globalCompositeOperation="lighter";g.globalAlpha=o.glow/100*.38;g.fillStyle=gr;g.fillRect(0,0,o.W,o.H);g.restore()}
 g.save();g.translate(tx,ty);g.scale(k,k);g.translate(-o.W/2,-o.H/2);g.lineJoin="round";g.lineCap="round";
 if(!L.logo)g.font=fontStr(L.f,L.px);
 if(o.back!=="none"){var clear=o.bc==="clear",bf=clear?"rgba(200,220,255,.09)":"#050507";g.save();
  if(o.back==="rect"){var pd=offpx,r=Math.min(40*k0,(b.h+2*pd)/4);g.beginPath();if(g.roundRect)g.roundRect(b.x-pd,b.y-pd,b.w+2*pd,b.h+2*pd,r);else g.rect(b.x-pd,b.y-pd,b.w+2*pd,b.h+2*pd);g.fillStyle=bf;g.fill();g.strokeStyle=clear?"rgba(220,235,255,.4)":"rgba(255,255,255,.08)";g.lineWidth=2*k0;g.stroke()}
  else{g.fillStyle=bf;g.strokeStyle=bf;g.lineWidth=offpx*2;paint(g,L,"both",L.logo?offpx:0);
   if(clear&&!L.logo){g.strokeStyle="rgba(225,238,255,.38)";g.lineWidth=offpx*2+2*k0;L.chars.forEach(function(c){glyph(g,c,function(ch){g.strokeText(ch,0,0)})})}}
  g.restore()}
 var lw=Math.max(2,L.px*.045),CL=o.cl&&!dbl;if(CL){L.chars.forEach(function(c){c.sk=skelFor(L,c)});lw=Math.max(3.5,Math.min(L.px*.12,.85/L.cmpp))}
 var GRP=CL&&(o.anim==="none"||o.anim==="rgb"),P2=null;if(GRP){P2=new Path2D();L.chars.forEach(function(c){var sk=c.sk;if(!sk)return;if(sk.abs){if(c.i!==0)return}var cs=sk.abs?1:Math.cos(c.rot),sn=sk.abs?0:Math.sin(c.rot),ox=sk.abs?0:c.x,oy=sk.abs?0:c.y;sk.paths.forEach(function(q){if(q.length<4)return;for(var i=0;i<q.length;i+=2){var X=ox+cs*q[i]-sn*q[i+1],Y=oy+sn*q[i]+cs*q[i+1];if(i)P2.lineTo(X,Y);else P2.moveTo(X,Y)}})})}
 var CLS=function(c){if(GRP)g.stroke(P2);else drawSk(g,L,c,function(sk){strokeSk(g,sk)})},EACH=function(f){(GRP?[L.chars[0]]:L.chars).forEach(f)};
 if(o.on){(CL?[{b:56,a:.5,w:0},{b:14,a:1,w:1}]:[{b:70,a:.35,w:0},{b:34,a:.6,w:0},{b:14,a:1,w:1}]).forEach(function(p){
  EACH(function(c){var q=colorFor(o,n,c.i,t,base);if(q.a<=0)return;
   g.save();g.globalAlpha=q.a*p.a;g.shadowColor=q.c;g.shadowBlur=p.b*k0*k;g.fillStyle=q.c;g.strokeStyle=q.c;g.lineWidth=dbl?lw*1.3:lw;
   if(CL)CLS(c);else if(L.logo){if(c.i===0)paint(g,L,"fill",0)}else glyph(g,c,function(ch){if(dbl)g.strokeText(ch,0,0);else{g.fillText(ch,0,0);if(p.w)g.strokeText(ch,0,0)}});g.restore()})});
  EACH(function(c){var q=colorFor(o,n,c.i,t,base);g.save();g.globalAlpha=q.a*.9;g.shadowBlur=0;var lc=/^#/.test(q.c)?lighten(q.c,.7):"#fff";g.strokeStyle=lc;g.fillStyle=lc;g.lineWidth=dbl?lw*.35:lw*.28;
   if(CL)CLS(c);else if(L.logo){if(c.i===0){g.globalAlpha=q.a*.35;paint(g,L,"fill",0)}}else glyph(g,c,function(ch){g.strokeText(ch,0,0)});g.restore()})}
 else{ // вимкнено: денний вигляд, неон без світіння
  EACH(function(c){g.save();g.globalAlpha=.92;g.shadowBlur=0;var cc=lighten(base,.82);g.fillStyle=cc;g.strokeStyle=cc;g.lineWidth=dbl?lw*1.3:lw;
   if(CL)CLS(c);else if(L.logo){if(c.i===0)paint(g,L,"fill",0)}else glyph(g,c,function(ch){if(dbl)g.strokeText(ch,0,0);else{g.fillText(ch,0,0);g.strokeText(ch,0,0)}});g.restore()})}
 g.restore();
 var bx=cxb,by=cyb+(b.h/2+(o.back!=="none"?offpx:0))*k+40*k0;
 g.save();g.textAlign="center";
 if(o.size){g.fillStyle=o.bg==="light"?"#333":"#e8eaf2";g.font="600 "+Math.round(26*k0)+"px -apple-system,Segoe UI,Arial,sans-serif";g.fillText(L.wcm+" × "+L.hcm+" cm",bx,Math.min(o.H-40*k0,by))}
 if(o.mark){g.textAlign="right";g.fillStyle=o.bg==="light"?"rgba(0,0,0,.45)":"rgba(255,255,255,.45)";g.font="500 "+Math.round(20*k0)+"px sans-serif";g.fillText("preview: neonio.com.ua",o.W-24*k0,o.H-20*k0)}
 g.restore();
 if(!fast){L.m=measure(L,o)}
 return L}
function opts(){return{mode:S.mode,text:S.text||" ",ci:S.ci,fi:S.fi,w:Math.max(10,+S.w||60),arc:S.arc,anim:S.anim,back:S.back,off:S.off,bc:S.bc,bg:S.bg,on:S.on,scale:S.scale,dark:S.dark,glow:S.glow,size:S.size,mark:S.mark,cl:S.cl,dx:S.dx,dy:S.dy,ppc:ppc(),W:W,H:H}}
var last=null,t0=performance.now(),run=true,recording=false;
function frame(){if(run){last=draw(cx,opts(),(performance.now()-t0)/1000);upd(last)}
 if(S.anim==="none"&&!recording){run=false}else{requestAnimationFrame(frame)}}
var lastFK="";
function redraw(){run=true;requestAnimationFrame(frame);
 if(document.fonts&&document.fonts.load&&S.mode==="text"){var fk=S.fi+"|"+S.text;if(fk!==lastFK){lastFK=fk;document.fonts.load(fontStr(FONTS[S.fi],40),S.text||"Aa").then(function(fs){if(fs&&fs.length&&lastFK===fk){SKC={};MC={};run=true;requestAnimationFrame(frame)}}).catch(function(){})}}}
function nf(x){return x.toLocaleString("en-US")}
function m1(x){return(Math.round(x*10)/10).toLocaleString("en-US",{minimumFractionDigits:1,maximumFractionDigits:1})}
var cur="",curSize="",FXR=0,mny=function(a,b){var f=function(x){return FXR?"€"+Math.round(x/FXR/5)*5:nf(x)};return f(a)+(b?" – "+f(b):"")+(FXR?"":" UAH")};if(window.NEO_FX)window.NEO_FX().then(function(v){FXR=v;redraw()});
var Q=null,QS={};
function priceQ(q,sel,m){var Z=["fix","m","ln","m2","pm","cut","el"],c={fix:0,m:0,ln:0,m2:0,pm:0,cut:0,el:0},ad=function(x){Z.forEach(function(k){c[k]+=x[k]||0})};ad(q.B);
 (q.g||[]).forEach(function(g){var e=g.e.filter(function(x){return x.id===sel[g.id]})[0]||g.e.filter(function(x){return x.id===g.def})[0]||g.e[0];if(e)ad(e.c)});
 var per=m.base?2*(m.w+m.h)/100:0,area=m.base?m.w*m.h/1e4*(1+(q.waste||0)/100):0,cut=m.base?m.len+per:0,cost=c.fix+c.m*m.len+c.m2*area+c.pm*per+c.cut*cut+c.el*m.el,p=q.psu;
 if(p&&p.on&&m.len>0){var W=Math.round(m.len*p.wpm*10)/10,need=Math.round(W*(1+p.rs/100)*10)/10;if(need>0){if(p.fixed)cost+=Math.max(1,Math.ceil(need/p.fixed.w))*p.fixed.p;else{var a=p.std.filter(function(x){return x.w>=need})[0]||p.pow.filter(function(x){return x.w>=need})[0];if(a)cost+=a.p;else{var mx=p.pow[p.pow.length-1]||p.std[p.std.length-1];if(mx)cost+=Math.ceil(need/mx.w)*mx.p}}}}
 return cost*(q.mk||0)/100}
function qOpts(){var el=$("#vzq");if(!el)return;var G=(Q&&Q.g||[]).filter(function(g){return !g.hide&&g.e.length>1});if(!G.length){el.hidden=true;el.innerHTML="";return}
 el.hidden=false;el.innerHTML=G.map(function(g){var cur=QS[g.id]||g.def;return'<label>'+tn(g.name)+'<select data-qg="'+g.id+'">'+g.e.map(function(e){return'<option value="'+e.id+'"'+(e.id===cur?" selected":"")+'>'+tn(e.name)+"</option>"}).join("")+"</select></label>"}).join("");
 el.querySelectorAll("select").forEach(function(s){s.addEventListener("change",function(){QS[s.dataset.qg]=s.value;last=draw(cx,opts(),(performance.now()-t0)/1000);upd(last)})})}
function qNames(){return(Q&&Q.g||[]).filter(function(g){return !g.hide&&g.e.length>1}).map(function(g){var e=g.e.filter(function(x){return x.id===(QS[g.id]||g.def)})[0];return e?tn(g.name)+": "+tn(e.name):""}).filter(Boolean).join(", ")}
function price(m){if(Q)return Math.max(MINP,priceQ(Q,QS,{len:m.len*LKf(),w:m.bw,h:m.bh,el:Math.max(1,Math.round(m.el*EK)),base:m.base}));var mid=Math.max(MINP,FIX+m.len*PM+m.area*PA+m.cut*PC);return mid}
function upd(L){var el=$("#vzp"),dt=$("#vzl"),pp=$("#vzpp");if(!el)return;
 if(!L||L.empty||!L.m){el.textContent="—";dt.textContent="";pp.textContent="";return}
 var m=L.m,w=L.wcm,h=L.hcm;curSize=w+"x"+h;
 dt.textContent=w+"×"+h+" cm · neon "+m1(m.len*LKf())+" m"+(m.cut>0?" · cutting contour "+m1(m.cut)+" m":"");
 if(!SH){el.textContent="We’ll quote after your request";pp.textContent="";cur=w+"×"+h+" cm, neon "+m1(m.len*LKf())+" m";return}
 if(Math.max(w,h)>300){el.textContent="On request";pp.textContent="";cur="";return}
 var mid=price(m),useU=Q&&SPU>=0,sp1=useU?SPU:mid*SP,lo=Math.max(MINP,Math.round((mid-sp1)/10)*10),hi=Math.round((mid+sp1)/10)*10;
 el.textContent=(useU?SPU>0:SP>0.001)?mny(lo,hi):mny(Math.round(mid/10)*10);
 pp.textContent="";
 cur=w+"×"+h+" cm, neon "+m1(m.len*LKf())+" m"+(Q&&qNames()?", "+qNames():"")+", "+el.textContent}
function btns(id,items,sel,attr){$(id).innerHTML=items.map(function(it,i){return'<button type="button" class="vb'+(sel(i,it)?" on":"")+'" data-'+attr+'="'+(it.v!==undefined?it.v:i)+'">'+(it.t||it)+"</button>"}).join("")}
function build(){
 $("#vzc").innerHTML=COL.map(function(c,i){return'<button type="button" class="sw'+(i===S.ci?" on":"")+'" data-ci="'+i+'" style="--c:'+c[0]+'" title="'+c[1]+'" aria-label="'+c[1]+'"></button>'}).join("");
 btns("#vzmd",[{v:"logo",t:"Artwork"},{v:"text",t:"Text"}],function(i,it){return it.v===S.mode},"md");
 var G=[{v:"c",t:"Script"},{v:"p",t:"Block"},{v:"d",t:"Double line"}];btns("#vzg",G,function(i,it){return it.v===S.grp},"g");
 var fl=FONTS.map(function(f,i){return{f:f,i:i}}).filter(function(x){return x.f[1]===S.grp});
 $("#vzf").innerHTML=fl.map(function(x){return'<button type="button" class="vb'+(x.i===S.fi?" on":"")+'" data-fi="'+x.i+'" style="font-family:\''+x.f[0]+'\',sans-serif">'+(x.f[2]||x.f[0])+"</button>"}).join("");
 var AN=[{v:"none",t:"No animation"},{v:"rgb",t:"RGB fade"},{v:"rainbow",t:"Rainbow"},{v:"chase",t:"Chasing light"},{v:"fill",t:"Fill"},{v:"twinkle",t:"Twinkle"}];btns("#vza",AN,function(i,it){return it.v===S.anim},"an");
 btns("#vzst",[{v:"1",t:"Centre line"},{v:"0",t:"Thick outline"}],function(i,it){return(it.v==="1")===!!S.cl},"st");
 btns("#vzb",[{v:"fig",t:"Shaped"},{v:"rect",t:"Rectangular"},{v:"none",t:"No backing"}],function(i,it){return it.v===S.back},"bk");
 btns("#vzk",[{v:"clear",t:"Clear"},{v:"black",t:"Black"}],function(i,it){return it.v===S.bc},"bc");
 btns("#vzbg",Object.keys(BGS).map(function(k){return{v:k,t:BGS[k]}}),function(i,it){return it.v===S.bg},"bg");
 btns("#vzlt",[{v:"1",t:"On"},{v:"0",t:"Off (daytime)"}],function(i,it){return(it.v==="1")===S.on},"lt");
 if($("#vztry"))ruler();
 document.querySelectorAll("[data-only]").forEach(function(e){e.hidden=e.dataset.only!==S.mode})}
function load(){var ps=[];FONTS.forEach(function(f){ps.push(document.fonts.load(fontStr(f,40),S.text||"Aa"))});return Promise.all(ps).catch(function(){})}
function pickFile(accept,cb,cam){var i=document.createElement("input");i.type="file";i.accept=accept;if(cam)i.setAttribute("capture","environment");i.onchange=function(){if(i.files&&i.files[0])cb(i.files[0])};i.click()}
function readImg(file,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){cb(im)};im.onerror=function(){alert("Couldn’t open the image")};im.src=r.result};r.readAsDataURL(file)}
var LIMG=null;
function buildMask(){if(!LIMG)return;var mx=700,sc=Math.min(1,mx/Math.max(LIMG.width,LIMG.height)),w=Math.max(2,Math.round(LIMG.width*sc)),h=Math.max(2,Math.round(LIMG.height*sc)),c=document.createElement("canvas");c.width=w;c.height=h;var g=c.getContext("2d",{willReadFrequently:true});g.drawImage(LIMG,0,0,w,h);
 var im=g.getImageData(0,0,w,h),d=im.data,i,tr=false;for(i=3;i<d.length;i+=4)if(d[i]<250){tr=true;break}
 var bg=[0,0,0];if(!tr){var cs=[0,(w-1)*4,(h-1)*w*4,((h-1)*w+w-1)*4];cs.forEach(function(o){bg[0]+=d[o]/4;bg[1]+=d[o+1]/4;bg[2]+=d[o+2]/4})}
 var thr=S.thr*2.2,x0=w,y0=h,x1=0,y1=0;
 for(var y=0;y<h;y++)for(var x=0;x<w;x++){i=(y*w+x)*4;var fg=tr?d[i+3]>128:(Math.abs(d[i]-bg[0])+Math.abs(d[i+1]-bg[1])+Math.abs(d[i+2]-bg[2]))>thr;if(S.inv)fg=!fg;d[i]=d[i+1]=d[i+2]=0;d[i+3]=fg?255:0;if(fg){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
 if(x1<=x0||y1<=y0){LG=null;LGID++;return}
 g.putImageData(im,0,0);var cw=x1-x0+1,ch=y1-y0+1,o=document.createElement("canvas");o.width=cw;o.height=ch;o.getContext("2d").drawImage(c,x0,y0,cw,ch,0,0,cw,ch);LG={mask:o};LGID++}
document.addEventListener("click",function(e){var t=e.target.closest("button");if(!t||!document.getElementById("vzroot").contains(t))return;var d=t.dataset;
 if(d.ci!==undefined)S.ci=+d.ci;else if(d.g){S.grp=d.g;var f=FONTS.findIndex(function(x){return x[1]===d.g});if(FONTS[S.fi][1]!==d.g)S.fi=f}
 else if(d.fi!==undefined)S.fi=+d.fi;else if(d.an)S.anim=d.an;else if(d.bk)S.back=d.bk;else if(d.st!==undefined)S.cl=d.st==="1";else if(d.bc)S.bc=d.bc;
 else if(d.md){S.mode=d.md;if(d.md==="logo"&&!LG&&!LIMG){pickLogo()}}
 else if(d.bg){if(d.bg==="photo"&&!PH){pickPhoto();return}S.bg=d.bg;fit()}
 else if(t.id==="vzphoto"||t.id==="vzwall"){pickPhoto();return}else if(t.id==="vzcam"){pickPhoto(true);return}else if(t.id==="vzrul"){RU.on=!RU.on;ruler();return}else if(t.id==="vzrulok"){rulOk();return}else if(t.id==="vzrulx"){RU.ok=false;RU.on=false;ruler();redraw();return}
 else if(d.lt)S.on=d.lt==="1";
 else if(t.id==="vzlogob"){pickLogo();return}
 else if(t.id==="vzall"){grid("fonts");return}else if(t.id==="vzcols"){grid("cols");return}else if(t.id==="vzpng"){download();return}else if(t.id==="vzvid"){video(t);return}else if(t.id==="vzorder"){order();return}else if(t.id==="vzpos"){S.dx=0;S.dy=0}
 else if(d.pick!==undefined){var a=d.pick.split(":");if(a[0]==="f"){S.fi=+a[1];S.grp=FONTS[S.fi][1]}else S.ci=+a[1];$("#vzgrid").hidden=true;build();redraw();window.scrollTo({top:cv.getBoundingClientRect().top+scrollY-90,behavior:"smooth"});return}
 else return;build();redraw()});
function pickPhoto(cam){pickFile("image/*",function(f){readImg(f,function(im){var k=Math.min(1,1800/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);PH=c;S.bg="photo";S.dx=0;S.dy=0;RU.on=false;RU.ok=false;fit();
 S.dark=25;$("#vzdk").value=25;S.scale=45;$("#vzsc").value=45;build();ruler();redraw();cv.scrollIntoView({behavior:"smooth",block:"nearest"})})},cam)}
function ruler(){var ph=S.bg==="photo"&&!!PH,box=$("#vzov"),pan=$("#vzrp");$("#vztry").hidden=ph;$("#vzrb").hidden=!ph;pan.hidden=!(ph&&RU.on);box.hidden=!(ph&&RU.on);$("#vzrul").hidden=RU.on;$("#vzrul").textContent=RU.ok?"Change measurement":"Show at real size";$("#vzrst").textContent=RU.ok?"The sign is shown at real size. Change the width and it changes on the wall.":"For now the size on the photo is approximate.";var sc=$("#vzsc");sc.closest(".vz-r").hidden=ph&&RU.ok;if(!box.hidden)rulDraw()}
function rulDraw(){[["a","#vzha"],["b","#vzhb"]].forEach(function(x){var e=$(x[1]),p=RU[x[0]];e.style.left=p[0]*100+"%";e.style.top=p[1]*100+"%"});var l=$("#vzln");l.setAttribute("x1",RU.a[0]*100+"%");l.setAttribute("y1",RU.a[1]*100+"%");l.setAttribute("x2",RU.b[0]*100+"%");l.setAttribute("y2",RU.b[1]*100+"%")}
function rulOk(){var v=parseFloat(String($("#vzrcm").value).replace(",",".")),m=$("#vzrm");if(!(v>=2&&v<=2000)){m.textContent="Enter a length from 2 to 2000 cm.";return}m.textContent="";RU.cm=v;RU.ok=true;RU.on=false;ruler();redraw()}
["a","b"].forEach(function(k){var e=$("#vzh"+k),on=false;function mv(x,y){RU[k]=[Math.max(0,Math.min(1,x)),Math.max(0,Math.min(1,y))];rulDraw()}
 e.addEventListener("pointerdown",function(v){on=true;e.setPointerCapture(v.pointerId);v.preventDefault()});e.addEventListener("pointermove",function(v){if(!on)return;var r=cv.getBoundingClientRect();mv((v.clientX-r.left)/r.width,(v.clientY-r.top)/r.height)});e.addEventListener("pointerup",function(){on=false});e.addEventListener("pointercancel",function(){on=false});
 e.addEventListener("keydown",function(v){var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[v.key];if(!d)return;v.preventDefault();mv(RU[k][0]+d[0]*.005,RU[k][1]+d[1]*.005)})});
function pickLogo(){pickFile("image/*",function(f){readImg(f,function(im){LIMG=im;buildMask();S.mode="logo";build();redraw()})})}
$("#vzt").addEventListener("input",function(e){S.text=e.target.value;redraw()});
$("#vzh").addEventListener("input",function(e){S.w=e.target.value;redraw()});
$("#vzarc").addEventListener("input",function(e){S.arc=+e.target.value;redraw()});
$("#vzoff").addEventListener("input",function(e){S.off=+e.target.value;$("#vzoffv").textContent=S.off+" mm";redraw()});
$("#vzsc").addEventListener("input",function(e){S.scale=+e.target.value;redraw()});
$("#vzdk").addEventListener("input",function(e){S.dark=+e.target.value;redraw()});
$("#vzgl").addEventListener("input",function(e){S.glow=+e.target.value;redraw()});
$("#vzsz").addEventListener("change",function(e){S.size=e.target.checked;redraw()});
$("#vznm").addEventListener("change",function(e){S.mark=!e.target.checked;redraw()});
$("#vzthr").addEventListener("input",function(e){S.thr=+e.target.value;buildMask();redraw()});
$("#vzinv").addEventListener("change",function(e){S.inv=e.target.checked;buildMask();redraw()});
(function(){var dr=null;function pt(e){var r=cv.getBoundingClientRect(),k=W/r.width;return{x:(e.clientX-r.left)*k,y:(e.clientY-r.top)*k}}
 cv.addEventListener("pointerdown",function(e){var p=pt(e);dr={x:p.x,y:p.y,dx:S.dx,dy:S.dy};cv.setPointerCapture(e.pointerId);cv.style.cursor="grabbing"});
 cv.addEventListener("pointermove",function(e){if(!dr)return;var p=pt(e);S.dx=dr.dx+p.x-dr.x;S.dy=dr.dy+p.y-dr.y;redraw()});
 var end=function(){dr=null;cv.style.cursor="grab"};cv.addEventListener("pointerup",end);cv.addEventListener("pointercancel",end);cv.addEventListener("dblclick",function(){S.dx=0;S.dy=0;redraw()});cv.style.cursor="grab";cv.style.touchAction="none"})();
function grid(kind){var box=$("#vzgrid"),items=kind==="fonts"?FONTS.map(function(f,i){return{i:i,l:(f[2]||f[0])+(f[1]==="d"?" (double)":"")}}):COL.map(function(c,i){return{i:i,l:c[1]}});
 $("#vzgt").textContent=kind==="fonts"?"All fonts with your text":"See it in 10 colours";box.hidden=false;
 var wrap=$("#vzgi");wrap.innerHTML="";var w=420,h=240;
 items.forEach(function(it){var b=document.createElement("button");b.type="button";b.className="gi";b.dataset.pick=(kind==="fonts"?"f:":"c:")+it.i;var c=document.createElement("canvas");c.width=w;c.height=h;b.appendChild(c);var sp=document.createElement("span");sp.textContent=it.l;b.appendChild(sp);wrap.appendChild(b);
  var o=opts();o.W=w;o.H=h;o.anim="none";o.mode="text";o.on=true;o.dx=0;o.dy=0;o.scale=65;o.size=false;o.mark=false;o.dark=0;o.glow=0;if(kind==="fonts")o.fi=it.i;else o.ci=it.i;draw(c.getContext("2d"),o,0,true)});
 box.scrollIntoView({behavior:"smooth",block:"start"})}
function download(){cv.toBlob(function(b){var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="neonio-vizualizaciya.png";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)},"image/png")}
function video(btn){if(!window.MediaRecorder||!cv.captureStream){alert("Your browser can’t record video. Use PNG instead.");return}
 var mt=["video/webm;codecs=vp9","video/webm","video/mp4"].filter(function(m){return MediaRecorder.isTypeSupported(m)})[0],ch=[],mr=new MediaRecorder(cv.captureStream(30),mt?{mimeType:mt}:undefined),old=btn.textContent;
 recording=true;redraw();btn.disabled=true;var left=6;btn.textContent="Recording… "+left+" s";var iv=setInterval(function(){left--;btn.textContent="Recording… "+Math.max(left,0)+" s"},1000);
 mr.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data)};
 mr.onstop=function(){clearInterval(iv);recording=false;btn.disabled=false;btn.textContent=old;var ext=/mp4/.test(mr.mimeType)?"mp4":"webm",b=new Blob(ch,{type:mr.mimeType||"video/webm"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="neonio-vizualizaciya."+ext;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800)};
 mr.start();setTimeout(function(){try{mr.stop()}catch(e){}},6000)}
function order(){var f=document.getElementById("leadForm");if(!f)return;var q=function(n){return f.querySelector("[name="+n+"]")};
 if(q("size")&&curSize)q("size").value=curSize;if(q("calc"))q("calc").value=cur;
 var what=S.mode==="logo"?"logo/artwork":"text “"+S.text.replace(/\n/g," / ")+"”, font "+(FONTS[S.fi][2]||FONTS[S.fi][0])+(FONTS[S.fi][1]==="d"?" (double line)":"");
 if(q("description"))q("description").value="Visualizer: "+what+", colour "+COL[S.ci][1]+", backing: "+({fig:"shaped",rect:"rectangular",none:"none"})[S.back]+", animation: "+$("#vza .on").textContent;
 var dt=f.querySelector("details.fd"),fi=q("'files[]'");if(dt)dt.open=true;
 if(fi&&window.DataTransfer)try{cv.toBlob(function(b){if(!b)return;try{var T=new DataTransfer(),nm="vizualizaciya.jpg";[].forEach.call(fi.files,function(x){if(x.name!==nm&&T.items.length<4)T.items.add(x)});T.items.add(new File([b],nm,{type:"image/jpeg"}));fi.files=T.files;fi.dispatchEvent(new Event("change",{bubbles:true}))}catch(e){}},"image/jpeg",.88)}catch(e){}
 document.getElementById("order").scrollIntoView({behavior:"smooth"})}
build();$("#vzoffv").textContent=S.off+" mm";redraw();
load().then(function(){redraw()});loadPubFonts();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(redraw);
})();

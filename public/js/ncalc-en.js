// Згенеровано з ncalc.js скриптом tools/en/build.py, руками не міняти.
(function(){
var TN=[["\u041c\u0430\u0442\u0435\u0440\u0456\u0430\u043b \u043e\u0441\u043d\u043e\u0432\u0438","Backing material"],["\u041c\u0430\u0442\u0435\u0440\u0456\u0430\u043b \u043f\u0456\u0434\u043a\u043b\u0430\u0434\u043a\u0438","Backing material"],["\u0422\u0438\u043f \u043d\u0435\u043e\u043d\u0443","Neon type"],["\u041f\u0456\u0434\u043a\u043b\u0430\u0434\u043a\u0430","Backing"],["\u041a\u0440\u0456\u043f\u043b\u0435\u043d\u043d\u044f","Mounting"],["\u0411\u043b\u043e\u043a \u0436\u0438\u0432\u043b\u0435\u043d\u043d\u044f","Power supply"],["\u0414\u0438\u043c\u043c\u0435\u0440","Dimmer"],["\u041a\u043e\u043b\u0456\u0440","Colour"],["\u041f\u0440\u043e\u0437\u043e\u0440\u0438\u0439","Clear"],["\u0411\u0456\u043b\u0438\u0439","White"],["\u0427\u043e\u0440\u043d\u0438\u0439","Black"],["\u041c\u0430\u0442\u043e\u0432\u0438\u0439","Matt"],["\u0414\u0437\u0435\u0440\u043a\u0430\u043b\u044c\u043d\u0438\u0439","Mirror"],["\u041a\u043e\u043b\u044c\u043e\u0440\u043e\u0432\u0438\u0439","Coloured"],["\u0427\u0435\u0440\u0432\u043e\u043d\u0438\u0439","Red"],["\u0411\u0435\u0437","No"],["\u0430\u043a\u0440\u0438\u043b","acrylic"],["\u043d\u0435\u043e\u043d","neon"],["\u041f\u0412\u0425","PVC"],["\u043a\u043e\u043c\u043f\u043e\u0437\u0438\u0442","composite"],["\u0444\u0430\u043d\u0435\u0440\u0430","plywood"],["\u043f\u0443\u043b\u044c\u0442","remote"],["\u043c\u043c","mm"],["\u0441\u043c","cm"]],tn=function(x){var r=String(x||"");TN.forEach(function(p){r=r.replace(new RegExp(p[0],"gi"),function(m,i){var t=p[1];return i&&!/^(PVC)$/.test(t)?t.toLowerCase():t.charAt(0).toUpperCase()+t.slice(1)})});return r.replace(/(\d)(mm|cm)/gi,function(m,a,b){return a+" "+b.toLowerCase()})};
var $=function(s){return document.querySelector(s)};if(!$("#nc"))return;
var MINP=2200,PM=985,FIX=1736,PA=0,PC=0,SH=1,Q=null,QS={},CFG={nc:"#ff0000",cc:"#000000",nl:"neon,неон,led",cl:"cut,cont,контур,порізк,акрил,acryl",sp:0};
var L=null,man={l:false,e:false},lastAuto="";
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var nf=function(x){return x.toLocaleString("en-US").replace(/ /g," ")},f1=function(x){return(Math.round(x*100)/100).toString()};
import("https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js").then(function(a){return import("https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js").then(function(f){
 var db=f.getFirestore(a.getApps().length?a.getApp():a.initializeApp({apiKey:"AIzaSyCgE4JKUCAQJqTXDdnBSabGOVJK8IhNUpA",authDomain:"neonio-a0e8b.firebaseapp.com",projectId:"neonio-a0e8b"}));
 return Promise.all([f.getDoc(f.doc(db,"pub/vis")).catch(function(){return null}),f.getDoc(f.doc(db,"pub/ncalc")).catch(function(){return null})])})}).then(function(r){
 var x=r[0]&&r[0].exists&&r[0].exists()&&r[0].data();
 if(x){if(+x.pm>0)PM=+x.pm;if(x.pa>=0)PA=+x.pa||0;if(x.pc>=0)PC=+x.pc||0;if(x.fix>=0)FIX=+x.fix||0;if(+x.min>0)MINP=+x.min;if(x.sh===0||x.sh===false)SH=0;
  if((x.src===1||x.src===true)&&x.q){try{Q=JSON.parse(x.q);if(!(Q&&Q.B&&Q.mk>0))Q=null}catch(e){Q=null}}}
 var y=r[1]&&r[1].exists&&r[1].exists()&&r[1].data();
 if(y){["nc","cc","nl","cl"].forEach(function(k){if(typeof y[k]==="string"&&y[k].trim())CFG[k]=y[k]});if(y.sp>=0)CFG.sp=+y.sp;if(y.sh===0||y.sh===false)SH=0}
 qOpts();if(L)classify(true);calc()}).catch(function(){});
function priceQ(q,sel,m){var Z=["fix","m","ln","m2","pm","cut","el"],c={fix:0,m:0,ln:0,m2:0,pm:0,cut:0,el:0},ad=function(x){Z.forEach(function(k){c[k]+=x[k]||0})};ad(q.B);
 (q.g||[]).forEach(function(g){var e=g.e.filter(function(x){return x.id===sel[g.id]})[0]||g.e.filter(function(x){return x.id===g.def})[0]||g.e[0];if(e)ad(e.c)});
 var per=m.base?2*(m.w+m.h)/100:0,area=m.base?m.w*m.h/1e4*(1+(q.waste||0)/100):0,cut=m.base?(m.cut!==undefined?m.cut:m.len+per):0,cost=c.fix+c.m*m.len+c.m2*area+c.pm*per+c.cut*cut+c.el*m.el,p=q.psu;
 if(p&&p.on&&m.len>0){var W=Math.round(m.len*p.wpm*10)/10,need=Math.round(W*(1+p.rs/100)*10)/10;if(need>0){if(p.fixed)cost+=Math.max(1,Math.ceil(need/p.fixed.w))*p.fixed.p;else{var a=p.std.filter(function(x){return x.w>=need})[0]||p.pow.filter(function(x){return x.w>=need})[0];if(a)cost+=a.p;else{var mx=p.pow[p.pow.length-1]||p.std[p.std.length-1];if(mx)cost+=Math.ceil(need/mx.w)*mx.p}}}}
 return cost*(q.mk||0)/100}
function qOpts(){var el=$("#ncq");if(!el)return;var G=(Q&&Q.g||[]).filter(function(g){return !g.hide&&g.e.length>1});if(!G.length){el.hidden=true;el.innerHTML="";return}
 el.hidden=false;el.innerHTML=G.map(function(g){var cur=QS[g.id]||g.def;return'<label>'+esc(tn(g.name))+'<select data-qg="'+esc(g.id)+'">'+g.e.map(function(e){return'<option value="'+esc(e.id)+'"'+(e.id===cur?" selected":"")+'>'+esc(tn(e.name))+"</option>"}).join("")+"</select></label>"}).join("");
 el.querySelectorAll("select").forEach(function(s){s.addEventListener("change",function(){QS[s.dataset.qg]=s.value;calc()})})}
function qNames(){return(Q&&Q.g||[]).filter(function(g){return !g.hide&&g.e.length>1}).map(function(g){var e=g.e.filter(function(x){return x.id===(QS[g.id]||g.def)})[0];return e?tn(g.name)+": "+tn(e.name):""}).filter(Boolean).join(", ")}
var UMM={mm:1,cm:10,in:25.4,pt:25.4/72,pc:25.4/6,px:25.4/96,"":25.4/96};
function attrMm(v){var m=/^\s*([\d.]+(?:e[+-]?\d+)?)\s*([a-z%]*)\s*$/i.exec(v||"");if(!m)return null;var u=m[2].toLowerCase();if(u==="%"||!(u in UMM))return null;return{v:+m[1],u:u,mm:+m[1]*UMM[u]}}
function rgbOf(s){var m=/rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(s||"");return m?[+m[1],+m[2],+m[3]]:null}
function hex(c){return"#"+c.map(function(v){return("0"+v.toString(16)).slice(-2)}).join("")}
function hexRgb(h){var m=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(h).trim());if(!m)return null;var s=m[1];if(s.length===3)s=s.replace(/./g,"$&$&");return[parseInt(s.slice(0,2),16),parseInt(s.slice(2,4),16),parseInt(s.slice(4,6),16)]}
function dist(a,b){return Math.sqrt((a[0]-b[0])*(a[0]-b[0])+(a[1]-b[1])*(a[1]-b[1])+(a[2]-b[2])*(a[2]-b[2]))}
function parseSvg(text){
 var doc=new DOMParser().parseFromString(text,"image/svg+xml");if(doc.querySelector("parsererror")||doc.documentElement.localName!=="svg")throw new Error("Couldn’t read the SVG file.");
 var src=doc.documentElement;src.querySelectorAll("script,foreignObject,iframe,image,audio,video,animate,set,animateTransform,animateMotion").forEach(function(e){e.remove()});
 [src].concat([].slice.call(src.querySelectorAll("*"))).forEach(function(e){[].slice.call(e.attributes).forEach(function(at){var n=at.name.toLowerCase(),v=String(at.value);if(n.indexOf("on")===0||/^\s*javascript:/i.test(v)||(n.indexOf("href")>=0&&!/^#/.test(v)))e.removeAttribute(at.name)});if(e.localName==="style")e.textContent=e.textContent.replace(/@import[^;]*;?/gi,"").replace(/url\([^)]*\)/gi,"none")});
 var wA=attrMm(src.getAttribute("width")),vbS=(src.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number),vb=vbS.length===4&&vbS.every(isFinite)&&vbS[2]>0&&vbS[3]>0?vbS:null;
 var svg=document.importNode(src,true),box=$("#ncprev");box.innerHTML="";svg.removeAttribute("width");svg.removeAttribute("height");svg.setAttribute("preserveAspectRatio","xMidYMid meet");
 var k=25.4/96,assumed=true;if(vb&&wA&&wA.u!==""&&wA.u!=="px"){k=wA.mm/vb[2];assumed=false}
 box.appendChild(svg);
 if(!vb){var bb0=svg.getBBox();if(!(bb0.width>0&&bb0.height>0))throw new Error("No lines found in the SVG.");svg.setAttribute("viewBox",[bb0.x,bb0.y,bb0.width,bb0.height].join(" "))}
 var RS=svg.getScreenCTM();if(!RS)throw new Error("Your browser couldn’t read the artwork.");var RI=RS.inverse();
 var items=[],els=svg.querySelectorAll("path,line,polyline,polygon,rect,circle,ellipse"),lim=Math.min(els.length,20000);
 for(var i=0;i<lim;i++){var e=els[i];if(e.closest("defs,clipPath,mask,pattern,symbol,marker"))continue;
  var cs=getComputedStyle(e);if(cs.display==="none"||cs.visibility==="hidden")continue;
  var c=cs.stroke&&cs.stroke!=="none"?rgbOf(cs.stroke):null;if(!c&&cs.fill&&cs.fill!=="none")c=rgbOf(cs.fill);if(!c)continue;
  var len,bb,M;try{len=e.getTotalLength();bb=e.getBBox();M=RI.multiply(e.getScreenCTM())}catch(x){continue}if(!(len>0)||!M)continue;
  var s=Math.sqrt(Math.abs(M.a*M.d-M.b*M.c)),xs=[],ys=[];[[bb.x,bb.y],[bb.x+bb.width,bb.y],[bb.x,bb.y+bb.height],[bb.x+bb.width,bb.y+bb.height]].forEach(function(p){xs.push((M.a*p[0]+M.c*p[1]+M.e)*k);ys.push((M.b*p[0]+M.d*p[1]+M.f)*k)});
  var d=e.localName==="path"?(e.getAttribute("d")||""):"";
  items.push({key:hex(c),rgb:c,len:len*s*k,n:e.localName==="path"?Math.max(1,(d.match(/[Mm]/g)||[]).length):1,bb:[Math.min.apply(null,xs),Math.min.apply(null,ys),Math.max.apply(null,xs),Math.max.apply(null,ys)],el:e})}
 if(!items.length)throw new Error("No coloured lines found in the SVG. Convert text to curves and set a stroke colour.");
 var groups={};items.forEach(function(it){var g=groups[it.key]=groups[it.key]||{key:it.key,label:it.key,rgb:it.rgb,len:0,n:0};g.len+=it.len;g.n+=it.n});
 return{kind:"svg",items:items,groups:groups,assumed:assumed,svg:svg}}
var UD={1:25.4,2:304.8,3:1609344,4:1,5:10,6:1000,8:2.54e-5,9:.0254,10:914.4};
function arcPts(cx,cy,r,a0,sw){var n=Math.max(4,Math.ceil(Math.abs(sw)/(Math.PI/90))),o=[];for(var i=0;i<=n;i++){var a=a0+sw*i/n;o.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}return o}
function bulgePts(p1,p2,b){var dx=p2[0]-p1[0],dy=p2[1]-p1[1],d=Math.sqrt(dx*dx+dy*dy);if(!(d>0))return[p1];var th=4*Math.atan(b),t=Math.tan(th/2);if(!isFinite(t)||Math.abs(t)<1e-9)return[p1,p2];var off=(d/2)/t,cx=(p1[0]+p2[0])/2+(-dy/d)*off,cy=(p1[1]+p2[1])/2+(dx/d)*off,r=Math.sqrt((p1[0]-cx)*(p1[0]-cx)+(p1[1]-cy)*(p1[1]-cy));return arcPts(cx,cy,r,Math.atan2(p1[1]-cy,p1[0]-cx),th)}
function splinePts(deg,knots,cp){var n=cp.length,p=deg,o=[];if(n<2||knots.length!==n+p+1)return cp.slice();var u0=knots[p],u1=knots[n],N=Math.max(40,n*12);
 for(var s=0;s<=N;s++){var u=u0+(u1-u0)*s/N;if(s===N)u=u1-1e-9*(u1-u0);var k=p;while(k<n-1&&u>=knots[k+1])k++;var d=[];for(var j=0;j<=p;j++)d.push(cp[j+k-p].slice());
  for(var r=1;r<=p;r++)for(var j=p;j>=r;j--){var den=knots[j+1+k-r]-knots[j+k-p],al=den?(u-knots[j+k-p])/den:0;d[j]=[(1-al)*d[j-1][0]+al*d[j][0],(1-al)*d[j-1][1]+al*d[j][1]]}
  o.push(d[p])}return o}
function parseDxf(text){
 var ls=text.split(/\r?\n/),P=[];for(var i=0;i+1<ls.length;i+=2){var c=parseInt(ls[i],10);if(isNaN(c))continue;P.push([c,ls[i+1].trim()])}
 var ins=null;for(i=0;i<P.length-1;i++)if(P[i][0]===9&&P[i][1]==="$INSUNITS"&&P[i+1][0]===70){ins=+P[i+1][1];break}
 var k=(ins&&UD[ins])||1,assumed=!(ins&&UD[ins]);
 var st=-1;for(i=0;i<P.length-1;i++)if(P[i][0]===2&&P[i][1]==="ENTITIES"&&P[i-1]&&P[i-1][1]==="SECTION"){st=i+1;break}
 if(st<0)throw new Error("No ENTITIES section in the DXF (an ASCII DXF is needed).");
 var E=[],cur=null;for(i=st;i<P.length;i++){if(P[i][0]===0){if(P[i][1]==="ENDSEC")break;cur={t:P[i][1],p:[]};E.push(cur)}else if(cur)cur.p.push(P[i])}
 var items=[],ign=0,layers={};
 function add(layer,pts,closed){if(pts.length<2)return;if(closed)pts=pts.concat([pts[0]]);var len=0,x0=1e18,y0=1e18,x1=-1e18,y1=-1e18;for(var j=0;j<pts.length;j++){var q=pts[j];if(j)len+=Math.sqrt(Math.pow(q[0]-pts[j-1][0],2)+Math.pow(q[1]-pts[j-1][1],2));x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1])}
  if(!(len>0))return;pts=pts.map(function(q){return[q[0]*k,q[1]*k]});items.push({key:layer,len:len*k,n:1,bb:[x0*k,y0*k,x1*k,y1*k],pts:pts})}
 for(i=0;i<E.length;i++){var e=E[i],g=function(c,from){for(var j=from||0;j<e.p.length;j++)if(e.p[j][0]===c)return+e.p[j][1];return undefined},ly="0";for(var j=0;j<e.p.length;j++)if(e.p[j][0]===8){ly=e.p[j][1];break}
  if(e.t==="LINE"){add(ly,[[g(10),g(20)],[g(11),g(21)]])}
  else if(e.t==="CIRCLE"){add(ly,arcPts(g(10),g(20),g(40),0,2*Math.PI))}
  else if(e.t==="ARC"){var a0=g(50)*Math.PI/180,a1=g(51)*Math.PI/180;if(a1<=a0)a1+=2*Math.PI;add(ly,arcPts(g(10),g(20),g(40),a0,a1-a0))}
  else if(e.t==="ELLIPSE"){var cx=g(10),cy=g(20),mx=g(11),my=g(21),ra=g(40)||1,t0=g(41)||0,t1=g(42);if(t1===undefined)t1=2*Math.PI;if(t1<=t0)t1+=2*Math.PI;var pts=[];for(var s=0;s<=180;s++){var t=t0+(t1-t0)*s/180;pts.push([cx+mx*Math.cos(t)-my*ra*Math.sin(t),cy+my*Math.cos(t)+mx*ra*Math.sin(t)])}add(ly,pts)}
  else if(e.t==="LWPOLYLINE"){var fl=g(70)||0,V=[];e.p.forEach(function(q){if(q[0]===10)V.push({x:+q[1],y:0,b:0});else if(q[0]===20&&V.length)V[V.length-1].y=+q[1];else if(q[0]===42&&V.length)V[V.length-1].b=+q[1]});
   var pts2=[],cl=!!(fl&1);for(var v=0;v<V.length;v++){var nx=V[v+1]||(cl?V[0]:null),a=[V[v].x,V[v].y];if(nx&&V[v].b){bulgePts(a,[nx.x,nx.y],V[v].b).forEach(function(q){pts2.push(q)})}else pts2.push(a)}add(ly,pts2,cl&&!(V.length&&V[V.length-1].b))}
  else if(e.t==="POLYLINE"){var fl2=g(70)||0,V2=[];var j2=i+1;while(j2<E.length&&E[j2].t==="VERTEX"){var x=E[j2].p.filter(function(q){return q[0]===10})[0],y=E[j2].p.filter(function(q){return q[0]===20})[0],bu=E[j2].p.filter(function(q){return q[0]===42})[0];if(x&&y)V2.push({x:+x[1],y:+y[1],b:bu?+bu[1]:0});j2++}
   var pts3=[],cl2=!!(fl2&1);for(var v2=0;v2<V2.length;v2++){var nx2=V2[v2+1]||(cl2?V2[0]:null),a2=[V2[v2].x,V2[v2].y];if(nx2&&V2[v2].b)bulgePts(a2,[nx2.x,nx2.y],V2[v2].b).forEach(function(q){pts3.push(q)});else pts3.push(a2)}add(ly,pts3,cl2&&!(V2.length&&V2[V2.length-1].b));i=j2}
  else if(e.t==="SPLINE"){var deg=g(71)||3,kn=[],cp=[],fit=[];e.p.forEach(function(q){if(q[0]===40)kn.push(+q[1]);else if(q[0]===10)cp.push([+q[1],0]);else if(q[0]===20&&cp.length)cp[cp.length-1][1]=+q[1];else if(q[0]===11)fit.push([+q[1],0]);else if(q[0]===21&&fit.length)fit[fit.length-1][1]=+q[1]});
   add(ly,fit.length>=2?fit:splinePts(deg,kn,cp),((g(70)||0)&1)===1)}
  else if(e.t!=="VERTEX"&&e.t!=="SEQEND"&&e.t!=="ENDSEC")ign++}
 if(!items.length)throw new Error("No lines, arcs or polylines found in the DXF.");
 var groups={};items.forEach(function(it){var g=groups[it.key]=groups[it.key]||{key:it.key,label:it.key,len:0,n:0};g.len+=it.len;g.n+=it.n});
 return{kind:"dxf",items:items,groups:groups,assumed:assumed,ign:ign}}
function words(s){return String(s||"").toLowerCase().split(",").map(function(x){return x.trim()}).filter(Boolean)}
function auto(g){var nn=words(CFG.nc),cc=words(CFG.cc);
 if(L.kind==="svg"){var nr=CFG.nc.split(",").map(hexRgb).filter(Boolean),cr=CFG.cc.split(",").map(hexRgb).filter(Boolean),c=g.rgb;
  if(nr.some(function(x){return dist(x,c)<90}))return"n";if(cr.some(function(x){return dist(x,c)<90}))return"c";
  if(c[0]>170&&c[1]<110&&c[2]<110)return"n";if(c[0]<80&&c[1]<80&&c[2]<80)return"c";return"x"}
 var nm=g.key.toLowerCase(),nl=words(CFG.nl),cl=words(CFG.cl);
 if(nl.some(function(w){return nm.indexOf(w)>=0}))return"n";if(cl.some(function(w){return nm.indexOf(w)>=0}))return"c";return"x"}
function classify(keep){var keys=Object.keys(L.groups);keys.forEach(function(k){if(!keep||!L.as[k])L.as[k]=auto(L.groups[k])});
 if(!keys.some(function(k){return L.as[k]==="n"})){var best=null;keys.forEach(function(k){if(L.as[k]==="c")return;if(!best||L.groups[k].len>L.groups[best].len)best=k});if(!best&&keys.length)best=keys.sort(function(a,b){return L.groups[b].len-L.groups[a].len})[0];if(best)L.as[best]="n"}}
function totals(){var t={nl:0,nn:0,cl:0,cn:0,x0:1e18,y0:1e18,x1:-1e18,y1:-1e18,any:false},hasC=false;
 L.items.forEach(function(it){var a=L.as[it.key];if(a==="n"){t.nl+=it.len;t.nn+=it.n}else if(a==="c"){t.cl+=it.len;t.cn+=it.n;hasC=true}else return;t.any=true;t.x0=Math.min(t.x0,it.bb[0]);t.y0=Math.min(t.y0,it.bb[1]);t.x1=Math.max(t.x1,it.bb[2]);t.y1=Math.max(t.y1,it.bb[3])});
 t.w=t.any?(t.x1-t.x0)/10:0;t.h=t.any?(t.y1-t.y0)/10:0;t.hasC=hasC;return t}
function drawPrev(){
 if(L.kind==="svg"){L.items.forEach(function(it){var a=L.as[it.key],s=it.el.style;s.fill="none";s.vectorEffect="non-scaling-stroke";if(a==="n"){s.stroke="#ff3d9a";s.strokeWidth="2.4";s.strokeDasharray="none";s.opacity="1";s.filter="drop-shadow(0 0 3px #ff3d9a)"}else if(a==="c"){s.stroke="#9aa3b2";s.strokeWidth="1.5";s.strokeDasharray="6 4";s.opacity="1";s.filter="none"}else{s.stroke="#555";s.strokeWidth="1";s.strokeDasharray="none";s.opacity=".35";s.filter="none"}});return}
 var x0=1e18,y0=1e18,x1=-1e18,y1=-1e18;L.items.forEach(function(it){x0=Math.min(x0,it.bb[0]);y0=Math.min(y0,it.bb[1]);x1=Math.max(x1,it.bb[2]);y1=Math.max(y1,it.bb[3])});
 var pad=Math.max(x1-x0,y1-y0)*.03+1,sw=Math.max(x1-x0,y1-y0)/300,p=L.items.map(function(it){var a=L.as[it.key],st=a==="n"?'stroke="#ff3d9a" stroke-width="'+sw*2+'"':a==="c"?'stroke="#9aa3b2" stroke-width="'+sw+'" stroke-dasharray="'+sw*6+' '+sw*4+'"':'stroke="#555" stroke-width="'+sw+'" opacity=".35"';return'<polyline fill="none" '+st+' points="'+it.pts.map(function(q){return(q[0]-x0).toFixed(2)+","+(y1-q[1]).toFixed(2)}).join(" ")+'"/>'}).join("");
 $("#ncprev").innerHTML='<svg viewBox="'+(-pad)+" "+(-pad)+" "+(x1-x0+2*pad)+" "+(y1-y0+2*pad)+'" preserveAspectRatio="xMidYMid meet">'+p+"</svg>"}
function mapUI(){var keys=Object.keys(L.groups).sort(function(a,b){return L.groups[b].len-L.groups[a].len}).slice(0,24);
 $("#ncmap").innerHTML=keys.map(function(k){var g=L.groups[k],sw=L.kind==="svg"?'<i style="background:'+esc(k)+'"></i>':'<i style="background:#bbb"></i>';
  return'<div class="nc-row">'+sw+'<span>'+esc(L.kind==="svg"?k:"layer “"+k+"”")+'<span class="mut"> · '+f1(g.len/1000)+' m · '+g.n+' pcs</span></span><span></span><select data-k="'+esc(k)+'" aria-label="What these lines are"><option value="n"'+(L.as[k]==="n"?" selected":"")+'>Neon</option><option value="c"'+(L.as[k]==="c"?" selected":"")+'>Backing cutting contour</option><option value="x"'+(L.as[k]==="x"?" selected":"")+'>Ignore</option></select></div>'}).join("");
 $("#ncmap").querySelectorAll("select").forEach(function(s){s.addEventListener("change",function(){L.as[s.dataset.k]=s.value;man.l=man.e=false;layoutApply(true)})})}
function layoutApply(resetScale){var t=totals();L.t=t;if(!t.any){$("#nctot").textContent="Choose at least one group of lines as neon.";drawPrev();return}
 if(resetScale)L.scale=1;L.W0=t.w;L.H0=t.h;fillFields();drawPrev();
 $("#nctot").innerHTML="Neon: <b>"+f1(t.nl/1000*L.scale)+" m</b>, "+t.nn+" pcs · Cutting contour: <b>"+(t.hasC?f1(t.cl/1000*L.scale)+" m":"none")+"</b> · Artwork size: <b>"+f1(t.w)+"×"+f1(t.h)+" cm</b>";calc()}
function fillFields(){var t=L.t,s=L.scale;$("#ncw").value=f2(t.w*s);$("#nch").value=f2(t.h*s);if(!man.l)$("#ncl").value=f2(t.nl/1000*s);if(!man.e)$("#nce").value=Math.max(1,t.nn)}
function f2(x){return String(Math.round(x*10)/10)}
function msg(t,err){var m=$("#ncmsg");m.hidden=!t;m.className="nc-msg"+(err?" err":"");m.textContent=t||""}
function load(file){
 if(!file)return;if(file.size>15*1048576){msg("The file is too large (over 15 MB).",true);return}
 var name=file.name,ext=(name.split(".").pop()||"").toLowerCase();
 if(!/^(svg|dxf)$/.test(ext)){msg(/^(cdr|ai|pdf|eps)$/.test(ext)?"The calculator can’t read ."+ext+" files. Save the artwork as SVG (in CorelDRAW: File → Export → SVG, units in millimetres).":"SVG and DXF files are supported.",true);return}
 file.text().then(function(text){var r;$("#nclay").hidden=false;try{r=ext==="svg"?parseSvg(text):parseDxf(text)}catch(e){$("#nclay").hidden=true;L=null;msg(e.message||"Couldn’t read the artwork.",true);return}
  L=r;L.as={};L.scale=1;L.name=name;L.text=text;man={l:false,e:false};classify(false);mapUI();layoutApply(true);
  var t=L.t;msg("✅ Artwork “"+name+"”: "+f1(t.w)+"×"+f1(t.h)+" cm · neon "+f1(t.nl/1000)+" m"+(t.hasC?" · contour "+f1(t.cl/1000)+" m":"")+(L.assumed?". The file has no units, so we assumed millimetres or pixels. If the size is wrong, correct the width and the lengths will update.":"")+(L.ign?" Some objects (text, hatching) were skipped. Convert them to curves.":""),false)}).catch(function(){msg("Couldn’t read the file.",true)})}
function calc(){
 var w=+$("#ncw").value,h=+$("#nch").value,len=+$("#ncl").value,el=Math.max(1,Math.round(+$("#nce").value||1)),base=$("#ncb").value==="1",P=$("#ncp"),N=$("#ncn");
 if(!(w>0&&h>0&&len>0)){P.textContent="—";N.textContent="Enter the width, height and neon length";ncCur="";return}
 var per=2*(w+h)/100,cut=(L&&L.t&&L.t.hasC)?L.t.cl/1000*L.scale:undefined,m={len:len,w:w,h:h,el:el,base:base,cut:cut},price;
 if(Q)price=priceQ(Q,QS,m);else price=FIX+len*PM+(base?w*h/1e4*PA+(cut!==undefined?cut:len+per)*PC:0);
 price=Math.max(MINP,price);var lo=Math.round(price/10)*10,txt;
 var det=w+"×"+h+" cm · neon "+f1(len)+" m, "+el+" "+(el===1?"line":"lines")+(base?" · backing contour "+f1(cut!==undefined?cut:len+per)+" m":" · no backing")+(Q&&qNames()?" · "+qNames():"");
 if(!SH){P.textContent="We’ll quote after your request";N.textContent=det;ncCur=det;return}
 if(CFG.sp>0){var a=Math.round(Math.max(MINP,price-CFG.sp)/10)*10,b=Math.round((price+CFG.sp)/10)*10;txt=mny(a,b)}else txt=mny(lo);
 P.textContent=txt;N.textContent=det;ncCur=det+", "+txt}
var ncCur="",FXR=0;function mny(a,b){var f=function(x){return FXR?"€"+Math.round(x/FXR/5)*5:nf(x)};return f(a)+(b?" – "+f(b):"")+(FXR?"":" UAH")}if(window.NEO_FX)window.NEO_FX().then(function(v){FXR=v;calc()});
["ncw","nch"].forEach(function(id){$("#"+id).addEventListener("input",function(){if(L&&L.t&&L.t.any&&L.W0>0&&L.H0>0){var v=+this.value;if(v>0){L.scale=id==="ncw"?v/L.W0:v/L.H0;var o=id==="ncw"?"nch":"ncw";$("#"+o).value=f2((id==="ncw"?L.H0:L.W0)*L.scale);if(!man.l)$("#ncl").value=f2(L.t.nl/1000*L.scale);$("#nctot").innerHTML="Neon: <b>"+f1(L.t.nl/1000*L.scale)+" m</b>, "+L.t.nn+" pcs · Cutting contour: <b>"+(L.t.hasC?f1(L.t.cl/1000*L.scale)+" m":"none")+"</b> · Size: <b>"+f1(L.W0*L.scale)+"×"+f1(L.H0*L.scale)+" cm</b>"}}calc()})});
$("#ncl").addEventListener("input",function(){man.l=true;calc()});$("#nce").addEventListener("input",function(){man.e=true;calc()});$("#ncb").addEventListener("change",calc);
$("#ncf").addEventListener("change",function(){load(this.files&&this.files[0]);this.value=""});
$("#ncgo").addEventListener("click",function(){var f=document.getElementById("leadForm");if(!f)return;var q=function(n){return f.querySelector("[name="+n+"]")};
 if(q("size")&&+$("#ncw").value&&+$("#nch").value)q("size").value=Math.round($("#ncw").value*10)/10+"x"+Math.round($("#nch").value*10)/10;if(q("calc"))q("calc").value=ncCur;
 var d=q("description"),auto="Website estimate: "+ncCur+".";if(d&&(!d.value||d.value===lastAuto)){d.value=auto;lastAuto=auto}
 if(q("layout")){if(L&&L.text&&L.text.length<=350000){q("layout").value=L.text;q("layoutName").value=L.name}else{q("layout").value="";q("layoutName").value=L?L.name+" (file too large, please send it to us)":""}}});
qOpts();calc();
})();

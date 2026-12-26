// Орієнтовна вартість неонової вивіски за розмірами.
// Формула побудована за виконаними замовленнями (неон, гривня): ціна ≈ A + B·(ширина + висота).
// Щоб змінити ціни, правте цифри нижче.
(function(){
var A=-1880,B=62.93,MIN=2200,SPREAD=0.3,MAXDIM=300;
var w=document.getElementById("cw"),h=document.getElementById("ch"),p=document.getElementById("cp"),n=document.getElementById("cn"),go=document.getElementById("cgo");
if(!w||!h||!p)return;
var fmt=function(x){return Math.round(x/100)*100};
var nf=function(x){return x.toLocaleString("uk-UA").replace(/ /g," ")};
var cur="",EN=document.documentElement.lang==="en",fx=0;
var mny=function(lo,hi){return EN?(fx?"€"+Math.round(lo/fx/5)*5+" – €"+Math.round(hi/fx/5)*5:nf(lo)+" – "+nf(hi)+" UAH"):nf(lo)+" – "+nf(hi)+" грн"};
function upd(){var W=+w.value,H=+h.value;cur="";
 if(!(W>=10&&H>=10)){p.textContent="—";n.textContent=EN?"Enter a width and height from 10 cm":"Вкажіть ширину й висоту від 10 см";return}
 if(Math.max(W,H)>MAXDIM){p.textContent=EN?"On request":"Індивідуально";n.textContent=EN?"We quote large sizes individually":"Для великих розмірів розрахуємо вартість окремо";cur=W+"×"+H+" см, індивідуальний розрахунок";return}
 var mid=Math.max(MIN,A+B*(W+H)),lo=fmt(mid*(1-SPREAD)),hi=fmt(mid*(1+SPREAD));
 p.textContent=mny(lo,hi);n.textContent=(EN?"Size ":"Розмір ")+W+"×"+H+(EN?" cm":" см");cur=W+"×"+H+" см, "+nf(lo)+" – "+nf(hi)+" грн"}
w.addEventListener("input",upd);h.addEventListener("input",upd);upd();if(EN&&window.NEO_FX)window.NEO_FX().then(function(v){fx=v;upd()});
if(go)go.addEventListener("click",function(){var f=document.getElementById("leadForm");if(!f)return;var s=f.querySelector('[name=size]'),c=f.querySelector('[name=calc]');if(s&&+w.value&&+h.value)s.value=w.value+"x"+h.value;if(c)c.value=cur;var dt=f.querySelector("details.fd");if(dt)dt.open=true})
})();

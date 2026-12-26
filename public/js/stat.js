// Статистика сайту. Ідентифікатор Google Analytics власник вказує в CRM (Заявки → Статистика сайту).
(function(){var K="neonio.ga",U="https://firestore.googleapis.com/v1/projects/neonio-a0e8b/databases/(default)/documents/pub/site?key=AIzaSyCgE4JKUCAQJqTXDdnBSabGOVJK8IhNUpA",on=false;
function start(id){if(on||!/^G-[A-Z0-9]{6,14}$/.test(id))return;on=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
 gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"});gtag("js",new Date());gtag("config",id);
 var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+id;document.head.appendChild(s)}
function ev(n,p){if(on)gtag("event",n,p||{})}
function load(){fetch(U).then(function(r){return r.ok?r.json():null}).then(function(d){var v=d&&d.fields&&d.fields.ga&&d.fields.ga.stringValue||"";try{sessionStorage.setItem(K,v||"-")}catch(e){}start(v)}).catch(function(){})}
var c="";try{c=sessionStorage.getItem(K)||""}catch(e){}
if(c)start(c);else if("requestIdleCallback"in window)requestIdleCallback(load,{timeout:2500});else setTimeout(load,1200);
addEventListener("neonio-lead",function(e){ev("generate_lead",{form:e.detail.form,files:e.detail.files})});
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href");
 if(/^tel:/.test(h))ev("contact",{method:"phone"});else if(/t\.me\//.test(h))ev("contact",{method:"telegram"});else if(/^viber:/.test(h))ev("contact",{method:"viber"});else if(/instagram\.com/.test(h))ev("contact",{method:"instagram"});else if(a.id==="cgo")ev("calculator_order")},true)})();

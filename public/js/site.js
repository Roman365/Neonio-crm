(function(){var d=document,r=d.documentElement;r.classList.add("js");
var nav=d.getElementById("nav"),bg=d.getElementById("burger");
if(bg)bg.addEventListener("click",function(){var o=nav.classList.toggle("on");bg.setAttribute("aria-expanded",o);d.body.style.overflow=o?"hidden":""});
d.querySelectorAll(".dd-b").forEach(function(b){b.addEventListener("click",function(e){e.stopPropagation();var p=b.parentNode,o=p.classList.toggle("open");b.setAttribute("aria-expanded",o)})});
d.addEventListener("click",function(){d.querySelectorAll(".dd.open").forEach(function(x){x.classList.remove("open")})});
d.querySelectorAll(".nav a").forEach(function(a){a.addEventListener("click",function(){nav.classList.remove("on");d.body.style.overflow=""})});
var io="IntersectionObserver"in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.08}):null;
d.querySelectorAll(".rv").forEach(function(e){io?io.observe(e):e.classList.add("in")});
setTimeout(function(){d.querySelectorAll(".rv:not(.in)").forEach(function(e){var b=e.getBoundingClientRect();if(b.top<innerHeight)e.classList.add("in")})},400);
var y=d.getElementById("yr");if(y)y.textContent=new Date().getFullYear();
d.querySelectorAll(".sb").forEach(function(b){b.addEventListener("click",function(){var t=d.getElementById(b.dataset.sl),w=t.clientWidth;t.scrollBy({left:(b.classList.contains("l")?-1:1)*w,behavior:"smooth"})})});
var lb=d.createElement("div");lb.className="lb";lb.innerHTML='<button class="x" aria-label="'+(d.documentElement.lang==="en"?"Close":"Закрити")+'">×</button><button class="p" aria-label="'+(d.documentElement.lang==="en"?"Previous":"Назад")+'">‹</button><img alt=""><button class="n" aria-label="'+(d.documentElement.lang==="en"?"Next":"Далі")+'">›</button>';d.body.appendChild(lb);
var im=lb.querySelector("img"),list=[],i=0;
function show(k){i=(k+list.length)%list.length;im.src=list[i].href}
d.querySelectorAll("a[data-lb]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();list=[].slice.call(a.closest(".gal").querySelectorAll("a[data-lb]"));show(list.indexOf(a));lb.classList.add("on")})});
lb.addEventListener("click",function(e){if(e.target===lb||e.target.classList.contains("x"))lb.classList.remove("on");else if(e.target.classList.contains("p"))show(i-1);else if(e.target.classList.contains("n"))show(i+1)});
d.addEventListener("keydown",function(e){if(!lb.classList.contains("on"))return;if(e.key==="Escape")lb.classList.remove("on");if(e.key==="ArrowLeft")show(i-1);if(e.key==="ArrowRight")show(i+1)})
})();

import os,html
OUT="/home/claude/neonio-crm/public"
PHONE_TXT="+38 096 407 57 35";PHONE="+380964075735"
SVG={
"phone":'<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/>',
"tg":'<path d="M21.9 4.3 18.6 19.6c-.25 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.27.27-.5.5-1 .5l.36-5.1 9.3-8.4c.4-.36-.09-.56-.63-.2L5.9 13.1l-5-1.56c-1.08-.34-1.1-1.08.23-1.6L20.5 2.5c.9-.33 1.7.2 1.4 1.8z" transform="translate(.4 .8) scale(.95)"/>',
"ig":'<path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5zM17.3 5.7a1.1 1.1 0 1 1-1.1 1.1 1.1 1.1 0 0 1 1.1-1.1z"/>',
"vb":'<path d="M12.2 2C7.5 2 3.4 4 3.4 10.3c0 3.1 1.2 5.2 3.2 6.4v3.6l3.1-2.3c.8.2 1.6.3 2.5.3 4.7 0 8.8-2 8.8-8s-4.1-8.3-8.8-8.3zm3.8 11.6c-.3.8-1.4 1.3-2.2 1-2.7-.9-4.5-2.7-5.5-5.3-.3-.8.2-1.9 1-2.2.4-.2.8-.1 1.1.3l.7 1c.2.3.2.7-.1.9l-.5.4c.5 1 1.2 1.7 2.2 2.2l.5-.5c.2-.3.6-.3.9-.1l1 .7c.4.3.5.7.4 1.1z"/>',
"pin":'<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z"/>',
}
def ic(n,c="ic"):return f'<svg class="{c}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{SVG[n]}</svg>'
SERV=[("neon_signs","neon-rainbow.png","Неонові вивіски","Сяючі вивіски зі штучного неону — стильно, яскраво та безпечніше за скло.","pk"),
("acrylic_sings","lightbox.png","Контражурні вивіски","Світло позаду літер створює ефект «ореолу» — вражаючий акцент для бренду.","cy"),
("lightbox","lightbox1.png","Лайтбокси","Класика зовнішньої реклами — світлові короби з вашим логотипом чи повідомленням.","am"),
("cnc","milling-machine.png","Фрезерна порізка","Точна механічна обробка пластику, композиту, фанери та інших матеріалів.","gr"),
("cnc","laser.png","Лазерна порізка","Ідеальні контури акрилу, пластику чи фанери з мінімальною втратою якості.","rd"),
("d_print","3d-printer.png","3D-друк","Прототипи, макети, об’ємні логотипи з пластику — точність у кожному шарі.","vi")]
NAV=[("neon_signs","Неонові вивіски"),("acrylic_sings","Контражурні вивіски"),("acrylic_letters","Об’ємні літери"),("lightbox","Лайтбокси"),("cnc","Фрезерна та лазерна порізка"),("d_print","3D-друк")]
STEPS=[("invoice.png","Отримуємо заявку","Збираємо вихідні дані проєкту та робимо прорахунок вартості."),("chat.png","Обговорюємо і затверджуємо візуалізацію","Якщо потрібно — дизайнер вносить коригування."),("team.png","Погодження макету","Виготовлення, пакування та відправка вивіски службами доставки.")]
def head(title,desc,path):
    import json
    url="https://neonio.com.ua/"+("" if path=="index" else path)
    biz={"@type":"LocalBusiness","@id":"https://neonio.com.ua/#biz","name":"Neonio","url":"https://neonio.com.ua/","telephone":PHONE,"image":"https://neonio.com.ua/img/photo/orgazm3.JPG","logo":"https://neonio.com.ua/img/logo.png","description":"Виготовлення LED-неонових вивісок, контражурних вивісок, об’ємних літер і лайтбоксів. Фрезерна та лазерна порізка, 3D-друк.","address":{"@type":"PostalAddress","addressLocality":"Львів","addressCountry":"UA"},"areaServed":"UA","sameAs":["https://instagram.com/neonio.ua","https://t.me/neonio_ua"]}
    ld=json.dumps({"@context":"https://schema.org","@graph":[biz,{"@type":"WebSite","url":"https://neonio.com.ua/","name":"Neonio","inLanguage":"uk"}]},ensure_ascii=False)
    nav="".join(f'<a href="/{p}">{t}</a>' for p,t in NAV)
    return f'''<!DOCTYPE html>
<html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:type" content="website"><meta property="og:image" content="https://neonio.com.ua/img/photo/orgazm3.JPG">
<meta name="theme-color" content="#06070b"><link rel="icon" href="/img/logo.png"><link rel="stylesheet" href="/css/site.css">
<link rel="canonical" href="{url}"><meta property="og:url" content="{url}"><meta property="og:locale" content="uk_UA"><meta property="og:site_name" content="Neonio"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{ld}</script>
</head><body>
<header class="hd"><div class="wrap hd-in">
<a class="brand" href="/"><img src="/img/logo.png" alt="" width="40" height="40"><span>NEONIO</span></a>
<nav class="nav" id="nav"><div class="dd"><button class="dd-b" type="button" aria-expanded="false">Послуги <i></i></button><div class="dd-m">{nav}</div></div><a href="/calculator">Калькулятор</a><a href="/tovary">Товари</a><a href="/vizualizator">Візуалізатор</a><a href="/about">Про нас</a><a href="/contact">Контакти</a></nav>
<div class="hd-r"><a class="hd-tel" href="tel:{PHONE}">{PHONE_TXT}</a><a class="so" href="https://t.me/neonio_ua" target="_blank" rel="noopener" aria-label="Telegram">{ic("tg")}</a><a class="so" href="viber://chat?number={PHONE}" aria-label="Viber">{ic("vb")}</a><button class="burger" id="burger" type="button" aria-label="Меню" aria-expanded="false"><span></span><span></span><span></span></button></div>
</div></header><main>'''
def foot():
    sv="".join(f'<li><a href="/{p}">{t}</a></li>' for p,t in NAV)
    return f'''</main><footer class="ft"><div class="wrap ft-in">
<div><a class="brand" href="/"><img src="/img/logo.png" alt="" width="40" height="40"><span>NEONIO</span></a><p class="mut">Неонові вивіски, лайтбокси, об’ємні літери, порізка та 3D-друк. Виготовляємо у Львові, доставляємо по всьому світу.</p></div>
<div><h4>Послуги</h4><ul>{sv}<li><a href="/calculator">Калькулятор вартості</a></li><li><a href="/vizualizator">Візуалізатор вивіски</a></li><li><a href="/tovary">Товари</a></li></ul></div>
<div><h4>Контакти</h4><ul class="ct"><li>{ic("phone")}<a href="tel:{PHONE}">{PHONE_TXT}</a></li><li>{ic("ig")}<a href="https://instagram.com/neonio.ua" target="_blank" rel="noopener">@neonio.ua</a></li><li>{ic("tg")}<a href="https://t.me/neonio_ua" target="_blank" rel="noopener">@neonio_ua</a></li><li>{ic("vb")}<a href="viber://chat?number={PHONE}">Viber чат</a></li><li>{ic("pin")}<span>м. Львів</span></li></ul></div>
</div><div class="wrap ft-b"><span>© <span id="yr">2026</span> Neonio</span></div></footer>
<div class="fab"><a class="fb tg" href="https://t.me/neonio_ua" target="_blank" rel="noopener" aria-label="Написати в Telegram">{ic("tg")}</a><a class="fb vb" href="viber://chat?number={PHONE}" aria-label="Написати у Viber">{ic("vb")}</a><a class="fb ph" href="tel:{PHONE}" aria-label="Зателефонувати">{ic("phone")}</a></div>
<script src="/js/site.js" defer></script><script src="/js/calc.js" defer></script><script src="/js/lead.js" type="module"></script></body></html>'''
def reveal(x):return f'<div class="rv">{x}</div>'
def sec(inner,cls=""):return f'<section class="sec {cls}"><div class="wrap">{inner}</div></section>'
def h2(t,sub=""):return f'<h2 class="h2">{t}</h2>'+(f'<p class="sub">{sub}</p>' if sub else "")
def gallery(items,title=None):
    g="".join(f'<a class="gi rv" data-lb href="/img/photo/{f}"><img loading="lazy" src="/img/photo/{f}" alt="{a}"></a>' for f,a in items)
    return sec((h2(title) if title else "")+f'<div class="gal">{g}</div>')
def services():
    c="".join(f'<a class="card sv {col} rv" href="/{p}"><img src="/img/icon/{i}" alt="" width="48" height="48"><h3>{t}</h3><p>{d}</p><span class="more">Детальніше →</span></a>' for p,i,t,d,col in SERV)
    return sec(h2("Наші послуги","Від ідеї та макета до готової вивіски.")+f'<div class="g3">{c}</div>')
def calc():
    return sec('''<div class="card calc rv" id="calc"><h2 class="h2">Скільки коштує неонова вивіска</h2><p class="sub">Вкажіть розмір, і ми покажемо орієнтовну вартість. Ціна розрахована за нашими виконаними замовленнями.</p>
<div class="cg"><label>Ширина, см<input id="cw" type="number" inputmode="numeric" min="10" max="300" value="80"></label><label>Висота, см<input id="ch" type="number" inputmode="numeric" min="10" max="300" value="40"></label>
<div class="cres" aria-live="polite"><span>Орієнтовна вартість</span><b id="cp">—</b><small id="cn"></small></div></div>
<p class="mut cnote">Це орієнтир. Остаточна ціна залежить від складності контурів, товщини неону, підкладки, диммера та доставки. Точний розрахунок і макет ми робимо безкоштовно.</p>
<a class="btn pk" href="#order" id="cgo">Замовити за цим розрахунком</a></div>''')
def ncalc():
    return sec('''<div class="card calc nc rv" id="nc"><h2 class="h2">Розрахунок неонової вивіски</h2><p class="sub">Введіть розміри або завантажте макет у SVG чи DXF, і ми самі поміряємо неон та контур. Ціна розраховується так само, як у нас на виробництві.</p>
<div class="nc-g"><label>Ширина, см<input id="ncw" type="number" inputmode="decimal" min="5" max="1000" step="1" value="80"></label><label>Висота, см<input id="nch" type="number" inputmode="decimal" min="5" max="1000" step="1" value="40"></label><label>Довжина неону, м<input id="ncl" type="number" inputmode="decimal" min="0.1" step="0.1" value="4"></label><label>Ліній неону (пайок), шт<input id="nce" type="number" inputmode="numeric" min="1" step="1" value="4"></label><label>Підкладка<select id="ncb"><option value="1">З підкладкою (акрил)</option><option value="0">Без підкладки</option></select></label></div>
<div class="nc-q" id="ncq" hidden></div>
<div class="nc-up"><div><b>📐 Є макет у SVG або DXF?</b><span class="mut"> Завантажте, і ми самі поміряємо довжину неону, контур порізки й розмір.</span></div><label class="btn nc-f">Обрати файл<input id="ncf" type="file" accept=".svg,.dxf,image/svg+xml" hidden></label></div>
<div id="ncmsg" class="nc-msg" role="status" aria-live="polite" hidden></div>
<div class="nc-lay" id="nclay" hidden><div class="nc-prev" id="ncprev" aria-label="Попередній перегляд макета"></div><div class="nc-map"><div class="mut nc-h">Лінії макета: оберіть, що це</div><div id="ncmap"></div><div id="nctot" class="mut nc-tot"></div></div></div>
<div class="nc-res" aria-live="polite"><div><span class="mut">Готова вивіска під ключ</span><b id="ncp">—</b><small id="ncn" class="mut"></small></div><a class="btn pk" href="#order" id="ncgo">Замовити за цим розрахунком</a></div>
<details class="nc-how"><summary>Як підготувати макет</summary><p class="mut">Малюйте неон лініями одного кольору (червоним), а контур акрилової підкладки іншим (чорним). У CorelDRAW: виділити все → Ctrl+Q (у криві) → Файл → Експорт → SVG, одиниці в міліметрах. У DXF неон і контур розкладіть по різних шарах. Файли CDR, AI й PDF калькулятор не читає: спершу збережіть макет у SVG.</p></details>
<p class="mut cnote">Ціна орієнтовна: менеджер перевірить макет, підтвердить точну вартість і виставить рахунок. Оплата лише після підтвердження.</p></div>''')
def steps():
    c="".join(f'<div class="card st rv"><span class="num">{n}</span><img src="/img/icon/{i}" alt="" width="48" height="48"><h3>{t}</h3><p>{d}</p></div>' for n,(i,t,d) in enumerate(STEPS,1))
    return sec(h2("Як ми працюємо")+f'<div class="g3">{c}</div>')
def form(title="Замовити прорахунок"):
    return sec(f'''<div class="form-card rv" id="order"><h2 class="h2 c">{title}</h2><p class="sub c">Залиште заявку, і ми розрахуємо вартість та підготуємо візуалізацію.</p>
<form id="leadForm" class="fm"><input type="hidden" name="calc" value=""><input type="hidden" name="layout" value=""><input type="hidden" name="layoutName" value=""><label>Ім’я<input type="text" name="name" placeholder="Ваше ім’я" autocomplete="name"></label>
<label>Телефон<input type="tel" name="phone" placeholder="+380…" required autocomplete="tel"></label>
<label>Email<input type="email" name="email" placeholder="email@example.com" autocomplete="email"></label>
<label>Розмір, см<input type="text" name="size" placeholder="Наприклад: 120x40"></label>
<label class="w">Опис<textarea name="description" rows="4" placeholder="Опишіть вашу ідею…"></textarea></label>
<fieldset><legend>Розміщення</legend><label class="ck"><input type="checkbox" name="placement[]" value="Внутрішня">Внутрішня</label><label class="ck"><input type="checkbox" name="placement[]" value="Зовнішня">Зовнішня</label></fieldset>
<fieldset><legend>Додаткові опції</legend><label class="ck"><input type="checkbox" name="options[]" value="Диммер (пульт)">Диммер (пульт)</label><label class="ck"><input type="checkbox" name="options[]" value="Диммер (WiFi)">Диммер (WiFi)</label></fieldset>
<label class="w">Файли (логотип, ескіз)<input type="file" name="files[]" multiple></label>
<button class="btn pk w" type="submit">Відправити заявку</button></form></div>''',"narrow")
def page(name,title,desc,body):
    open(f"{OUT}/{name}.html","w",encoding="utf8").write(head(title,desc,name)+body+foot())
def phero(h1,lead,extra=""):
    return f'<section class="phero"><div class="wrap"><h1>{h1}</h1><p class="lead">{lead}</p>{extra}</div></section>'
def slider(items,sid):
    s="".join(f'<div class="sl"><img loading="lazy" src="/img/photo/{f}" alt="{a}"></div>' for f,a in items)
    return f'<div class="slider rv"><button class="sb l" type="button" aria-label="Назад" data-sl="{sid}">‹</button><div class="strack" id="{sid}">{s}</div><button class="sb r" type="button" aria-label="Далі" data-sl="{sid}">›</button></div>'
def ul(items):return '<ul class="ticks">'+"".join(f"<li>{i}</li>" for i in items)+"</ul>"
PORT=[("ty-wow.jpg","Неонова вивіска"),("ok-beauty.jpg","Неонова вивіска"),("shoty.JPG","Неонова вивіска"),("teo-massage.jpg","Неонова вивіска"),("shayrma.jpg","Неонова вивіска"),("smoke-shop.jpg","Неонова вивіска")]
# ---------- home
stats=[("rocket.png","1500+","вивісок виготовлено"),("earth-grid.png","50+","країн, де працюють наші вироби"),("milling-machine.png","Власне","виробництво"),("high-quality.png","36 міс","гарантії"),("plane.png","Світ","доставка по всьому світу")]
st="".join(f'<div class="stat rv"><img src="/img/icon/{i}" alt="" width="40" height="40"><b>{a}</b><span>{b}</span></div>' for i,a,b in stats)
ben=[("Ефектність","Сяючі кольори LED-неону ніби оживають, надаючи вивісці особливого шарму та привабливості."),("Енергоефективність","У порівнянні з традиційними неоновими вивісками LED-неон споживає менше електроенергії, що робить його вигіднішим і екологічнішим."),("Тривалість","Світлодіоди мають велику тривалість служби, тому LED-неонові вивіски відзначаються довговічністю та стабільністю."),("Безпека","Вони не випромінюють тепло та не містять небезпечних речовин, як-от ртуть, тому безпечні у використанні.")]
bn="".join(f'<div class="card bn rv"><span class="num">{n}</span><h3>{t}</h3><p>{d}</p></div>' for n,(t,d) in enumerate(ben,1))
home=f'''<section class="hero"><div class="wrap hero-in"><div class="hero-t"><span class="tag">LED-неон · Львів</span><h1>Світло майбутнього: <em>LED-вивіски</em></h1>
<p class="lead">LED-технологія — нова ера у візуальній рекламі. Мінімалізм, безпечність, енергоефективність і безмежна свобода кольору без скляних трубок. Це штучний неон нового покоління.</p>
<div class="cta"><a class="btn pk" href="#order">Замовити прорахунок</a><a class="btn" href="#works">Наші роботи</a></div></div>
<div class="hero-i"><img class="a" src="/img/photo/orgazm3.JPG" alt="Неонова вивіска у кафе"><img class="b" src="/img/photo/orgazm2.JPG" alt="Інтер’єр із неоновою вивіскою"></div></div></section>
<section class="stats"><div class="wrap sg">{st}</div></section>
{services()}
{calc()}
{sec(h2("Переваги LED-вивісок")+f'<div class="split"><div class="g2">{bn}</div><div class="duo rv"><img loading="lazy" src="/img/photo/orgazm-burger.jpg" alt="Неонова вивіска"><img loading="lazy" src="/img/photo/girl_body.jpg" alt="Неонова вивіска"></div></div>')}
{steps()}
<div id="works">{gallery(PORT,"Портфоліо")}</div>
{form()}'''
page("index","Neonio — LED-вивіски, неон, лайтбокси, об’ємні літери у Львові","Виготовляємо LED-неонові вивіски, контражурні вивіски, лайтбокси та об’ємні літери. Власне виробництво, гарантія 36 місяців, доставка по всьому світу.",home)
page("services","Послуги — Neonio","Неонові вивіски, контражурні, лайтбокси, фрезерна та лазерна порізка, 3D-друк.",phero("Наші послуги","Повний цикл: дизайн, виготовлення, пакування та доставка.")+services()+calc()+steps()+form())
NBTN="<div class='cta'><a class='btn pk' href='/calculator'>Калькулятор вартості</a><a class='btn' href='/vizualizator'>Візуалізація вивіски</a><a class='btn' href='#order'>Замовити прорахунок</a></div>"
NUSE=[("Кафе, ресторани, бари","Назва закладу чи яскравий акцент над барною стійкою: неон створює атмосферу й привертає погляд ще з вулиці."),("Салони краси та барбершопи","Логотип студії, силует чи слоган. Тонкі лінії неону добре виглядають у дзеркальних і світлих інтер’єрах."),("Магазини та шоуруми","Вивіска над входом, акцент на вітрині чи фотозона для клієнтів. Зовнішні варіанти вологозахищені."),("Офіси, студії, коворкінги","Логотип компанії на стіні в приймальні, значущий слоган чи просто стильний декор."),("Події та фотозони","Весілля, дні народження, презентації: слова та символи у вашому кольорі, які ефектно виглядають на фото."),("Дім і подарунки","Ім’я, дата, цитата чи малюнок. Окрема стильна деталь для кімнати, студії чи спальні.")]
NMAT=[("Гнучкий LED-неон","Силіконовий профіль, що вигинається в будь-яку форму: літери, логотипи, лінійні малюнки. Кольори від теплого білого до RGB."),("Підкладка","Прозорий або чорний акрил, на якому закріплений неон. Контур підкладки вирізаємо за формою напису або в прямокутник."),("Блок живлення","Підбираємо за потужністю вивіски з запасом, щоб неон світився рівно й довго працював."),("Керування","Диммер із пультом або WiFi, регулювання яскравості, режими для RGB-неону."),("Монтаж","Дистанційні втулки, підвіс на тросах чи ланцюжках або кріплення на стіну. Підкажемо, що підійде вашому приміщенню."),("Вулична версія","Вологозахищений неон для фасадів і вітрин зовні, щоб вивіска переносила дощ і сніг.")]
NFAQ=[("Скільки коштує неонова вивіска?","Ціна залежить від довжини неону, розміру та складності підкладки, типу монтажу та додаткових опцій. Орієнтовну вартість ви побачите одразу в нашому калькуляторі, а точну підтвердимо після перевірки макета."),("Чи можна замовити вивіску за власним макетом?","Так. Надішліть логотип чи ескіз (SVG, DXF, PNG, JPG), і ми перетворимо його на лінії неону. Якщо макета немає, наш дизайнер підготує його безкоштовно."),("Можна побачити, як буде виглядати вивіска?","Так. У візуалізаторі на сайті введіть свій текст, оберіть шрифт, колір і тло, і побачите, як вивіска світитиметься. Картинку можна зберегти й показати колегам."),("Чи підходить неон для вулиці?","Для зовнішніх вивісок використовуємо вологозахищений LED-неон. Під час прорахунку вкажіть, що вивіска буде на вулиці, і ми підберемо відповідні матеріали та живлення."),("Чи можна змінити яскравість або колір?","Так. До вивіски можна додати диммер із пультом чи WiFi-керуванням, а для RGB-неону доступні різні режими світіння."),("Яка гарантія та доставка?","На вивіски діє гарантія 36 місяців. Виготовляємо у Львові, надійно пакуємо й доставляємо по Україні та по всьому світу.")]
NEONP=[("girl_body.jpg","Лінійна неонова вивіска"),("orgazm-burger.jpg","Неонова вивіска для закладу"),("ok-beauty.jpg","Неонова вивіска для салону краси"),("ty-wow.jpg","Неонова вивіска-цитата"),("shayrma.jpg","Неонова вивіска для шаурми"),("teo-massage.jpg","Неонова вивіска для студії масажу"),("smoke-shop.jpg","Неонова вивіска для магазину"),("shoty.JPG","Неоновий декор інтер’єру"),("orgazm3.JPG","Неонова вивіска в інтер’єрі")]
nuse="".join(f'<div class="card bn rv"><h3>{t}</h3><p>{d}</p></div>' for t,d in NUSE)
nmat="".join(f'<div class="card bn rv"><span class="num">{n}</span><h3>{t}</h3><p>{d}</p></div>' for n,(t,d) in enumerate(NMAT,1))
nfaq="".join(f'<details class="faq rv"><summary>{q}</summary><p>{a}</p></details>' for q,a in NFAQ)
nben="".join(f'<div class="card bn rv"><span class="num">{n}</span><h3>{t}</h3><p>{d}</p></div>' for n,(t,d) in enumerate(ben,1))
ncta=sec('<div class="card ncta rv"><div><h2 class="h2">Порахуйте та побачте свою вивіску</h2><p class="mut">Введіть розміри чи завантажте макет і дізнайтесь вартість, а у візуалізаторі подивіться, як вивіска світитиметься вночі.</p></div><div class="cta" style="margin:0"><a class="btn pk" href="/calculator">Калькулятор вартості</a><a class="btn" href="/vizualizator">Візуалізація вивіски</a></div></div>')
page("neon_signs","Неонові вивіски на замовлення у Львові — Neonio","Неонові LED-вивіски на замовлення: логотипи, написи, малюнки. Калькулятор вартості, візуалізація, гарантія 36 місяців, доставка по Україні та світу.",
 phero("Неонові вивіски на замовлення","LED-технологія, яку називають «штучним неоном», відкриває безмежні можливості для створення вражаючих вивісок. Насичені кольори, плавні переходи та відсутність скляних трубок роблять її безпечнішою й енергоефективнішою за традиційний неон. Виготовляємо у Львові й доставляємо по всьому світу.",NBTN)
 +sec('<div class="split"><div><h2 class="h2">Що таке LED-неон</h2><p>LED-неон — це гнучка світлодіодна стрічка в силіконовому профілі, яка світиться рівним світлом по всій довжині та виглядає як класична скляна трубка. На відміну від скла, її не треба гнути на гарячому пальнику: профіль вигинається за формою літер, логотипів і ліній, не б’ється та легший у транспортуванні й монтажі.</p><p>Ми створюємо вивіски повного циклу: з вашого ескізу чи ідеї готуємо макет, виготовляємо неон і підкладку, збираємо, перевіряємо в роботі, надійно пакуємо й відправляємо. Кожну вивіску тестуємо перед відправленням.</p>'+ul(["Яскраве рівне світіння без «темних» ділянок","Безпечна низька напруга, без скла та високої напруги","Будь-які кольори й шрифти, а також логотипи та малюнки в одну лінію","Гарантія 36 місяців на вивіску"])+'</div><div class="duo rv"><img loading="lazy" src="/img/photo/orgazm-burger.jpg" alt="Неонова вивіска бургер"><img loading="lazy" src="/img/photo/ok-beauty.jpg" alt="Неонова вивіска для салону краси"></div></div>')
 +sec(h2("Де працюють неонові вивіски","Один напис може змінити враження від приміщення: ось де неон найчастіше замовляють.")+f'<div class="g3">{nuse}</div>')
 +ncta
 +sec(h2("Переваги LED-неону")+f'<div class="g2">{nben}</div>')
 +gallery(NEONP,"Наші неонові вивіски")
 +sec('<div class="c rv"><a class="btn" href="https://instagram.com/neonio.ua" target="_blank" rel="noopener">Більше робіт в Instagram @neonio.ua</a></div>')
 +sec(h2("З чого складається вивіска","Усе, що потрібно для готової до встановлення вивіски, ми підбираємо й комплектуємо самі.")+f'<div class="g3">{nmat}</div>')
 +steps()
 +sec(h2("Часті запитання")+f'<div class="faqs">{nfaq}</div>')
 +ncta
 +form("Замовити неонову вивіску"))
sl1=[("africa.JPG","Контражурна вивіска"),("marhipan.JPG","Контражурна вивіска"),("cbdbox.JPG","Контражурна вивіска"),("shayrma.jpg","Контражурна вивіска"),("smoke-shop.jpg","Контражурна вивіска")]
page("acrylic_sings","Контражурні вивіски — Neonio","Акрилові вивіски з контурним підсвічуванням для преміальних інтер’єрів і фасадів.",
 phero("Акрилові вивіски з контурним підсвічуванням","Стильні плоскі конструкції з LED-світлом по краю, що підкреслює форму логотипу або букв і миттєво привертає увагу. Надійні, енергоефективні та довговічні, ідеальні для преміальних інтер’єрів і фасадів.","<div class='cta'><a class='btn pk' href='#order'>Отримати прорахунок</a><a class='btn' href='#cases'>Дивитися кейси</a></div>")
 +sec(f'<div class="split"><div>{ul(["Преміальний вигляд: чіткий сяючий контур без «ореолів»","Тонкий профіль та акуратний монтаж (без громіздких коробів)","Будь-яка форма: логотипи, шрифти, складні контури","LED-ефективність: низьке споживання, довгий ресурс"])}<p class="mut">Матеріали: литий акрил 3–5 мм, світлодіодні модулі/стрічки, ПВХ/алюміній для підкладки (за потреби). Монтаж: дистанційні втулки або прихований.</p></div><div id="cases">{slider(sl1,"s1")}</div></div>')+form())
sl2=[("ecocw.jpg","Об’ємні літери"),("ecor.jpg","Об’ємні літери"),("ecop.jpg","Об’ємні літери"),("ecob.jpg","Об’ємні літери"),("ecogg.jpg","Об’ємні літери")]
LET=[("neoniolet.jpg","Об’ємні літери"),("tashent.jpg","Об’ємні літери"),("tanhent.jpg","Об’ємні літери"),("pizzagogo.jpg","Об’ємні літери"),("shayrma.jpg","Об’ємні літери"),("smoke-shop.jpg","Об’ємні літери")]
LBTN="<div class='cta'><a class='btn pk' href='#order'>Замовити прорахунок</a><a class='btn' href='#works'>Наші роботи</a><a class='btn' href='https://t.me/neonio_ua' target='_blank' rel='noopener'>Написати в Telegram</a></div>"
LTYPE=[("Світлові з лицьовою підсвіткою","Літера світиться передньою стороною: акрилова лицьова частина з LED-підсвіткою всередині. Читається вночі здалеку, добре працює для фасадів."),("Контражурні літери","Світло йде від задньої частини, на стіні з’являється м’яке сяйво-ореол навколо літер. Преміальний вигляд для логотипів і назв брендів."),("Комбіновані літери","Поєднання лицьового та контражурного підсвічування: літера світиться і створює ореол на стіні. Максимальний ефект для головної вивіски."),("Несвітлові об’ємні літери","Акрил, ПВХ чи метал, пофарбовані в будь-який колір. Підходять для інтер’єрів, ресепшнів і стін, де підсвітка не потрібна."),("Літери з лампочками","Ефектні літери в стилі ярмаркових вивісок, з видимими лампочками. Часто замовляють для фотозон, декору заходів і закладів."),("Літери на підкладці","Літери, закріплені на спільній підкладці з акрилу чи композиту. Зручно монтувати й переносити, і вивіска виглядає як єдиний елемент.")]
LUSE=[("Фасади та входи","Назва закладу чи компанії над входом, яку видно з вулиці вдень і вночі."),("Ресепшн і стіни офісів","Логотип компанії у приймальні: статусно й одразу запам’ятовується."),("Торгові центри та магазини","Вивіски для острівців, шоурумів і магазинів у ТРЦ."),("Ресторани й кав’ярні","Назва над стійкою чи на фасаді, що працює і як вивіска, і як декор."),("Події та фотозони","Слова та імена в об’ємі для вечірок, весіль, презентацій і виставок."),("Школи, клініки, студії","Чіткі та читабельні літери для навігації та представлення бренду.")]
LMAT=[("Литий акрил","Рівний, насичений колір і добре розсіює світло. Популярний матеріал для літер із підсвіткою (товщина зазвичай 3–5 мм)."),("ПВХ","Легкий і доступний матеріал для літер без підсвітки та великих інтер’єрних елементів."),("Метал","Нержавійка, алюміній чи композит для довговічних зовнішніх літер і сучасних фасадів."),("LED-підсвітка","Світлодіодні модулі чи стрічки, що рівномірно освітлюють літеру. Підбираємо яскравість і колір світіння."),("Покриття і колір","Фарбування в потрібний колір, глянцева чи матова поверхня, комбінація кількох матеріалів."),("Монтаж","На дистанційних втулках, прихований монтаж або кріплення на підкладку. Підкажемо, що підійде вашій стіні чи фасаду.")]
LFAQ=[("Чим об’ємні літери відрізняються від неонової вивіски?","Об’ємні літери мають товщину та тримають форму самі. Вони виглядають масивно й солідно, а неонова вивіска складається з тонких світних ліній. Для кращого ефекту їх часто поєднують."),("Які літери замовити для фасаду?","Для вулиці частіше обирають світлові літери з акрилу чи металу з вологозахищеним живленням. Підкажемо варіант після огляду фото фасаду та макета."),("Скільки коштує виготовлення?","Вартість залежить від розміру літер, матеріалу, товщини, типу підсвічування та складності монтажу. Надішліть назву чи логотип і висоту літер, і ми порахуємо безкоштовно."),("Чи потрібен макет?","Ні. Достатньо назви чи логотипа, а розмір і тип літер підкажемо. Якщо макет є, надішліть його в будь-якому форматі."),("Чи ви допомагаєте з монтажем і доставкою?","Ми пакуємо та відправляємо літери по Україні та по світу. Під кожен тип стіни підготуємо монтажну схему та кріплення."),("Яка гарантія?","На вивіски діє гарантія 36 місяців.")]
LETP=[("ohbaby.jpg","Об’ємні літери з лампочками"),("ecocw.jpg","Об’ємні літери з підсвіткою"),("ecor.jpg","Світлові об’ємні літери"),("ecop.jpg","Об’ємні літери фіолетового кольору"),("ecob.jpg","Об’ємні літери синього кольору"),("ecogg.jpg","Об’ємні літери зеленого кольору"),("neoniolet.jpg","Об’ємні літери Neonio"),("moskalenko.JPG","Об’ємні літери з підсвіткою"),("marhipan.JPG","Контражурні об’ємні літери")]
ltype="".join(f'<div class="card bn rv"><span class="num">{n}</span><h3>{t}</h3><p>{d}</p></div>' for n,(t,d) in enumerate(LTYPE,1))
luse="".join(f'<div class="card bn rv"><h3>{t}</h3><p>{d}</p></div>' for t,d in LUSE)
lmat="".join(f'<div class="card bn rv"><span class="num">{n}</span><h3>{t}</h3><p>{d}</p></div>' for n,(t,d) in enumerate(LMAT,1))
lfaq="".join(f'<details class="faq rv"><summary>{q}</summary><p>{a}</p></details>' for q,a in LFAQ)
lcta=sec('<div class="card ncta rv"><div><h2 class="h2">Розрахуємо ваші літери безкоштовно</h2><p class="mut">Напишіть нам назву чи логотип, бажану висоту літер і місце встановлення, а ми запропонуємо тип літер і порахуємо вартість.</p></div><div class="cta" style="margin:0"><a class="btn pk" href="#order">Замовити прорахунок</a><a class="btn" href="https://t.me/neonio_ua" target="_blank" rel="noopener">Написати в Telegram</a></div></div>')
page("acrylic_letters","Об’ємні літери на замовлення у Львові — Neonio","Світлові та несвітлові об’ємні літери з акрилу, ПВХ і металу: фасадні, інтер’єрні, контражурні. Безкоштовний прорахунок, гарантія 36 місяців, доставка по Україні та світу.",
 phero("Об’ємні літери на замовлення","Об’ємні (3D) літери — ефективний спосіб виділити бренд на фасаді чи в інтер’єрі. Виготовляємо світлові та несвітлові літери з акрилу, ПВХ і металу, індивідуально під ваш стиль, у Львові, з доставкою по всьому світу.",LBTN)
 +sec(f'<div class="split"><div><h2 class="h2">Об’ємні літери: що це</h2><p>Об’ємні літери — це окремі літери та знаки, виготовлені з матеріалу товщиною від кількох міліметрів до кількох сантиметрів. Вони тримають форму, відкидають тінь і виглядають солідніше за плоскі вивіски. З підсвічуванням такі літери помітні вночі, а без нього гарно виглядають в інтер’єрі.</p><p>Ми беремо на себе повний цикл: дизайн і візуалізація, підбір матеріалів, виробництво, перевірка підсвічування, пакування та відправка.</p><h3 class="h3">Переваги</h3>{ul(["Преміальний 3D-вигляд","Яскраве LED-підсвічування","Стійкість до погодних умов","Енергоефективність і довговічність","Гарантія 36 місяців"])}</div>{slider(sl2,"s2")}</div>')
 +sec(h2("Типи об’ємних літер","Підкажемо, який тип найкраще підходить вашому бренду та місцю встановлення.")+f'<div class="g3">{ltype}</div>')
 +lcta
 +sec(h2("Де використовують об’ємні літери")+f'<div class="g3">{luse}</div>')
 +'<div id="works">'+gallery(LETP,"Наші проєкти")+'</div>'
 +sec('<div class="c rv"><a class="btn" href="https://instagram.com/neonio.ua" target="_blank" rel="noopener">Більше робіт в Instagram @neonio.ua</a></div>')
 +sec(h2("Матеріали та виготовлення","Підбираємо матеріали під місце встановлення, бюджет і потрібний ефект.")+f'<div class="g3">{lmat}</div>')
 +steps()
 +sec(h2("Часті запитання")+f'<div class="faqs">{lfaq}</div>')
 +lcta
 +form("Замовити об’ємні літери"))
LB=[("didyhanbox.jpg","Лайтбокс"),("chillbox.jpg","Лайтбокс"),("cbdbox.JPG","Лайтбокс"),("pizzagogo.jpg","Лайтбокс"),("ashera.jpg","Лайтбокс"),("smoke-shop.jpg","Лайтбокс")]
page("lightbox","Лайтбокси — Neonio","Світлові короби з LED-підсвіткою для яскравої зовнішньої реклами.",phero("Лайтбокси","Лайтбокси — це стильні об’ємні короби з LED-підсвіткою, які ідеально підходять для привернення уваги та створення яскравої зовнішньої реклами. Вони надійні, енергоефективні та довговічні, дозволяють реалізувати найсміливіші дизайнерські ідеї.","<div class='cta'><a class='btn pk' href='#order'>Замовити прорахунок</a></div>")+gallery(LB)+form())
page("cnc","Фрезерна та лазерна порізка — Neonio","Фрезерна порізка на ЧПУ та лазерна порізка акрилу, фанери, пластику.",
 phero("Виробничі послуги","У порізці ми використовуємо фрезерний станок з ЧПУ 1050×1600 мм та лазерний станок з полем 1600×1000 мм.","<div class='cta'><a class='btn pk' href='#order'>Розрахувати вартість</a></div>")
 +sec(f'''<div class="g2"><div class="card rv"><h3 class="h3">Лазерна порізка</h3>{ul(["Лазерна порізка акрилу","Гравіювання акрилу","Лазерна порізка фанери","Гравіювання фанери","Лазерна порізка полістиролу та ПЕТ"])}</div>
<div class="card rv"><h3 class="h3">Фрезерна порізка</h3><p class="mut">Фрезерування на ЧПУ-верстатах можливе з таких матеріалів:</p>{ul(["ПВХ","Акрил","Композит","ДСП, ДВП, фанера","Дерево","HPL","Полістирол, полікарбонат"])}</div></div>
<div class="card rv wide"><p>Наш фрезерувальний верстат дозволяє працювати в горизонтальному та вертикальному напрямку: робити плоскі й 3D-вироби, тому ми не обмежені в розмірах продукції. Роботи можуть виконуватися з матеріалів замовника або наших, за вашої потреби.</p><p>Перед початком робіт ми перевіряємо файли, і в разі потреби наші фахівці допоможуть виправити помилки. Готову продукцію доставляємо по всій Україні.</p></div>''')+form("Розрахуйте вартість"))
DP=[("didyhanbox.jpg","3D-друк"),("chillbox.jpg","3D-друк"),("cbdbox.JPG","3D-друк"),("pizzagogo.jpg","3D-друк"),("moskalenko.JPG","3D-друк"),("smoke-shop.jpg","3D-друк")]
page("d_print","3D-друк — Neonio","3D-друк: прототипи, макети, об’ємні логотипи з пластику.",phero("3D-друк","Об’ємні (3D) літери — ефективний спосіб виділити бренд. Виготовляємо світлові та несвітлові рішення з акрилу, ПВХ, металу — індивідуально під ваш стиль.","<div class='cta'><a class='btn pk' href='#order'>Замовити прорахунок</a></div>")
 +sec(f'<div class="g2"><div class="card rv"><h3 class="h3">Переваги</h3>{ul(["Преміальний 3D-вигляд","Яскраве LED-підсвічування","Стійкість до погодних умов","Енергоефективність і довговічність"])}</div><div class="card rv"><h3 class="h3">Що ми робимо</h3>{ul(["Дизайн і візуалізація","Підбір матеріалів","Виробництво"])}</div></div>')+gallery(DP)+form())
ab=[("Неонові вивіски","Живі, яскраві, з унікальним сяйвом, що створює неповторну атмосферу і допомагає виділитися серед конкурентів."),("Об’ємні літери та лайтбокси","Сучасний дизайн, глибина і світло для максимальної помітності вашого бренду."),("Порізка на ЧПУ фрезері та лазері","Точність і швидкість для реалізації найскладніших ідей з різних матеріалів."),("3D-друк","Технології майбутнього для виготовлення складних деталей і унікальних елементів дизайну."),("Індивідуальний підхід","Кожен проєкт унікальний. Ми створюємо рішення, що відповідають вашим потребам і стилю."),("Якість і надійність","Сучасні матеріали і передові технології гарантують довговічність і бездоганний вигляд.")]
abc="".join(f'<div class="card bn rv"><h3>{t}</h3><p>{d}</p></div>' for t,d in ab)
page("about","Про нас — Neonio","Neonio створює неонові та контражурні вивіски, об’ємні літери та лайтбокси.",phero("Про компанію","Світло — це мова, яку ми говоримо. Ми створюємо неонові та контражурні вивіски, об’ємні літери та лайтбокси, які надихають, привертають увагу і роблять ваш бренд незабутнім.")+sec(f'<div class="g3">{abc}</div><p class="lead c rv" style="margin-top:36px">Дозвольте нам зробити ваш бізнес яскравішим — з якісними, стильними та ефективними рекламними рішеннями.</p>')+steps()+gallery([("ohbaby.jpg","Неонова вивіска"),("shoty.JPG","Неонова вивіска"),("chillbox.jpg","Лайтбокс")])+form())
cts=f'''<div class="cl"><a class="card cr rv" href="tel:{PHONE}">{ic("phone")}<span><b>Телефон</b>0 96 407 57 35</span></a><a class="card cr rv" href="https://instagram.com/neonio.ua" target="_blank" rel="noopener">{ic("ig")}<span><b>Instagram</b>@neonio.ua</span></a><a class="card cr rv" href="https://t.me/neonio_ua" target="_blank" rel="noopener">{ic("tg")}<span><b>Telegram</b>@neonio_ua</span></a><a class="card cr rv" href="viber://chat?number={PHONE}">{ic("vb")}<span><b>Viber</b>Написати в чат</span></a><div class="card cr rv">{ic("pin")}<span><b>Адреса</b>м. Львів</span></div></div>'''
page("contact","Контакти — Neonio","Телефон, Telegram, Instagram, Viber. Neonio, м. Львів.",phero("Контакти","Напишіть або зателефонуйте, і ми допоможемо з ідеєю, макетом і розрахунком.")+sec(f'<div class="split">{cts}<div class="map rv"><iframe title="Карта" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=49.857006,24.039635&z=15&output=embed"></iframe></div></div>')+form())
FACT=[("Розмір і складність","Ціна зростає разом із периметром вивіски та кількістю контурів, поворотів і деталей."),("Колір і тип неону","Один колір або кілька, RGB-підсвітка, товщина неону та яскравість."),("Підкладка","Прозорий або кольоровий акрил, форма підкладки, різання за контуром."),("Керування","Диммер із пультом або WiFi, режими й ефекти світіння."),("Розміщення","Для вулиці потрібні герметичні рішення та надійніший блок живлення."),("Доставка","Пакування та відправка по Україні й світі розраховуємо окремо.")]
fc="".join(f'<div class="card bn rv"><h3>{t}</h3><p>{d}</p></div>' for t,d in FACT)
page("calculator","Калькулятор неонової вивіски — Neonio","Онлайн-калькулятор: вкажіть розмір неонової вивіски й отримайте орієнтовну вартість. Точний розрахунок і макет безкоштовно.",
 phero("Калькулятор неонової вивіски","Вкажіть розмір або завантажте макет, і ми розрахуємо вартість вивіски. Точну ціну та візуалізацію підготуємо безкоштовно після заявки.")+ncalc()+sec(h2("Від чого залежить ціна","Калькулятор дає орієнтир за розміром. Остаточна вартість залежить від таких факторів.")+f'<div class="g3">{fc}</div>')+sec('<div class="c rv"><a class="btn pk" href="/vizualizator">Спробувати візуалізатор вивіски</a></div>')+steps()+form("Отримати точний розрахунок")+'<script src="/js/ncalc.js" defer></script>')
VZ='''<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Marck+Script&family=Pacifico&family=Lobster&family=Caveat&family=Bad+Script&family=Comfortaa:wght@700&family=Russo+One&family=Oswald:wght@700&family=Jura:wght@700&family=Rubik:wght@700&family=Montserrat+Alternates:wght@700&display=swap">
<section class="sec"><div class="wrap"><div class="vz" id="vzroot"><div class="vz-st"><canvas id="vz" aria-label="Попередній перегляд вивіски"></canvas>
<p class="mut" style="font-size:13px;margin:10px 0 0">Перетягніть вивіску, щоб розмістити на фоні (подвійний клік повертає в центр). Візуалізація орієнтовна: реальна яскравість і відтінок залежать від неону й освітлення.</p><div class="vz-acts"><button class="btn" type="button" id="vzpos">Центрувати</button></div></div>
<div class="vz-p"><div class="vbs vz-md" id="vzmd"></div>
<div data-only="text"><h3>Ваш текст (кожен рядок окремо)</h3><textarea id="vzt" rows="3" maxlength="120">Твій неон</textarea></div>
<div data-only="logo" hidden><h3>Логотип або ескіз</h3><button class="vz-wide vz-g" type="button" id="vzlogob">Завантажити зображення</button><p class="mut" style="font-size:12.5px;margin:8px 0 0">PNG або JPG. Фон прибирається автоматично, неон повторює форму зображення. Найкраще працюють прості контури й логотипи.</p><div class="vz-r" style="margin-top:8px"><span>Чутливість</span><input id="vzthr" type="range" min="10" max="120" value="60" aria-label="Чутливість до фону"></div><label class="vz-ck"><input id="vzinv" type="checkbox"> Інвертувати (обрати протилежну частину)</label></div>
<h3>Колір неону</h3><div class="sws" id="vzc"></div>
<div data-only="text"><h3>Шрифт</h3><div class="vbs" id="vzg"></div><div class="vbs" id="vzf" style="margin-top:8px"></div>
<button class="vz-wide vz-y" type="button" id="vzall">Усі шрифти з вашим текстом</button></div>
<h3>Ширина, см</h3><input id="vzh" type="number" min="10" max="300" value="60" inputmode="numeric">
<div data-only="text"><h3>Вигин дугою</h3><input id="vzarc" type="range" min="-100" max="100" value="0" aria-label="Вигин дугою"></div>
<button class="vz-wide vz-g" type="button" id="vzcols" data-only="text">Варіанти у 10 кольорах</button>
<h3>Анімація</h3><div class="vbs" id="vza"></div>
<h3>Вигляд неону</h3><div class="vbs" id="vzst"></div>
<h3>Підкладка акрилу</h3><div class="vbs" id="vzb"></div>
<div class="vz-r" style="margin-top:10px"><span>Відступ: <b id="vzoffv"></b></span><input id="vzoff" type="range" min="2" max="30" value="8" aria-label="Відступ підкладки"></div>
<div class="vbs" id="vzk" style="margin-top:10px"></div>
<h3>Фон</h3><div class="vbs" id="vzbg"></div><button class="qlink2" type="button" id="vzphoto">Змінити своє фото</button>
<div class="vbs" id="vzlt" style="margin-top:12px"></div>
<div class="vz-r" style="margin-top:12px"><span>Розмір на фоні</span><input id="vzsc" type="range" min="20" max="100" value="65" aria-label="Розмір на фоні"></div>
<div class="vz-r"><span>Темрява кімнати</span><input id="vzdk" type="range" min="0" max="100" value="40" aria-label="Темрява кімнати"></div>
<div class="vz-r"><span>Світло на стіні</span><input id="vzgl" type="range" min="0" max="100" value="50" aria-label="Світло на стіні"></div>
<label class="vz-ck"><input id="vzsz" type="checkbox" checked> Показувати розмір</label>
<label class="vz-ck"><input id="vznm" type="checkbox"> Без підпису Neonio (для свого клієнта)</label>
<div class="vz-acts"><button class="vz-wide vz-g" type="button" id="vzpng" style="margin:0">PNG</button><button class="vz-wide vz-g" type="button" id="vzvid" style="margin:0">Відео 6 с</button></div>
<div id="vzq" class="vz-q" hidden></div>
<div class="vz-res" aria-live="polite"><h4>Готова вивіска під ключ</h4><b id="vzp">—</b><small id="vzpp" class="mut" style="display:block"></small><small id="vzl" class="mut" style="display:block"></small><small class="mut" style="display:block">ціна на картинку і відео не потрапляє</small></div>
<button class="vz-wide vz-y" type="button" id="vzorder">Оформити замовлення →</button></div></div>
<div class="vzgrid" id="vzgrid" hidden><h2 class="h2" id="vzgt"></h2><div class="vzgi" id="vzgi"></div></div></div></section><script src="/js/vis.js" defer></script>'''
page("vizualizator","Візуалізатор неонової вивіски онлайн — Neonio","Введіть текст, оберіть шрифт, колір неону, підкладку та анімацію і побачте свою вивіску до замовлення. Орієнтовна вартість одразу.",
 phero("Візуалізатор вивіски","Введіть свій текст, оберіть шрифт і колір неону та побачте, як вивіска світитиметься. Розмір і вартість рахуються одразу.")+VZ+form("Замовити за цією візуалізацією"))
page("tovary","Товари — Neonio","Каталог товарів Neonio: готові вивіски, LED-стрічка, блоки живлення, диммери та комплектуючі. Категорії та підкатегорії, замовлення онлайн.",
 phero("Товари","Каталог готових вивісок і комплектуючих.").replace('<h1>Товари</h1><p class="lead">Каталог готових вивісок і комплектуючих.</p>','<h1 id="shTitle">Товари</h1><p class="lead" id="shIntro">Каталог готових вивісок і комплектуючих.</p>')
 +sec('<div id="shopRoot"><noscript>Для перегляду каталогу потрібен JavaScript.</noscript></div>')+'<script src="/js/shop.js" defer></script>'+form("Замовити або уточнити"))
PGS=["index","calculator","vizualizator","tovary","services","neon_signs","acrylic_sings","acrylic_letters","lightbox","cnc","d_print","about","contact"]
import datetime
td=datetime.date.today().isoformat()
open(f"{OUT}/sitemap.xml","w",encoding="utf8").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+"".join(f'<url><loc>https://neonio.com.ua/{"" if n=="index" else n}</loc><lastmod>{td}</lastmod><priority>{"1.0" if n=="index" else "0.8"}</priority></url>\n' for n in PGS)+'</urlset>\n')
open(f"{OUT}/robots.txt","w",encoding="utf8").write("User-agent: *\nAllow: /\nDisallow: /crm\nDisallow: /crm.html\n\nSitemap: https://neonio.com.ua/sitemap.xml\n")
print("ok")

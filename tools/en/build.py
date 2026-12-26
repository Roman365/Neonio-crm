#!/usr/bin/env python3
"""Збирає англійську версію сайту (public/en) з українських сторінок і словника dict.json.
Запуск після зміни українських сторінок: python3 tools/en/build.py
Нові тексти без перекладу скрипт перелічить і зупиниться."""
import re,json,html,os,sys
T=os.path.dirname(os.path.abspath(__file__));R=os.path.join(T,'..','..','public');D=json.load(open(os.path.join(T,'dict.json'),encoding='utf-8'))
EN=['index','neon_signs','acrylic_sings','acrylic_letters','lightbox','cnc','d_print','about','contact','services','works','vizualizator'];UA=['calculator','tovary','vidguk']
CY=re.compile('[а-яіїєґ]',re.I);miss=[]
B='https://neonio.com.ua'
def rd(f):return open(os.path.join(R,f),encoding='utf-8').read()
def wr(f,s):
    p=os.path.join(R,f);os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w',encoding='utf-8').write(s)
def tr(x,w):
    k=re.sub(r'\s+',' ',html.unescape(x)).strip()
    if not k or not CY.search(k):return x
    if k not in D:miss.append((w,k));return x
    return re.match(r'\s*',x)[0]+html.escape(D[k],quote=False)+re.search(r'\s*$',x)[0]
def js(o,w):
    if isinstance(o,dict):return{k:js(v,w) for k,v in o.items()}
    if isinstance(o,list):return[js(v,w) for v in o]
    if isinstance(o,str):
        if o=='Львів':return'Lviv'
        if o=='uk':return'en'
        if CY.search(o):
            k=re.sub(r'\s+',' ',o).strip()
            if k not in D:miss.append((w+' ld',k));return o
            return D[k]
    return o
url=lambda n:'/' if n=='index' else '/'+n
eurl=lambda n:'/en' if n=='index' else '/en/'+n
def head(s,n):  # hreflang і перемикач мови
    s=re.sub(r'<link rel="alternate" hreflang[^>]*>','',s);s=re.sub(r'<a class="lng"[^>]*>.*?</a>','',s)
    return s
def alt(n):return''.join(f'<link rel="alternate" hreflang="{l}" href="{B}{u}">' for l,u in(('uk',url(n)),('en',eurl(n)),('x-default',url(n))))
def sw(s,a):
    m='<button class="burger"';assert s.count(m)==1;return s.replace(m,a+m)
for n in EN+UA:
    s=head(rd(n+'.html'),n);src=s
    if n in EN:s=s.replace('<link rel="canonical"',alt(n)+'<link rel="canonical"',1)
    s=sw(s,f'<a class="lng" href="{eurl(n) if n in EN else "/en"}" hreflang="en" lang="en" aria-label="English version">EN</a>');wr(n+'.html',s)
    if n not in EN:continue
    e=src
    e=re.sub(r'<li><a href="/(calculator|tovary)">.*?</a></li>','',e);a=e.index('<nav');z=e.index('</nav>');e=e[:a]+re.sub(r'<a href="/(calculator|tovary)">.*?</a>','',e[a:z])+e[z:]
    e=re.sub(r'<a class="tl"[^>]*href="/calculator"[^>]*>.*?</a>','',e) if n=='index' else e
    out=[]
    for t in re.split(r'(<script.*?</script>|<style.*?</style>|<!--.*?-->|<[^>]+>)',e,flags=re.S):
        if t.startswith('<script'):
            if 'ld+json' in t:
                b=t[t.index('>')+1:t.rindex('<')];t='<script type="application/ld+json">'+json.dumps(js(json.loads(b),n),ensure_ascii=False)+'</script>'
        elif t.startswith(('<style','<!--')):pass
        elif t.startswith('<'):
            t=re.sub(r'\b(alt|placeholder|aria-label|title|content)="([^"]*)"',lambda m:f'{m[1]}="{tr(m[2],n).replace(chr(34),"&quot;")}"',t)
            def h(m):
                p,q=m[1],m[2]or''
                if p in('/calculator','/tovary'):return('href="#order"' if n=='index' else'href="/en#calc"') if p=='/calculator' else'href="/en/works"'
                k='index' if p=='/' else p[1:]
                return f'href="{eurl(k)}{q}"' if k in EN else m[0]
            if t.startswith('<a'):t=re.sub(r'href="(/[a-z_]*)(#[^"]*)?"',h,t)
        else:t=tr(t,n)
        out.append(t)
    e=''.join(out).replace('<html lang="uk"','<html lang="en"',1).replace('content="uk_UA"','content="en_US"').replace(f'<link rel="canonical" href="{B}{url(n)}">',alt(n)+f'<link rel="canonical" href="{B}{eurl(n)}">').replace(f'og:url" content="{B}{url(n)}"',f'og:url" content="{B}{eurl(n)}"')
    assert f'canonical" href="{B}{eurl(n)}"' in e,n
    e=sw(e,f'<a class="lng" href="{url(n)}" hreflang="uk" lang="uk" aria-label="Українська версія">UA</a>').replace('<script src="/js/vis.js"','<script src="/js/show.js" defer></script><script src="/js/vis-en.js"')
    if('id="cw"'in e or n=='vizualizator')and 'js/show.js' not in e:e=e.replace('<script src="/js/site.js" defer></script>','<script src="/js/site.js" defer></script><script src="/js/show.js" defer></script>')
    wr(('en/' + n)+'.html',e)
# візуалізатор
s=rd('js/vis.js');J=json.load(open(os.path.join(T,'vis.json'),encoding='utf-8'))
def one(o,x):
    global s
    assert s.count(o)==1,('vis.js',s.count(o),o);s=s.replace(o,x)
one('var cur="",curSize="";','var cur="",curSize="",FXR=0,mny=function(a,b){var f=function(x){return FXR?"€"+Math.round(x/FXR/5)*5:nf(x)};return f(a)+(b?" – "+f(b):"")+(FXR?"":" UAH")};if(window.NEO_FX)window.NEO_FX().then(function(v){FXR=v;redraw()});')
one('?nf(lo)+" – "+nf(hi)+" грн":nf(Math.round(mid/10)*10)+" грн"','?mny(lo,hi):mny(Math.round(mid/10)*10)')
one('pp.textContent=PD>0?"для партнерів: "+nf(Math.round(mid*(1-PD/100)/10)*10)+" грн":""','pp.textContent=""')
one('hide&&g.e.length>1});if(!G.length)','hide&&g.e.length>1});G=[];if(!G.length)')
one('+(Q&&qNames()?", "+qNames():"")','')
s=s.replace('uk-UA','en-US')
def lit(m):
    k=m[1]
    if not CY.search(k):return m[0]
    if k not in J:miss.append(('vis.js',k));return m[0]
    return'"'+J[k]+'"'
s='// Згенеровано з vis.js скриптом tools/en/build.py, руками не міняти.\n'+re.sub(r'(?m)^\s*//.*\n','',s)
s='\n'.join(re.sub(r'"((?:[^"\\]|\\.)*)"',lit,l) if CY.search(l) else l for l in s.split('\n'));wr('js/vis-en.js',s)
# карта сайту
m=re.sub(r'<url><loc>[^<]*/en[/<].*?</url>\n?','',rd('sitemap.xml'));m=m.replace('</urlset>',''.join(f'<url><loc>{B}{eurl(n)}</loc><lastmod>2026-12-26</lastmod><priority>0.7</priority></url>\n' for n in EN)+'</urlset>');wr('sitemap.xml',m)
if miss:
    print('Немає перекладу:');[print(' ',a,'|',b) for a,b in dict.fromkeys(miss)];sys.exit(1)
print('Готово:',len(EN),'сторінок')

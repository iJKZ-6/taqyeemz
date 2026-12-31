# every page at the sizes of the galaxy phones: nothing wider than the screen, nothing cut, nothing under the thumb bar
from playwright.sync_api import sync_playwright
import sys
sys.path.insert(0,'/home/claude/dhil6')
from v import css
U='http://localhost:8200/';UA='Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36'
SZ={'s24':(360,612),'ultra':(384,680),'a':(412,730),'fold':(344,720),'open':(690,720)}
Q="""()=>{const W=document.documentElement.clientWidth,o=[];if(document.documentElement.scrollWidth>W+1)o.push('PAGE '+document.documentElement.scrollWidth);document.querySelectorAll('#app *,#nav *,.nwb *,.dg *,#hb *').forEach(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(!r.width||!r.height||s.visibility==='hidden')return;let p=e.parentElement,sc=0;while(p&&p!==document.body){const q=getComputedStyle(p);if(/auto|scroll|hidden|clip/.test(q.overflowX)){sc=1;break}p=p.parentElement}if(!sc&&(r.left<-2||r.right>W+2)&&!e.closest('svg')&&s.position!=='fixed')o.push('OUT '+(e.className||e.tagName)+' '+Math.round(r.left)+'..'+Math.round(r.right));if(/^(BUTTON|B|SMALL|SPAN|H1|H2|H3|P|A)$/.test(e.tagName)&&e.scrollWidth>e.clientWidth+3&&e.clientWidth&&s.overflowX!=='visible'&&s.textOverflow!=='ellipsis'&&!/auto|scroll/.test(s.overflowX))o.push('CUT '+(e.className||e.tagName)+' '+e.textContent.slice(0,20))});return[...new Set(o)].slice(0,6)}"""
PG=['home','graya','garch','gten','hall','frnd','prof','tro','axin','ax','axl','rooms','mods','setup','cat','sets','log','disc','news','gone']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    for n in (sys.argv[1].split(',') if len(sys.argv)>1 else SZ):
        w,h=SZ[n];E=[];g=b.new_context(viewport={'width':w,'height':h},is_mobile=True,has_touch=True,user_agent=UA).new_page();g.on('pageerror',lambda e:E.append(str(e)[:200]));g.route('**/fonts.g*/**',lambda r:r.fulfill(body=css,content_type='text/css'));g.goto(U+'?as=u1');g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1300);g.evaluate("(()=>{const e=document.querySelector('#news .go');e&&e.click()})()");g.wait_for_timeout(400)
        for q in PG:
            if q=='graya':continue
            try:g.evaluate("k=>{S.pf=null;show(k)}",q);g.wait_for_timeout(450)
            except Exception as x:print(n,q,'skip',str(x)[:80].replace('\n',' '));continue
            r=g.evaluate(Q);g.screenshot(path=f'/tmp/g_{n}_{q}.png')
            if r:print(n,q,r)
        g.evaluate("show('home')");g.wait_for_timeout(300)
        for q,sel in(('graya','/raya/'),('dhil','/dhil/')):
            g.evaluate("k=>k==='graya'?A.nav('graya'):A.nav('gdhil')",q);g.wait_for_timeout(3500);f=[x for x in g.frames if sel in x.url]
            if not f:print(n,q,'no frame');continue
            g.screenshot(path=f'/tmp/g_{n}_{q}.png');r=f[0].evaluate(Q.replace('#app *','#app *,#hb *'));print(n,q,r) if r else 0;g.go_back();g.wait_for_timeout(700)
        print(n,'errors',E)

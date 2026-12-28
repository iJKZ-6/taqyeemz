from playwright.sync_api import sync_playwright
E=[]
Q="()=>{const c=s=>{const e=document.querySelector(s);return e?getComputedStyle(e).display+' '+getComputedStyle(e).backgroundColor:null};return[c('html'),c('body'),c('#nav'),c('.rye'),document.querySelectorAll('.rye').length,document.querySelector('meta[name=theme-color]').content,scrollY]}"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport={'width':390,'height':780},reduced_motion='reduce').new_page();g.on('pageerror',lambda e:E.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto('http://localhost:8200/?as=u2');g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1500);g.evaluate("A.nav('graya')");g.wait_for_timeout(300)
    for st in ['classic','fc3']:
        g.evaluate("scrollTo(0,40)");print(g.evaluate(Q));g.evaluate("RY.open()");g.wait_for_timeout(2500);print(g.evaluate(Q));g.screenshot(path='shots/tint.png');[f for f in g.frames if '/raya/' in f.url][0].click('.bk_');g.wait_for_timeout(400);print(g.evaluate(Q))
    print(E)

# two friends: both phones show the same two piles, and neither gets the other's cards
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def dev(u):
        g=b.new_context(viewport={'width':390,'height':780},reduced_motion='reduce').new_page();g.on('pageerror',lambda e:E.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as='+u);g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1500);return g
    def fr(g):
        for _ in range(200):
            for f in g.frames:
                if '/raya/' in f.url:
                    try:
                        if f.evaluate("typeof A==='object'&&!!document.querySelector('#app').children.length"):return f
                    except Exception:pass
            g.wait_for_timeout(100)
    a=dev('u1');c=dev('u2')
    for g in(a,c):g.evaluate("RY.open()")
    f=fr(a);h=fr(c);a.wait_for_timeout(800);f.evaluate("A.ch('u2')");h.evaluate("A.ch('u1')");a.wait_for_timeout(4500);f=fr(a);h=fr(c)
    for z in(f,h):z.wait_for_selector('[data-a=dgo]',timeout=15000);z.click('[data-a=dgo]')
    for z in(f,h):z.wait_for_selector('[data-a=rdy]',timeout=25000);z.click('[data-a=rdy]')
    for z in(f,h):z.wait_for_selector('.br.op .pil',timeout=30000)
    a.wait_for_timeout(4000);q="['me','op'].map(k=>document.querySelector('.br.'+k+' .pil').textContent)";print(f.evaluate(q),h.evaluate(q));print('hidden',h.evaluate("new Set(G.p[1].deck.map(x=>x.k)).size"),f.evaluate("document.querySelector('.br.op .wh_').innerText"))
    h.click('.br.op .pil');c.wait_for_timeout(300);print(h.inner_text('#to'));c.screenshot(path='dev/shots/d1.png');print(E)

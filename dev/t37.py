# a match closed in the middle is kept as unfinished, a finished or left one only once
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    x=b.new_context(viewport={'width':390,'height':780},reduced_motion='reduce')
    def page():
        g=x.new_page();g.on('pageerror',lambda e:E.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as=u1');g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1500);return g
    def fr(g):
        for _ in range(200):
            for f in g.frames:
                if '/raya/' in f.url:
                    try:
                        if f.evaluate("typeof A==='object'&&!!document.querySelector('#app').children.length"):return f
                    except Exception:pass
            g.wait_for_timeout(100)
        raise Exception('no frame')
    def begin(g):
        if not any('/raya/' in f.url for f in g.frames):g.evaluate("RY.open()")
        f=fr(g);g.wait_for_timeout(500);f.evaluate("O.f='a';O.bf='b';begin();0");f.wait_for_selector('[data-a=rdy]',timeout=20000);f.click('[data-a=rdy]');f.wait_for_function("G&&!busy&&scr==='play'&&G.turn===0&&G.ph!=='mul'",timeout=40000);f.evaluate("step({k:'pass'})");g.wait_for_timeout(6000);return f
    ray=lambda g:g.evaluate("N.get('ray/u1').then(v=>Object.entries(v||{}).map(([k,j])=>{const c=JSON.parse(j);return[k.slice(-3),c.w,c.cut||0,c.bn,c.bv,c.m.length,c.ms>0]}))")
    ra=lambda g:g.evaluate("N.get('an/u1/ra').then(j=>{const o=JSON.parse(j||'{}');return[o.n||0,o.l||0,o.d||0,o.q||0]})")
    left=lambda g:g.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('raya-now')).length")
    g=page();print('start',ray(g),ra(g))
    f=begin(g);print('playing, draft',left(g));
    h=page();h.wait_for_timeout(4500);print('second tab leaves it alone',left(h),len(ray(h)));h.close()
    g.reload();g.wait_for_timeout(7500);print('reload',ray(g),ra(g),left(g))
    f=begin(g);g.evaluate("(()=>{const e=document.getElementById('ryf');history.back()})()");g.wait_for_timeout(1500);print('back',left(g),'frame',any('/raya/' in q.url for q in g.frames))
    if any('/raya/' in q.url for q in g.frames):g.evaluate("RAYA.close()");g.wait_for_timeout(500)
    g.evaluate("RY.open()");g.wait_for_timeout(2500);print('reopened',ray(g),ra(g),left(g))
    f=begin(g);f.evaluate("A.quit()");g.wait_for_timeout(1500);print('left by the button',ray(g),ra(g),left(g))
    f=begin(g);f.evaluate("run++;G.win=0;fin(run)");g.wait_for_timeout(2500);print('finished',ray(g)[-1:],len(ray(g)),ra(g),left(g))
    g.reload();g.wait_for_timeout(6500);print('after all',len(ray(g)),left(g));print('errors',E)

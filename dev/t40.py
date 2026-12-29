# the analysis pages, with made-up but complete matches
from playwright.sync_api import sync_playwright
import json
U='http://localhost:8200/';E=[];RC=json.load(open('/home/claude/raya/recs.json'));T=lambda g:g.inner_text('#app')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def go(u,w=390,h=780):
        g=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce').new_page();g.on('pageerror',lambda e:E.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as='+u);g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1500);return g
    def fr(g):
        for _ in range(200):
            for f in g.frames:
                if '/raya/' in f.url:
                    try:
                        if f.evaluate("typeof A==='object'&&!!document.querySelector('#app').children.length"):return f
                    except Exception:pass
            g.wait_for_timeout(100)
    n=[0]
    def sh(g,full=0):
        n[0]+=1;g.wait_for_timeout(350);g.screenshot(path=f'dev/shots/n{n[0]}.png')
    for u in('u1','u2','u3'):
        q=go(u);
        for k,j in RC[u].items():q.evaluate("([k,j])=>N.set('ray/'+N.uid+'/'+k,j)",[k,j])
        q.context.close()
    g=go('u1');g.evaluate("RY.open()");f=fr(g);g.wait_for_timeout(700);sh(g);w=lambda:f.evaluate("document.documentElement.scrollWidth-innerWidth")
    f.click('[data-a=ana]');f.wait_for_selector('.ans');print(T(f));print('wide',w());sh(g);f.evaluate("scrollTo(0,700)");sh(g)
    f.evaluate("scrollTo(0,0)");f.click('.anf button >> nth=1');g.wait_for_timeout(200);print('--- filtered',T(f)[:200])
    f.click('[data-a=ant][data-v=log]');f.click('.anf button >> nth=0');print(f.inner_text('.anl')[:600]);sh(g)
    duel=f.locator('.anl button',has_text='عبدالله').first;duel.click();print('--- duel',T(f));sh(g);f.click('[data-a=anb]');g.wait_for_timeout(200)
    f.locator('.anl button',has_text='البارون').nth(1).click();print('--- bot',T(f));sh(g);f.evaluate("scrollTo(0,600)");sh(g);f.click('[data-a=anv]');g.wait_for_timeout(200);f.evaluate("scrollTo(0,1000)");sh(g);print('moves',f.locator('.anm li').count(),w())
    print('back',f.evaluate("BOOK.up()"),f.evaluate("scr"),f.locator('.anl').count())
    f.click('[data-a=ant][data-v=vs]');print('--- vs',T(f));sh(g);f.evaluate("scrollTo(0,500)");sh(g);f.click('[data-a=aw2]:has-text("عبدالله")');print('--- friend',T(f)[:700]);print(w());f.evaluate("scrollTo(0,0)");sh(g)
    print('others listed',f.evaluate("[...document.querySelectorAll('[data-a=aw2]')].map(e=>e.textContent)"),'secret in page',f.evaluate("/h0|dk/.test(document.querySelector('#app').innerHTML)"))
    # right after a match
    f.evaluate("menu();O.f='a';O.bf='b';begin();0");f.wait_for_selector('[data-a=rdy]',timeout=20000);f.click('[data-a=rdy]');f.wait_for_function("G&&!busy&&G.turn===0&&G.ph==='play'",timeout=40000)
    f.evaluate("step({k:'card',i:G.p[0].hand.find(x=>GW.C[x.k].s&&!GW.C[x.k].a).i})");g.wait_for_timeout(5000);f.evaluate("run++;G.win=0;G.res=[[9,5,0],[8,3,0]];fin(run)");g.wait_for_timeout(1200);sh(g);f.click('[data-a=anl]');print('--- after',T(f)[:300]);f.click('[data-a=anb]');f.wait_for_selector('.anl');print('first line',f.inner_text('.anl button >> nth=0'))
    q=go('u4',320,600);q.evaluate("RY.open()");f=fr(q);f.click('[data-a=ana]');f.wait_for_selector('.anz');sh(q);f.click('[data-a=ant][data-v=vs]');q.wait_for_timeout(300);sh(q);print('empty ok',f.evaluate("document.documentElement.scrollWidth-innerWidth"));print(E)
from PIL import Image
I=[Image.open(f'dev/shots/n{i}.png').convert('RGB') for i in range(1,n[0]+1)]
for s in range(0,len(I),5):
    L=I[s:s+5];W=Image.new('RGB',(sum(i.width for i in L)+40,780));x=0
    for i in L:W.paste(i,(x,0));x+=i.width+8
    W.save(f'dev/shots/N{s//5}.png')

# ظلّك on the trophies page, on the profile, and the badge beside the name
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    def dev(c,u):
        g=c.new_page();g.on('pageerror',lambda e:E.append(u+' '+str(e)[:300]));g.goto(U+'?as='+u);g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1300);g.evaluate("(()=>{const e=document.querySelector('#news .go');e&&e.click()})()");g.wait_for_timeout(500);return g
    c=b.new_context(viewport={'width':390,'height':780});g=dev(c,'u1')
    print('before',g.evaluate("[gmL(N.me.n).map(x=>x.k),ALLT.filter(t=>t.gm==='d').length,Object.keys(ext_(N.me.n)).filter(k=>/^h/.test(k))]"))
    g.click('.gdh');g.wait_for_selector('#dhf');g.wait_for_timeout(2500)
    road={"w":{"e":1,"a":1,"n":1,"c":1,"h":1,"z":1,"j":1},"k":{"g":12,"r":3,"o":1,"e":1},"m":7,"f":["u2"],"u":{}}
    g.evaluate("r=>{DHIL.keep({...DHIL.saved(),road:r});DHIL.done({sc:[3,1],k:'j',m:2,me:'t',l:2,r:1,g:2,x:1})}",road);g.wait_for_timeout(2200)
    g.evaluate("r=>DHIL.keep({...DHIL.saved(),road:{...r,k:{g:2}}})",road);g.wait_for_timeout(2000);g.go_back();g.wait_for_timeout(800)
    print('ext',g.evaluate("N.get('ext/'+N.uid)"))
    w=lambda n:g.screenshot(path='/tmp/tr_%s.png'%n,full_page=True)
    g.evaluate("(document.querySelectorAll('.tpop,.unl').forEach(e=>e.remove()),A.nav('tro'))");g.wait_for_timeout(800);w('home')
    g.evaluate("A.trg_('d')");g.wait_for_timeout(1500);w('game');print('wide?',g.evaluate("document.documentElement.scrollWidth"))
    print('denied',g.evaluate("N.set('pro/'+N.uid+'/b2','d1').then(()=>0,()=>1)"),g.evaluate("N.set('pro/'+N.uid+'/b2','d9').then(()=>0,()=>1)"),g.evaluate("N.set('pro/'+N.uid+'/b2',null)&&1"))
    g.evaluate("A.wbd('d0')");g.wait_for_timeout(800);print('worn',g.evaluate("N.get('pro/'+N.uid+'/b1')"),g.evaluate("tits(N.me.n).map(t=>t[1])"))
    g.evaluate("A.nav('prof')");g.wait_for_timeout(900);w('prof')
    g.evaluate("A.pgm('d,'+N.me.n)");g.wait_for_timeout(900);w('pgm');g.click('.end .go');g.wait_for_timeout(800);print('play from profile',g.evaluate("S.scr"),g.locator('#dhf').count());g.go_back();g.wait_for_timeout(500)
    h=dev(b.new_context(viewport={'width':1366,'height':768}),'u2');me=g.evaluate("N.me.n");h.evaluate("n=>A.pf(n)",me);h.wait_for_timeout(1200);h.screenshot(path='/tmp/tr_other.png');print('friend sees',h.evaluate("n=>[wornB(n).map(t=>t.n),gmL(n).map(x=>x.k+x.t)]",me))
    for k in 'ztadr':
        h.evaluate("k=>{S.pf=null;A.trg_(k)}",k);h.wait_for_timeout(200)
    h.evaluate("A.trg_('d')");h.wait_for_timeout(1000);h.screenshot(path='/tmp/tr_pc.png')
    print('errors',E)

import json,urllib.request
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';ERR=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for u,w,h,t in [('u1',1366,800,'pc'),('u2',390,844,'m')]:
        c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');g=c.new_page();g.on('pageerror',lambda e:ERR.append((u,str(e))));g.goto(U+'?as='+u);
        g.wait_for_function("document.querySelector('.hm')||document.querySelector('.codeb')||document.querySelector('.gg')||document.querySelector('.rj')");g.wait_for_timeout(400)
        if g.is_visible('[data-a=rleave]'): g.click('[data-a=rleave]');g.click('[data-a=rleave]');g.wait_for_timeout(300)
        g.click('#nav [data-v=home]')
        def sh(n,full=False): g.wait_for_timeout(150);g.screenshot(path=f'shots/{n}_{t}.png',full_page=full);o=g.evaluate('document.documentElement.scrollWidth-innerWidth');o and print('OVERFLOW',n,t,o)
        sh('home',True)
        g.click('#nav [data-v=hall]');sh('hall0')
        # climb: always right, no shield
        wins=2 if t=='pc' else 1
        for r in range(wins):
            g.click('#nav [data-v=hall]') if g.is_visible('#nav') else None
            g.click('[data-a=mode]');sh('axin') if r==0 else None
            g.click('[data-a=axgo]')
            for i in range(30):
                g.wait_for_selector('[data-a=axp]:not(:disabled)',timeout=9000)
                if i==12 and r==0: sh('ax')
                j=g.evaluate("(()=>{const x=S.X.cur.map(i=>DATA[i].s);return x[0]>x[1]?0:1})()")
                if t=='pc': g.keyboard.press('ArrowRight' if j==0 else 'ArrowLeft')
                else: g.click(f'[data-a=axp] >> nth={j}')
                g.wait_for_function("S.scr==='axs'||S.X&&S.X.pick==null",timeout=9000)
                if g.evaluate("S.scr")=='axs' and i<29: g.click('[data-a=axcont]')
            if r==0: sh('axwin')
            g.evaluate("A.nav('hall')");g.wait_for_timeout(300)
        sh('hall',True)
        g.click('#nav [data-v=prof]');sh('prof',True)
        g.click('#nav [data-v=home]');g.click('[data-v=setup]');sh('setup',True)
        g.fill('#n0','محمد');g.click('[data-a=addf] >> nth=0');g.click('[data-v="3"][data-a=rounds]');g.click('[data-a=start]')
        for r in range(3):
            g.click('.cats button >> nth=2');g.click('[data-a=pass]');
            for k in range(g.evaluate('S.G.names.length')):
                if r==0 and k==0: sh('pass')
                g.click('[data-a=open]');
                if g.is_visible('[data-a=nomod]'): g.click('[data-a=nomod]')
                for j in range(3): g.fill('#g%d'%j,str(75+k*5))
                g.click('#next')
            g.click('[data-a=reveal]')
            for j in range(3): g.wait_for_selector('#nk:not(:disabled)');g.click('#nk')
            g.wait_for_timeout(300)
            if g.is_visible('#evn'): g.wait_for_selector('#evn:not(:disabled)');g.click('#evn')
            if r==0: sh('board')
            g.click('[data-a=round]')
        g.click('[data-a=card]');g.wait_for_selector('#sv:not([hidden])');sh('card');g.click('[data-a=backfin]');g.click('[data-a=log]');sh('log',True)
        g.click('[data-a=lzero]');g.click('[data-a=lzero]');g.wait_for_timeout(300);sh('logz')
        g.click('#nav [data-v=home]');g.click('[data-v=disc]');sh('disc',True);g.evaluate("A.tkopen(DATA.findIndex(g=>g.a==='Black Myth: Wukong'))")
        while 'دولار' not in g.inner_text('.qz .big'): g.click('[data-a=tkq]')
        sh('tg',True);g.evaluate("A.tkback()");g.click('#nav [data-v=prof]');print(t,'ok')
        c.close()
    print(ERR,json.loads(urllib.request.urlopen(U+'__log').read())[3:]);print(urllib.request.urlopen(U+'__val?ashz').read().decode()[:600]);print(urllib.request.urlopen(U+'__val?rooms').read().decode()[:200])

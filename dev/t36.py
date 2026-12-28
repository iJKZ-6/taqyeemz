# the new way in: menus, challenges between friends, holding to withdraw
from playwright.sync_api import sync_playwright
import time
U='http://localhost:8200/';E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    def dev(u,w=390,h=780):
        g=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce').new_page();g.on('pageerror',lambda e:E.append(u+' '+str(e)));g.on('console',lambda m:m.type=='error' and 'Failed to load' not in m.text and E.append(u+' '+m.text));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as='+u);g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1500);g.evaluate("(()=>{const e=document.querySelector('#news .go');e&&e.click()})()");return g
    def fr(g,t=15):
        for _ in range(t*10):
            L=[f for f in g.frames if '/raya/' in f.url]
            if L:
                try:
                    if L[0].evaluate("typeof A==='object'&&!!document.querySelector('#app').children.length"):return L[0]
                except Exception:pass
            g.wait_for_timeout(100)
        raise Exception('no frame')
    sh=lambda g,n:g.screenshot(path=f'shots/c_{n}.png')
    a=dev('u1');c=dev('u2');d=dev('u3')
    try:
        for g in(a,c):g.click('[data-v=graya]')
        f=fr(a);h=fr(c);a.wait_for_timeout(800)
        # both at the same moment
        f.evaluate("A.ch('u2')");h.evaluate("A.ch('u1')");a.wait_for_timeout(4500);f=fr(a);h=fr(c);f.wait_for_selector('[data-a=dgo]',timeout=15000);h.wait_for_selector('[data-a=dgo]',timeout=15000);print('crossed: together',a.evaluate("RM.code()")==c.evaluate("RM.code()"))
        f.click('[data-a=dgo]');h.click('[data-a=dgo]')
        for z in(f,h):z.wait_for_selector('[data-a=rdy]',timeout=15000);z.click('[data-a=rdy]')
        c.wait_for_timeout(2500);c.reload();c.wait_for_timeout(5500);h=fr(c);c.wait_for_timeout(2500);sh(c,'reload');print('reload',h.evaluate("[scr,!!document.querySelector('.tb')]"))
        f.evaluate("A.quit()");a.wait_for_timeout(3500);f=fr(a);h=fr(c);c.wait_for_timeout(800);print('left',f.evaluate('scr'),h.evaluate('scr'))
        # the sender begins a bot match while the other thinks; yes comes in the middle
        f.click('[data-a=foe]');f.click('.cfr:has-text("عبدالله") [data-a=ch]');h.wait_for_selector('.chb.ask');sh(c,'askidle');f.click('[data-a=cbot]');f.click('.lhb .go');f.wait_for_selector('[data-a=rdy]',timeout=20000);f.click('[data-a=rdy]');f.wait_for_function("G&&!busy&&scr==='play'&&G.turn===0",timeout=30000);h.click('.chb [data-v=ok]');a.wait_for_timeout(700);sh(a,'ready');sh(c,'holdon');print('sender in a match:',f.inner_text('.chb').replace('\n',' '),'| other:',h.inner_text('.chb').replace('\n',' '))
        f.evaluate("A.quit()");a.wait_for_timeout(1500);print('now:',f.inner_text('.chb').replace('\n',' '));a.wait_for_timeout(9000);f=fr(a);f.wait_for_selector('[data-a=dgo]',timeout=15000);print('went by itself')
        f.evaluate("A.quit()");a.wait_for_timeout(3500);f=fr(a);h=fr(c)
        # cancel, no answer, closed page
        f.evaluate("A.ch('u2')");h.wait_for_selector('.chb.ask');f.click('[data-a=cx]');c.wait_for_timeout(500);print('cancelled:',h.locator('.chb').count(),h.inner_text('#to'))
        f.evaluate("A.ch('u2')");a.wait_for_timeout(62500);print('silent:',f.inner_text('.cbg h2'),h.locator('.chb').count());c.wait_for_timeout(1500)
        f.evaluate("A.ch('u2')");h.wait_for_selector('.chb.ask');h.click('.chb [data-v=no]');a.wait_for_timeout(500);d.close();print('ok')
        # landscape
        a.set_viewport_size({'width':844,'height':390});f.evaluate('HOST.chX();menu()');a.wait_for_timeout(500);sh(a,'l1');f.click('[data-a=foe]');a.wait_for_timeout(300);sh(a,'l2');f.click('[data-a=armb]');a.wait_for_timeout(300);sh(a,'l3');f.evaluate("menu();A.watch();A.wgo()");f.wait_for_function("WCH.X&&WCH.X.c>=4",timeout=60000);sh(a,'l4');a.set_viewport_size({'width':390,'height':780});a.wait_for_timeout(400);f.click('[data-a=wps]');a.wait_for_timeout(1500);sh(a,'p4')
    except Exception as x:print('STOP',str(x)[:500])
    print('errors',E)
    for g,n in((a,'A'),(c,'C')):g.screenshot(path=f'shots/z{n}.png')

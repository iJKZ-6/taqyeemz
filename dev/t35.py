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
        a.click('[data-v=graya]');f=fr(a);a.wait_for_timeout(900);sh(a,'menu');f.click('[data-a=foe]');a.wait_for_timeout(300);sh(a,'foe');f.click('[data-a=armb]');a.wait_for_timeout(300);sh(a,'army');f.click('.kg >> nth=2');f.click('[data-a=dek]');a.wait_for_timeout(200);f.click('[data-a=dbk]');print('king',f.evaluate("[scr,AM,O.ld.a||O.ld[O.f]]"));f.click('[data-a=set]');a.wait_for_timeout(200);sh(a,'set');f.click('[data-a=x].go')
        f.click('.bkt_ [data-a=foe]')
        # friend on the site, not in the game: refuses, then accepts
        f.click('.cfr:has-text("عبدالله") [data-a=ch]');c.wait_for_selector('#inv_:not([hidden])');sh(a,'wait1');sh(c,'inv');c.click('[data-a=ryno]');a.wait_for_timeout(500);print('refused:',f.inner_text('.cbg h2'));f.click('.go[data-a=foe]');print('again too soon:',f.evaluate("HOST.chal('u2')"),f.locator('.cfr').count())
        # the third plays a bot, gets a challenge, answers "after my match"
        d.click('[data-v=graya]');q=fr(d);d.wait_for_timeout(800);q.click('[data-a=foe]');q.click('[data-a=op][data-v=jabi]');q.click('[data-a=armb]');q.click('.lhb .go');q.wait_for_selector('[data-a=rdy]',timeout=20000);q.click('[data-a=rdy]');q.wait_for_function("G&&!busy&&scr==='play'&&G.turn===0",timeout=30000);a.wait_for_timeout(600);sh(a,'foe2')
        f.click('.cfr:has-text("سعود") [data-a=ch]');q.wait_for_selector('.chb.ask');d.wait_for_timeout(400);sh(d,'ask');q.click('[data-v=later]');a.wait_for_timeout(500);sh(a,'wait2');print('sender:',f.inner_text('.cbg').replace('\n',' | '))
        # hold to withdraw: a tap does nothing, a second does
        x=q.locator('.hb').bounding_box();q.click('.hb');d.wait_for_timeout(150);print('tap:',q.evaluate("[G.p[0].pass,document.querySelector('#to').textContent]"));d.mouse.move(x['x']+30,x['y']+20);d.mouse.down();d.wait_for_timeout(450);sh(d,'hold');d.mouse.up();print('half:',q.evaluate("G.p[0].pass"));d.mouse.down();d.wait_for_timeout(1200);d.mouse.up();d.wait_for_timeout(500);print('held:',q.evaluate("G.p[0].pass"))
        def step(q,g):
            s=q.evaluate("scr==='end'?'end':G&&G.ph!=='mul'&&!busy&&scr==='play'&&G.turn===0?'me':'no'")
            if s=='me':q.evaluate("(()=>{const z=BOT.ex(G,0),m=BOT.back(G,0,BOT.pick(z,BOT.LV.W,1));close_();DL.on()?DL.send(m):step(m)})()")
            g.wait_for_timeout(120);return s
        t=time.time()
        while time.time()-t<200 and step(q,d)!='end':pass
        d.wait_for_timeout(1500);sh(d,'later');print('his match over:',q.inner_text('.chb') if q.locator('.chb').count() else '-');q.click('.chb .go')
        a.wait_for_timeout(2500);f=fr(a);q=fr(d);f.wait_for_selector('[data-a=dgo]',timeout=20000);q.wait_for_selector('[data-a=dgo]',timeout=20000);sh(a,'duel');print('no room page under it:',a.evaluate("[S.scr,RM.on()]"));f.click('[data-a=dgo]');d.wait_for_timeout(600);print('other sees ready:',q.inner_text('.vsx'));q.click('[data-a=dgo]')
        for z in(f,q):z.wait_for_selector('[data-a=rdy]',timeout=15000);z.click('[data-a=rdy]')
        # the second friend follows it from outside
        c.click('[data-v=graya]');h=fr(c);c.wait_for_timeout(800);h.click('[data-a=watch]');c.wait_for_timeout(500);sh(c,'live');print('live:',h.locator('[data-a=wlg]').count());h.click('[data-a=wlg]');
        for _ in range(40):step(f,a);step(q,d)
        c.wait_for_timeout(5000);sh(c,'watch');print('same table',f.evaluate("[G.rd,GW.tot(G,0),GW.tot(G,1)]"),h.evaluate("[G.rd,GW.tot(G,0),GW.tot(G,1),YB,NB]"));h.click('[data-a=wre]');a.wait_for_timeout(500);print('reaction',f.locator('.wrx').count(),q.locator('.wrx').count());h.click('.wtop [data-a=set]');c.wait_for_timeout(200);sh(c,'wset');h.click('.go[data-a=x]');h.click('.wtop [data-a=wex]');c.wait_for_timeout(300);print('left watching:',h.evaluate('scr'))
        # reload in the middle: he comes back by himself
        d.reload();d.wait_for_timeout(1500);q=fr(d);d.wait_for_timeout(2500);print('back after reload:',q.evaluate("[scr,!!G]"))
        t=time.time();e=set()
        while time.time()-t<260 and len(e)<2:
            for k,z,g in(('f',f,a),('q',q,d)):
                if step(z,g)=='end':e.add(k)
        a.wait_for_timeout(600);f.click('.enb [data-a=go]');d.wait_for_timeout(600);sh(d,'rem');sh(a,'end');print('rematch asked:',q.locator('.rmt').count());q.click('[data-a=nog]');a.wait_for_timeout(400);print('refused:',f.inner_text('.enb').replace('\n',' | '));q.click('.enb [data-a=go]');a.wait_for_timeout(500);f.click('.rmt .go');f.wait_for_selector('[data-a=dgo]',timeout=9000);print('again: army')
        f.click('[data-a=set]');f.locator('[data-h=quit]').scroll_into_view_if_needed();b0=f.locator('[data-h=quit]').bounding_box();a.mouse.move(b0['x']+40,b0['y']+15);a.mouse.down();a.wait_for_timeout(1300);a.mouse.up();a.wait_for_timeout(3500);f=fr(a);q=fr(d);a.wait_for_timeout(1500);print('left:',f.evaluate('scr'),q.evaluate("[scr,document.querySelector('#to').textContent]"),a.evaluate("RM.on()"),d.evaluate("RM.on()"));sh(d,'gone')
        # do not disturb
        q.click('[data-a=set]');q.click('[data-v=nd]');q.click('.go[data-a=x]');a.wait_for_timeout(500);f.click('[data-a=foe]');a.wait_for_timeout(300);print('dnd:',f.inner_text('.cfr.off').replace('\n',' '));sh(a,'dnd');f.click('.bkt_ [data-a=home]');f.click('.bk_');a.wait_for_timeout(500);print('out',a.locator('#ryf').count(),a.evaluate("[S.scr]"),a.evaluate("N.get('presence/u1').then(JSON.stringify)"));print(E)

    except Exception as x:print('STOP',str(x)[:500])
    print('errors',E)
    for g,n in((a,'A'),(c,'C'),(d,'D')):g.screenshot(path=f'shots/z{n}.png')

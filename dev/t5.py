# ليلة الديرة on several phones at once: real rules, bots, night order, privacy, takeover
import json,urllib.request,sys
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';ERR=[]
val=lambda p:json.loads(urllib.request.urlopen(U+'__val?'+p).read())
log=lambda:json.loads(urllib.request.urlopen(U+'__log').read())
NM=['محمد','عبدالله','سعود_9','Faisal','ابوطعه','dmr','Qznl','فياه','طلال','ysf_1','ناصر','خالد_الطويل']
nP=int(sys.argv[1]) if len(sys.argv)>1 else 4
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    def user(i):
        u=f'u{i+1}';c=b.new_context(viewport={'width':390,'height':844},has_touch=True,reduced_motion='reduce');g=c.new_page()
        g.on('pageerror',lambda e:ERR.append((u,str(e))));g.on('console',lambda m:m.type=='error' and 'fonts' not in m.text and 'ERR_' not in m.text and ERR.append((u,m.text)))
        g.route('**/fonts.g*/**',lambda r:r.abort())
        g.goto(U);g.evaluate(f"sessionStorage.setItem('next','{u}')");g.wait_for_selector('.gg');g.click('.gg');g.wait_for_selector('#gi');g.fill('#gi','shella');g.click('button[type=submit]');g.wait_for_selector('form[data-k=name]');g.fill('#gi',NM[i]);g.click('button[type=submit]');g.wait_for_selector('.onc');return g
    P=[user(i) for i in range(nP)];A=P[0]
    A.wait_for_timeout(300);A.screenshot(path='shots/d_home.png',full_page=True)
    A.evaluate("A.nav('rooms')");A.wait_for_timeout(200);A.screenshot(path='shots/d_rooms.png',full_page=True)
    A.click('[data-a=rmake]');A.wait_for_selector('.codeb');code=A.inner_text('.codeb b')
    for g in P[1:]: g.evaluate(f"A.rgo('{code}')");g.wait_for_selector('.codeb')
    A.click('[data-v="rmode,dira"]');A.wait_for_timeout(300);A.screenshot(path='shots/d_room.png',full_page=True)
    P[1].click('[data-a=dbook]') if nP>1 else None;P[1].wait_for_timeout(200) if nP>1 else None
    for t in ['play','cards','ch','night','win']: P[1].click(f'[data-a=dtab][data-v={t}]');P[1].wait_for_timeout(80);P[1].screenshot(path=f'shots/d_book_{t}.png')
    P[1].click('.sh [data-a=dx]')
    A.click('[data-a=start]')
    for g in P: g.wait_for_selector('.dz',timeout=8000)
    A.wait_for_timeout(300);0
    W=lambda g:g.evaluate('({ph:DU.W.ph,s:DU.W.s,turn:DU.W.turn,win:DU.W.win,ex:DU.M&&DU.M.ex,c:DU.M&&DU.M.c,al:(DU.W.pl[N.uid]||{}).al,pk:DU.W.pk,inn:!!(DU.M&&DU.M.in&&(DU.W.ph!=="n1"||DU.W.pur||DU.M.in.g)),hand:DU.M?DU.M.hand.length:0})')
    fast="DR.DUR.d0=DR.DUR.d1=DR.DUR.n0=DR.DUR.n1z=DR.DUR.ncz=1.5"
    A.evaluate(fast);seen=set();n=0;ov=set();taken=False
    def shot(k,g):
        if k not in seen: seen.add(k);g.wait_for_timeout(120);g.screenshot(path=f'shots/d_{k}.png')
    import time;T0=time.time()
    while n<900 and time.time()-T0<430:
        n+=1;w=W(P[0])
        if w['win']: break
        if n%9==0:
            for g in P: ov.add(g.evaluate('document.documentElement.scrollWidth-innerWidth'))
        for g in P:
            try:
                x=W(g);ph=x['ph']
                if x['win']: break
                if not x['al']: shot('dead',g);continue
                if ph in('dawn','n1','nc'):
                    aw=x['c'] if ph=='nc' else x['ex']
                    if aw and not x['inn'] and g.locator('.nb').count():
                        shot(ph+'_awake',g);g.locator('.nb').nth(n%3).click(timeout=1500);g.wait_for_timeout(60);shot(ph+'_sel',g);g.click('[data-a=dnok]',timeout=1500)
                    elif not aw: shot(ph+'_sleep',g)
                elif ph=='ready':
                    if g.locator('[data-a=drd]').count() and not x['inn']: shot('ready0',g);g.click('.rdt');g.wait_for_timeout(700);shot('ready1',g);g.click('[data-a=dok]',timeout=1500)
                elif ph in('swap','res'):
                    if g.locator('[data-a=dok]').count():
                        if ph=='swap' and 'swap_open' not in seen: g.click('.tc.xl');shot('swap_open',g)
                        shot(ph,g);g.click('[data-a=dok]',timeout=1500)
                elif ph=='n2':
                    if g.locator('[data-a=dn2]').count():
                        shot('n2',g);g.locator('[data-a=dn2]').first.click(timeout=1500)
                elif ph=='heal':
                    if g.locator('[data-a=dheal]').count(): shot('heal',g);g.locator('[data-a=dheal]').first.click(timeout=1500)
                elif ph=='pick' and x['pk']['by']==g.evaluate('N.uid'):
                    shot('pick',g);g.locator('[data-a=dpick]').first.click(timeout=1500)
                elif ph=='play' and x['turn']==g.evaluate('N.uid'):
                    if g.locator('[data-a=dord]').count(): 
                        for i in range(g.locator('[data-a=dgo]').count()): g.locator('[data-a=dgo]').nth(i).click()
                        g.click('[data-a=dord]');continue
                    shot('turn',g);did=g.evaluate('DU.W.did');cs=g.locator('.dm .hd_ [data-a=dcard]')
                    played=False
                    if x['hand']>2 or did:
                        for i in range(cs.count()):
                            cs.nth(i).click(timeout=1500)
                            if g.locator('.st.can').count():
                                shot('target',g);g.locator('.st.can').first.click(timeout=1500)
                                g.wait_for_timeout(120)
                                if g.locator('[data-a=dblue]').count(): shot('blue',g);g.locator('[data-a=dblue]').first.click()
                                elif g.locator('.st.can').count(): shot('second',g);g.locator('.st.can').first.click(timeout=1500)
                                g.wait_for_timeout(250);played=True;break
                            if g.locator('.hc.sl').count(): g.locator('.hc.sl').first.click()
                    if not played: g.locator('[data-a=ddraw],[data-a=dend]').first.click(timeout=1500)
            except Exception as e:
                m=str(e)
                if 'Timeout' not in m: ERR.append(('loop',m[:200]))
        if n==25: P[1].locator('.st').first.click();P[1].wait_for_timeout(100);P[1].screenshot(path='shots/d_seat.png');P[1].click('.sh [data-a=dx]');P[1].screenshot(path='shots/d_watch.png');print('others secret from u2:',P[1].evaluate(f"Promise.all(['full','p/u1','act','all'].map(k=>N.get('dira/{code}/'+k).then(()=>'READ').catch(()=>'denied')))"))
        if n==30: P[1].reload();P[1].wait_for_selector('.dz',timeout=8000)
        if n==40 and nP>4: A.context.close();P=P[1:];P[0].wait_for_selector('[data-a=rtake]');P[0].click('[data-a=rtake]');A=P[0];A.wait_for_timeout(500);A.evaluate(fast);taken=True
        P[0].wait_for_timeout(90)
    w=W(P[0]);print('loops',n,'win',w['win'],'screens',sorted(seen),'overflow',ov,'takeover',taken)
    P[0].wait_for_timeout(600);P[0].screenshot(path='shots/d_over.png',full_page=True)
    if w['win']:
        P[0].evaluate("A.log?0:0;S.ret='';show('log')");P[0].wait_for_timeout(300);P[0].screenshot(path='shots/d_log.png',full_page=True);P[0].click('[data-a=rback]');P[0].wait_for_selector('.fin');P[0].click('[data-a=dagain]');P[0].wait_for_function("DU.W&&!DU.W.win");P[0].evaluate("RM.push('lobby')");P[0].wait_for_selector('.codeb')
    print('ERR',ERR[:12]);print('DENIED',log()[-12:])

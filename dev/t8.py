# end screen, records, privacy of the log, and one phone playing with bots to the end
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';ERR=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    def op(u):
        c=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');g=c.new_page();g.on('console',lambda m:'fonts' not in m.text and 'ERR_' not in m.text and m.type=='error' and ERR.append(m.text[:300]));g.on('pageerror',lambda e:ERR.append((u,str(e))));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as='+u);g.wait_for_selector('#nav button');g.wait_for_timeout(400);g.evaluate("RM.on()&&RM.leave()");g.wait_for_timeout(300);return g
    P=[op(f'u{i}') for i in (1,2,3,4)];A=P[0];A.evaluate("A.nav('rooms')");A.click('[data-a=rmake]');A.wait_for_selector('.codeb');c=A.inner_text('.codeb b')
    for g in P[1:]: g.evaluate(f"A.rgo('{c}')");g.wait_for_selector('.codeb')
    A.click('[data-v="rmode,dira"]');A.click('[data-v="dch,"]') if A.locator('[data-v="dch,"]').count() else A.click('[data-v=dch]');A.wait_for_timeout(200);A.click('[data-a=start]')
    for g in P: g.wait_for_selector('.ch2')
    P[1].screenshot(path='shots/g_ch.png')
    for g in P: g.click('.ch2 button >> nth=1')
    A.wait_for_function("DU.W.ph==='d0'");A.evaluate("DR.DUR.d0=DR.DUR.d1=DR.DUR.n0=DR.DUR.n1z=DR.DUR.ncz=1;['dawn','play','pick','swap','n1','nc','n2','res'].forEach(k=>DR.DUR[k]=1)")
    A.wait_for_function("DU.W.win",timeout=280000);print('AT WIN',A.evaluate("[S.scr,app.innerHTML.length,app.innerHTML.slice(0,160),document.body.className]"));A.wait_for_timeout(6500);print('LATER',A.evaluate("[S.scr,app.innerHTML.length,app.innerHTML.slice(0,160),document.body.className,DU.W&&DU.W.win]"))
    A.screenshot(path='shots/g_over.png',full_page=True);P[1].screenshot(path='shots/g_over2.png',full_page=True)
    for g in P: g.wait_for_timeout(100)
    print('logged in each account',[g.evaluate("[...LG.values()].filter(x=>x.k==='dira').length") for g in P],'room prizes untouched',P[1].evaluate("JSON.stringify(PRO.get(N.uid)||{})"))
    P[1].evaluate("S.ret='';show('log')");P[1].wait_for_timeout(200);P[1].screenshot(path='shots/g_log.png',full_page=True)
    A.click('[data-a=dagain]');A.wait_for_function("DU.W&&!DU.W.win");P[2].wait_for_timeout(500);print('again',[g.evaluate("S.scr") for g in P])
    A.evaluate("RM.leave()");A.wait_for_timeout(500);print('host left ->',P[1].evaluate("[S.scr,RM.host(),!!DU.F]"));P[1].wait_for_timeout(1500);print('new host runs it',P[1].evaluate("!!DU.F"),ERR)

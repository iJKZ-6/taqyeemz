# watching: a match against a bot by a friend, then two friends in a room with a third one watching
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    def dev(u,w=390,h=780):
        g=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce').new_page();g.on('pageerror',lambda e:E.append(u+' '+str(e)));g.on('console',lambda m:m.type=='error' and 'Failed to load' not in m.text and E.append(u+' '+m.text));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as='+u);g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1500);g.evaluate("(()=>{const e=document.querySelector('#news .go');e&&e.click()})()");return g
    a=dev('u1');c=dev('u2');fr=lambda g:[f for f in g.frames if '/raya/' in f.url][0]
    A1=lambda f,n:f.wait_for_function(n,timeout=60000)
    def play(f):
        A1(f,"scr==='end'||G&&G.ph!=='mul'&&!busy&&scr==='play'&&G.turn===0")
        f.evaluate("(()=>{if(scr==='end')return;const q=BOT.ex(G,0);close_();step(BOT.back(G,0,BOT.pick(q,BOT.LV.W,1)))})()")
    a.evaluate("A.nav('graya')");c.evaluate("A.nav('graya')");a.click('[data-a=rygo]');a.wait_for_timeout(2500);f=fr(a)
    f.click('[data-a=watch]');f.click('[data-a=wlw]');a.wait_for_timeout(200);a.screenshot(path='shots/w_hub.png');f.click('[data-a=home]');f.click('[data-a=op][data-v=jabi]');f.click('[data-a=arm][data-v=a]');f.click('[data-a=go]');f.wait_for_selector('[data-a=rdy]',timeout=20000);f.click('[data-a=rdy]')
    play(f);play(f);A1(f,"!busy&&G.turn===0");c.wait_for_timeout(500);c.screenshot(path='shots/w_list.png');print('list',c.locator('[data-a=ryw]').count(),a.evaluate("N.get('lv/'+N.uid).then(v=>JSON.stringify(v).slice(0,300))"))
    c.click('[data-a=ryw]');c.wait_for_timeout(3500);h=fr(c);A1(h,"WCH.X&&G&&G.p");print('same',f.evaluate("[GW.tot(G,0),GW.tot(G,1),G.p[0].hand.length]"),h.evaluate("[GW.tot(G,0),GW.tot(G,1),G.p[0].hand.length,YB,NB,G.p[0].hand[0].k]"));c.screenshot(path='shots/w_live.png')
    h.click('[data-a=wre]');a.wait_for_timeout(500);a.screenshot(path='shots/w_rx.png');print('player sees',f.locator('.wrx').count(),f.locator('.lvw').inner_text())
    play(f);play(f);A1(f,"scr==='end'||!busy&&G.turn===0");c.wait_for_timeout(6000);print('later',f.evaluate("[GW.tot(G,0),GW.tot(G,1),G.rd]"),h.evaluate("[GW.tot(G,0),GW.tot(G,1),G.rd]"));print('size',a.evaluate("N.get('lv/'+N.uid+'/m').then(v=>v.length)"))
    for _ in range(60):
        play(f)
        if f.evaluate("scr==='end'"):break
    c.wait_for_timeout(9000);c.screenshot(path='shots/w_over.png');print('over',f.evaluate("[G.win,G.res]"),h.evaluate("[!!dlg&&dlg.innerText.slice(0,60)]"));print('book',a.evaluate("N.get('an/'+N.uid+'/ra')"))
    f.click('[data-a=home]') if f.locator('[data-a=home]').count() else None;a.wait_for_timeout(300);a.screenshot(path='shots/w_menu.png')
    c.go_back();c.wait_for_timeout(300);c.go_back();c.wait_for_timeout(600);print('closed',c.locator('#ryf').count());f.click('.bk_');a.wait_for_timeout(300);print('gone',a.evaluate("N.get('presence/'+N.uid).then(JSON.stringify)"),a.evaluate("N.get('lv/'+N.uid)"))
    # the room
    d=dev('u3',844,390);a.evaluate("S.ryv='u2';0");a.click('[data-a=ryrm]');a.wait_for_selector('.codeb');code=a.inner_text('.codeb b')
    for g in(c,d):g.evaluate(f"A.rgo('{code}')");g.wait_for_selector('.codeb')
    a.wait_for_timeout(600);a.click('.go[data-a=start]')
    for g in(a,c):g.wait_for_selector('#ryf')
    a.wait_for_timeout(2500);F1,F2=fr(a),fr(c);d.wait_for_timeout(500);d.screenshot(path='shots/w_room.png');d.click('[data-a=ryw]')
    F1.click('[data-a=dgo]');F2.click('[data-a=dgo]')
    for f in(F1,F2):f.wait_for_selector('[data-a=rdy]',timeout=12000)
    for f in(F1,F2):f.click('[data-a=rdy]')
    def one():
        for f in(F1,F2):
            if f.evaluate("scr==='end'"):return 1
            if f.evaluate("G&&G.ph!=='mul'&&!busy&&scr==='play'&&G.turn===0"):f.evaluate("(()=>{const q=BOT.ex(G,0);close_();DL.send(BOT.back(G,0,BOT.pick(q,BOT.LV.W,1)))})()");a.wait_for_timeout(300)
        a.wait_for_timeout(200)
    for _ in range(30):one()
    d.wait_for_timeout(5000);h=fr(d);d.screenshot(path='shots/w_rlive.png');print('room',F1.evaluate("[G.rd,GW.tot(G,0),GW.tot(G,1)]"),h.evaluate("[G.rd,GW.tot(G,0),GW.tot(G,1),YB,NB,G.p[0].hand[0]&&G.p[0].hand[0].k]"));h.click('[data-a=wre] >> nth=1');a.wait_for_timeout(400);print('rx',F1.locator('.wrx').count(),F2.locator('.wrx').count())
    for _ in range(600):
        if one():break
    d.wait_for_timeout(9000);d.screenshot(path='shots/w_rover.png');print('over',F1.evaluate("[G.win,G.res]"),h.evaluate("[!!dlg&&dlg.innerText.slice(0,60)]"))
    h.click('.go[data-a=x]');h.click('[data-a=wex]');d.wait_for_timeout(500);print('back',d.locator('#ryf').count(),d.evaluate("[S.scr,RM.on()]"),E)

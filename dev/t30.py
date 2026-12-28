# حرب الرايات on the site: the baron, and a full match between two phones with a reload in the middle
from playwright.sync_api import sync_playwright
import sys,json
U='http://localhost:8200/';E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    def dev(u,w=390,h=780):
        g=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce').new_page();g.on('pageerror',lambda e:E.append(u+' '+str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as='+u);g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1500);g.evaluate("(()=>{const e=document.querySelector('#news .go');e&&e.click()})()");return g
    a=dev('u1');c=dev('u2');fr=lambda g:[f for f in g.frames if '/raya/' in f.url][0]
    a.screenshot(path='shots/r_home.png');a.evaluate("A.nav('graya')");a.wait_for_timeout(600);a.screenshot(path='shots/r_page.png')
    a.click('[data-a=rygo]');a.wait_for_selector('#ryf');a.wait_for_timeout(2500);f=fr(a);a.screenshot(path='shots/r_solo.png');print('solo menu',f.locator('.mn').count(),'back button',f.locator('.bk_').count());f.click('.bk_');a.wait_for_timeout(300);print('closed',a.locator('#ryf').count())
    a.evaluate("S.ryv='u2';0");a.click('[data-a=ryrm]');a.wait_for_selector('.codeb');code=a.inner_text('.codeb b');c.evaluate(f"A.rgo('{code}')");c.wait_for_selector('.codeb');a.wait_for_timeout(500);a.screenshot(path='shots/r_room.png',full_page=True)
    a.click('.go[data-a=start]')
    for g in(a,c):g.wait_for_selector('#ryf');
    a.wait_for_timeout(2500);A_,C_=fr(a),fr(c);A_.click('[data-a=arm][data-v=c]');C_.click('[data-a=arm][data-v=e]');C_.evaluate("(k=>{O.dk.e={...GW.F.e.deck};O.ld.e=k;keep()})('"+(sys.argv[1] if len(sys.argv)>1 else 'e3')+"')");A_.click('[data-a=dgo]');a.wait_for_timeout(500);a.screenshot(path='shots/r_wait.png');C_.click('[data-a=dgo]')
    fs={'a':(a,A_),'c':(c,C_)};n=0;rel=0;seen=0
    for g,f in fs.values():f.wait_for_selector('[data-a=rdy]',timeout=9000)
    print('hidden hand',C_.evaluate("JSON.stringify(G.p[1].hand[0])"));A_.click('[data-a=mu]');a.wait_for_timeout(900);print('swaps left',A_.evaluate("G.p[0].mul"))
    for g,f in fs.values():f.click('[data-a=rdy]')
    def turn(g,f):
        st=f.evaluate("scr==='end'?'end':!G||G.ph==='mul'||busy||scr!=='play'?'busy':G.turn===0?(dlg?'dlg':'me'):'wait'")
        if f.locator('[data-a=lkx]').count():f.click('[data-a=lkx]');return st
        if st not in('dlg','me'):return st
        m=f.evaluate("(()=>{const q=BOT.ex(G,0);return BOT.back(G,0,BOT.pick(q,BOT.LV.W,1))})()")
        if st=='dlg':
            if m['k']=='med':f.click(f'.db [data-v="{m["i"]}"]')
            return st
        if m['k']=='pass':f.click('[data-a=ps]');f.click('[data-a=ps1]')
        elif m['k']=='lead':
            print('leader',f.evaluate("G.p[0].ld"),m);f.click('.br.me .ld')
            if m.get('r') is not None:f.click(f'.db [data-a=lwr][data-v="{m["r"]}"]')
            elif m.get('w'):f.click(f'.db [data-a=lw][data-v="{m["w"]}"]')
            else:f.click('.db .go[data-a=lw]')
        else:
            f.click(f'.hd [data-v="{m["i"]}"]',position={'x':7,'y':30})
            if m.get('t'):f.click(f'[data-a=dec][data-v="{m["t"]}"]',position={'x':6,'y':20})
            elif f.locator('[data-a=pl]').count():f.click('[data-a=pl]')
            else:f.click(f'.row.can[data-r="{m["r"]}"]',position={'x':18,'y':20})
        return st
    ends=set()
    while n<2500 and len(ends)<2:
        n+=1
        for k in('a','c'):
            if k in ends:continue
            g,f=fs[k]
            if turn(g,f)=='end':ends.add(k)
        if n==60:
            a.screenshot(path='shots/r_play_a.png');c.screenshot(path='shots/r_play_c.png');print('same table',A_.evaluate("[GW.tot(G,0),GW.tot(G,1)]"),C_.evaluate("[GW.tot(G,1),GW.tot(G,0)]"))
        if n in(110,220):
            k='c' if n==110 else 'a';g=fs[k][0];g.reload();g.wait_for_selector('#ryf',timeout=15000);g.wait_for_timeout(3500);fs[k]=(g,fr(g));print('reloaded',k,fs[k][1].evaluate("G&&[G.rd,G.turn,G.p[0].hand.length]"))
        a.wait_for_timeout(60)
    A_,C_=fs['a'][1],fs['c'][1];a.wait_for_timeout(700);a.screenshot(path='shots/r_end_a.png');c.screenshot(path='shots/r_end_c.png');print('steps',n,'ended',ends,A_.evaluate("[G.win,G.res]"),C_.evaluate("[G.win,G.res]"))
    a.wait_for_timeout(500);print('kept',a.evaluate("N.get('ray').then(v=>JSON.stringify(Object.entries(v||{}).map(([u,x])=>[u,Object.values(x).length,JSON.parse(Object.values(x)[0]).m.length])))"),'summary',c.evaluate("N.get('an/u2/ra')"))
    if len(ends)==2:
        A_.click('[data-a=go]');a.wait_for_timeout(500);print('waiting',A_.inner_text('[data-a=go]'));C_.click('[data-a=go]');a.wait_for_timeout(900);print('again: pick',A_.locator('[data-a=dgo]').count(),C_.locator('[data-a=dgo]').count())
    C_.click('[data-a=set]');C_.click('[data-a=quit]');C_.click('[data-a=quit]');a.wait_for_timeout(1500);print('friend left: frames',a.locator('#ryf').count(),c.locator('#ryf').count(),'host at',a.evaluate("S.scr"));a.evaluate("N.owner=true;A.nav('rep')");a.wait_for_timeout(1500);print(a.inner_text('.rpt')[-900:]);print(E)

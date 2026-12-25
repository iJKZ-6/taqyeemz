import json,urllib.request
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';ERR=[]
get=lambda p:json.loads(urllib.request.urlopen(U+'__val?'+p).read())
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def op(u,w,h):
        c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');g=c.new_page();g.on('pageerror',lambda e:ERR.append((u,str(e))));g.goto(U+'?as='+u);g.wait_for_function("window.LINKED_||document.querySelector('#nav button')");g.wait_for_timeout(500);return g
    P=[op('u1',1366,800),op('u2',390,844),op('u3',390,844),op('u4',390,844)]
    for g in P:
        print('log',g.evaluate("[LG.size,JSON.stringify(PRO.get(N.uid)||{}),RM.on()]"))
        if g.evaluate("RM.on()"): g.evaluate("RM.leave()");g.wait_for_timeout(200)
    print('rooms left',get('rooms'));print('after close',[g.evaluate("LG.size") for g in P])
    # locked item refused by the rules
    print('locked',P[3].evaluate("N.set('pro/'+N.uid+'/bg','ashz').then(()=>'ALLOWED').catch(()=>'refused')"),P[3].evaluate("N.set('pro/u1/nb',9).then(()=>'ALLOWED').catch(()=>'refused')"),P[3].evaluate("N.set('avatars/'+N.uid,'<img>').then(()=>'ALLOWED').catch(()=>'refused')"))
    P[0].evaluate("xput({...xget(N.me.n),best:30,runs:9,wins:1});earn(()=>({nb:30,nr:7,sr:2,sb:12,w:10,x:15,g:30}))")
    P[1].evaluate("xput({...xget(N.me.n),best:15,runs:50});earn(()=>({nb:15,nr:20,sr:4,sb:9}))")
    P[2].evaluate("xput({...xget(N.me.n),best:25,runs:30});earn(()=>({nb:25,nr:20,sr:4,w:12,x:11,g:31}))")
    for g,eq in zip(P,[["wear('bg','ashz')","wear('fr','ashz')","A.wbd('crown')","A.wbd('sword')","A.wbd('king')","A.wbd('aim')"],["wear('bg','ember')","wear('fr','silver')","A.wbd('gate')"],["wear('bg','eyes')","wear('fr','fire')","A.wbd('eye')","A.wbd('vet')"]]):
        for e in eq: g.evaluate(e);g.wait_for_timeout(60)
    P[0].evaluate("A.nav('prof')");P[0].set_input_files('#avf','/tmp/me.png');P[0].wait_for_timeout(700);print('avatar',len(get('avatars/u1') or ''))
    def sh(g,n,full=True): g.wait_for_timeout(250);g.screenshot(path=f'shots/{n}.png',full_page=full);o=g.evaluate('document.documentElement.scrollWidth-innerWidth');o and print('OVERFLOW',n,o)
    sh(P[0],'g_prof_pc');P[1].evaluate("A.nav('prof')");sh(P[1],'g_prof_m');P[1].evaluate("A.gtab('bd')");sh(P[1],'g_bd_m');P[1].evaluate("A.gtab('fr')");sh(P[1],'g_fr_m')
    P[1].evaluate("A.pf('محمد')");sh(P[1],'g_other_m');P[0].evaluate("A.nav('hall')");sh(P[0],'g_hall_pc');P[1].evaluate("A.nav('hall')");sh(P[1],'g_hall_m');P[1].evaluate("A.nav('home')");sh(P[1],'g_home_m',False);P[0].evaluate("A.nav('home')");sh(P[0],'g_home_pc',False);P[1].evaluate("A.nav('log')");sh(P[1],'g_log_m')
    P[0].evaluate("A.nav('rooms')");P[0].click('[data-a=rmake]');P[0].wait_for_selector('.codeb');c=P[0].evaluate('RM.code()')
    for g in P[1:]: g.evaluate(f"RM.join('{c}')");g.wait_for_selector('.codeb')
    sh(P[1],'g_room_m');sh(P[0],'g_room_pc')
    P[0].click('[data-v="rounds,3"]');P[0].click('[data-a=start]');
    for r in range(3):
        P[0].click('.cats button >> nth=%d'%r)
        for k,g in enumerate(P):
            g.wait_for_selector('[data-a=pass]');g.click('[data-a=pass]');g.wait_for_timeout(60)
            if g.is_visible('[data-a=nomod]'): g.click('[data-a=nomod]')
            for j in range(3): g.fill('#g%d'%j,str(70+k*5))
            g.click('#next')
        P[0].wait_for_selector('[data-a=reveal]');P[0].click('[data-a=reveal]')
        for j in range(3): P[0].wait_for_selector('#nk:not(:disabled)');P[0].wait_for_timeout(80);P[0].click('#nk')
        P[0].wait_for_timeout(300)
        if P[0].is_visible('#evn'): P[0].wait_for_selector('#evn:not(:disabled)');P[0].click('#evn');P[0].wait_for_timeout(200)
        if r==0: sh(P[1],'g_board_m');sh(P[0],'g_board_pc')
        P[0].click('[data-a=round]')
    P[0].wait_for_timeout(300);n=[g.evaluate("LG.size") for g in P];P[0].evaluate("RM.push('lobby')");P[0].wait_for_timeout(200);P[0].evaluate("RM.leave()");
    for g in P[1:]: g.evaluate("RM.on()&&RM.leave()")
    P[1].wait_for_timeout(400);print('sizes',n,[g.evaluate("LG.size") for g in P],'server copies',[len((get('me/u%d/log'%i) or {})) for i in (1,2,3,4)],'rooms',get('rooms'))
    P[1].evaluate("A.nav('log')");P[1].click('[data-a=lzero]');P[1].click('[data-a=lzero]');P[1].reload();P[1].wait_for_selector('#nav button');P[1].wait_for_timeout(400);print('after reset+reload',P[1].evaluate("LG.size"),P[0].evaluate("LG.size"))
    # climb with shield then without: counters
    q=P[3];a=get('pro/u4')
    for sh_ in ('','1'):
        q.evaluate(f"S.xsh={'true' if sh_ else 'false'};A.axgo()")
        for i in range(8 if not sh_ else 4):
            q.wait_for_selector('[data-a=axp]:not(:disabled)',timeout=9000);bad=(i==(6 if not sh_ else 0)) or (sh_ and i==2);j=q.evaluate("(()=>{const x=S.X.cur.map(i=>DATA[i].s);return x[0]>x[1]?0:1})()");q.click(f'[data-a=axp] >> nth={1-j if bad else j}')
            q.wait_for_function("S.scr==='axs'||S.X&&S.X.pick==null",timeout=9000)
            if q.evaluate("S.scr")=='axs': break
        if not sh_: sh(q,'g_loss_m',False);print(q.inner_text('.axt'))
    print('before',a,'after',get('pro/u4'));print('ERR',ERR);print([x for x in json.loads(urllib.request.urlopen(U+'__log').read()) if not x[2].startswith('members')])

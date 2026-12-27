import json,urllib.request,sys
from playwright.sync_api import sync_playwright
U='http://localhost:8200/'
def log(): return json.loads(urllib.request.urlopen(U+'__log').read())
ERR=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def user(u,w,h,mob):
        c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce',has_touch=mob,permissions=['clipboard-read','clipboard-write']);pg=c.new_page();pg.add_init_script("document.addEventListener(\'DOMContentLoaded\',()=>{const s=document.createElement(\'style\');s.textContent=\'#news{display:none!important}\';document.head.append(s)})")
        pg.on('pageerror',lambda e:ERR.append((u,str(e))));pg.on('console',lambda m:m.type=='error' and 'fonts' not in m.text and ERR.append((u,m.text)))
        pg.goto(U);pg.evaluate(f"sessionStorage.setItem('next','{u}')");return pg
    A=user('u1',1366,800,False);A.wait_for_selector('.gg');A.wait_for_timeout(500);A.screenshot(path='shots/login_pc.png')
    A.click('.gg');A.wait_for_selector('#gi');A.wait_for_timeout(200);A.screenshot(path='shots/owner_pc.png')
    A.fill('#gi','shella');A.click('button[type=submit]');A.wait_for_selector('form[data-k=name]');A.fill('#gi','محمد');A.click('button[type=submit]');A.wait_for_selector('.onc')
    P=[A]
    for u,n,bad in [('u2','عبدالله','مُحمد'),('u3','سعود_9','عبداللـه'),('u4','Faisal','a b')]:
        g=user(u,390,844,True);g.wait_for_selector('.gg')
        if u=='u2': g.wait_for_timeout(300);g.screenshot(path='shots/login_m.png')
        g.click('.gg');g.wait_for_selector('#gi')
        g.fill('#gi','wrong');g.click('button[type=submit]');g.wait_for_function("document.getElementById('ge').textContent");print(u,g.inner_text('#ge'))
        g.fill('#gi','shella');g.click('button[type=submit]');g.wait_for_selector('form[data-k=name]')
        g.fill('#gi',bad);g.click('button[type=submit]');g.wait_for_timeout(300);print(u,g.inner_text('#ge'))
        if u=='u2': g.screenshot(path='shots/name_m.png')
        g.fill('#gi',n);g.click('button[type=submit]');g.wait_for_selector('.onc');P.append(g)
    A.wait_for_timeout(400);A.screenshot(path='shots/home_pc.png');P[1].screenshot(path='shots/home_m.png')
    # room
    A.click('#nav [data-v=rooms]');A.screenshot(path='shots/rooms_pc.png');A.click('[data-a=rmake]');A.wait_for_selector('.codeb');code=A.inner_text('.codeb b');print('code',code)
    P[1].click('#nav [data-v=rooms]');P[1].fill('#rc','zzzz');P[1].click('[data-a=rjoin]');P[1].wait_for_timeout(200);print(P[1].inner_text('#rce'));P[1].screenshot(path='shots/rooms_m.png')
    P[1].fill('#rc',code.lower());P[1].click('[data-a=rjoin]');P[1].wait_for_selector('.codeb')
    A.wait_for_timeout(200);A.click('[data-a=rcall] >> nth=0');P[2].wait_for_timeout(300)
    inv=[g for g in P[2:] if g.is_visible('#inv_')];print('invited',len(inv));inv[0].screenshot(path='shots/invite_m.png');inv[0].click('[data-a=invyes]')
    o=[g for g in P[2:] if g is not inv[0]][0];o.goto(U+'?as=u'+str(P.index(o)+1)+'#room-'+code)
    for g in P[1:]: g.wait_for_selector('.codeb')
    A.wait_for_timeout(300);A.click('[data-v="rounds,3"]');A.click('[data-v="rwho,turn"]');A.wait_for_timeout(200)
    A.screenshot(path='shots/room_pc.png',full_page=True);P[1].screenshot(path='shots/room_m.png')
    A.click('[data-a=start]')
    def scr(): return [g.evaluate('document.getElementById("app").dataset.scr') for g in P]
    for r in range(1,4):
        A.wait_for_timeout(400);print('r',r,scr(),[g.is_visible('.cats') for g in P])
        if r==1: P[1].screenshot(path='shots/cat_wait.png')
        pk=[g for g in P if g.is_visible('.cats')][0]
        if r==1: pk.screenshot(path='shots/cat_pc.png')
        pk.click('.cats button >> nth=%d'%(r-1))
        for g in P: g.wait_for_selector('[data-a=pass]')
        if r==1: A.screenshot(path='shots/intro_pc.png');print('swap',[g.locator('[data-a=swap]').count() for g in P])
        for k,g in enumerate(P):
            if r==2 and k==3: continue
            g.click('[data-a=pass]');g.wait_for_timeout(80)
            if r==1 and k==1:
                g.wait_for_selector('[data-v=spy]:not(:disabled)');g.click('[data-v=spy]');g.click('[data-a=tgt] >> nth=0');g.click('[data-a=use]');g.wait_for_selector('#g0');print('spy',g.locator('.hint').all_inner_texts());g.screenshot(path='shots/spy_m.png')
                g.reload();g.wait_for_selector('[data-a=pass]');g.click('[data-a=pass]');g.wait_for_selector('#g0');print('after reload',g.locator('.hint').all_inner_texts())
            elif r==1 and k==0: A.screenshot(path='shots/mods_pc.png');g.click('[data-a=nomod]')
            elif g.is_visible('[data-a=nomod]'): g.click('[data-a=nomod]')
            for j in range(3): g.fill('#g%d'%j,str(60+k*8+j))
            if r==1 and k==0: A.screenshot(path='shots/guess_pc.png')
            if r==1 and k==1: g.screenshot(path='shots/guess_m.png')
            g.click('#next')
            if k<3: g.wait_for_selector('.jd.bk')
        if r==2:
            A.wait_for_timeout(200);A.screenshot(path='shots/wait_pc.png');P[1].screenshot(path='shots/wait_m.png');A.click('[data-a=rforce]')
        for g in P: g.wait_for_function("document.getElementById('app').dataset.scr=='rtalk'")
        P[1].screenshot(path='shots/talk_m.png');A.click('[data-a=reveal]')
        for j in range(3):
            A.wait_for_selector('#nk:not(:disabled)');A.wait_for_timeout(150)
            if r==1 and j==0: A.screenshot(path='shots/reveal_pc.png');P[1].screenshot(path='shots/reveal_m.png');print([g.evaluate("[document.querySelector('.gname')?0:0,document.querySelector('#sc').textContent]") for g in P])
            A.click('#nk')
        A.wait_for_timeout(300)
        if scr()[0]=='events':
            if r==1: A.screenshot(path='shots/events_pc.png')
            A.click('#evn');A.wait_for_timeout(200)
        print(scr());
        if r==1: P[2].screenshot(path='shots/board_m.png')
        A.click('[data-a=round]')
    A.wait_for_timeout(300);print(scr());A.screenshot(path='shots/final_pc.png');P[1].screenshot(path='shots/final_m.png')
    P[1].click('[data-a=log]');P[1].wait_for_timeout(200);P[1].screenshot(path='shots/roomlog_m.png')
    A.click('[data-a=again]');A.wait_for_timeout(300);print('again',scr())
    # team
    A.click('[data-v="rmode,setup"]');A.click('[data-v="all,0"]');A.wait_for_timeout(200);A.click('[data-a=start]');A.wait_for_timeout(300);pk=[g for g in P if g.is_visible('.cats')][0];pk.click('.cats button >> nth=1')
    for k,g in enumerate(P):
        g.wait_for_selector('[data-a=pass]');g.click('[data-a=pass]')
        for j in range(3): g.fill('#g%d'%j,str(70+k))
        g.click('#next')
    A.wait_for_selector('[data-a=reveal]');A.click('[data-a=reveal]');A.wait_for_timeout(200);A.screenshot(path='shots/team_pc.png');print('team',scr())
    # host vanishes, member takes over
    A.context.close();P=P[1:];P[0].wait_for_selector('[data-a=rtake]');P[0].screenshot(path='shots/takeover.png');P[0].click('[data-a=rtake]');P[0].wait_for_timeout(300);P[0].click('#nk');P[0].wait_for_timeout(300);print('takeover',scr(),P[0].evaluate('S.G.k'),P[1].evaluate('S.G.k'))
    P[0].evaluate("RM.push('lobby')");P[0].wait_for_timeout(200);P[0].click('[data-v="rmode,disc"]');P[0].click('[data-a=start]');P[0].wait_for_timeout(300);print(scr());P[0].evaluate("A.tkopen(DATA.findIndex(g=>g.a.startsWith('Black Myth')))");P[0].wait_for_timeout(300);print(scr())
    P[1].click('[data-a=tkv] >> nth=1');P[2].click('[data-a=tkv] >> nth=1');P[0].wait_for_timeout(300);print(P[0].locator('.vt').inner_text().split());P[1].screenshot(path='shots/tg_m.png',full_page=True)
    for g in P: print('overflow',g.evaluate('document.documentElement.scrollWidth-innerWidth'))
    print('ERR',ERR);print('DENIED',log())

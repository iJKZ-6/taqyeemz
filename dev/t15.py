# ليلة الديرة: chairs change hands. الأرشيف: trophies against a friend
from playwright.sync_api import sync_playwright
import json,urllib.request,urllib.parse
U='http://localhost:8200/';ERR=[]
FONT=open('t13.py').read().split('FONT="""')[1].split('"""')[0]
def val(p): return json.loads(urllib.request.urlopen(U+'__val?'+urllib.parse.quote(p)).read())
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);P=[]
    for i in range(4):
        g=b.new_context(viewport={'width':390,'height':780}).new_page();g.add_init_script(FONT);g.on('pageerror',lambda e:ERR.append(str(e)[:300]));g.on('console',lambda m:m.type=='error' and 'ERR_FAILED' not in m.text and '404' not in m.text and ERR.append(m.text[:200]));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+f'?as=u{i+1}');g.wait_for_selector('.onc');P.append(g)
    A,B,C,D=P
    A.evaluate("S.dft=6;A.gdrm('',document.createElement('button'))");A.wait_for_function("RM.data()&&S.scr==='room'");c=A.evaluate("RM.code()")
    for g in(B,C): g.evaluate("c=>RM.join(c)",c);g.wait_for_function("RM.data()")
    A.wait_for_timeout(400);A.screenshot(path='shots/d_room.png',full_page=True);A.click('[data-a=start]')
    for g in(A,B,C): g.wait_for_function("DU.W")
    print('3 people + bots',A.evaluate("[DU.W.ord.length,DU.W.bots]"))
    def on(n=1): A.evaluate("n=>{while(n--){DR.end(DU.F)}DU._c()}",n);A.wait_for_timeout(250)
    for i in range(12):
        if A.evaluate("DU.F.ph")=='play':break
        on()
    ch=A.evaluate("DU.F.pl.u2.ch");tr=A.evaluate("DU.F.pl.u2.tr.map(t=>t.t).join('')");tr3=A.evaluate("DU.F.pl.u3.tr.map(t=>t.t).join('')")
    # leaves by himself
    B.evaluate("RM.leave()");A.wait_for_function("!DU.F.pl.u2",timeout=9000);b2=A.evaluate("DU.F.lv.u2");print('left, bot sits with the same cards',A.evaluate("b=>[DU.F.pl[b].n,DU.F.pl[b].ch,DU.F.pl[b].tr.map(t=>t.t).join('')]",b2),[ch,tr],'old slice gone',val(f'dira/{c}/p/u2'))
    # kicked
    A.evaluate("A.rkick('u3',{dataset:{ok:1}})");A.wait_for_function("!DU.F.pl.u3",timeout=9000);print('kicked',A.evaluate("[DU.F.ord.length,DU.W.bots]"),C.evaluate("[RM.on(),S.scr]"))
    # a newcomer asks for a chair, and sits in the daytime
    D.evaluate("c=>RM.join(c)",c);D.wait_for_function("DU.W");D.wait_for_timeout(300);D.screenshot(path='shots/d_watch.png');D.click('[data-a=dsit]');D.wait_for_timeout(200)
    for i in range(30):
        if A.evaluate("!!DU.F.pl.u4"):break
        A.wait_for_timeout(500)
    D.wait_for_function("DU.W.pl.u4&&DU.M",timeout=9000);D.wait_for_timeout(600);D.screenshot(path='shots/d_in.png');print('newcomer in',D.evaluate("[DU.W.pl.u4.n,DU.M.hand.length,DU.M.tr.length]"),A.evaluate("DU.F.lg.filter(l=>l.k==='seat').map(l=>l.t)"))
    # the one who left comes back to his own chair
    B.evaluate("c=>RM.join(c)",c);A.wait_for_function("!!DU.F.pl.u2",timeout=9000);B.wait_for_function("DU.W&&DU.W.pl.u2&&DU.M",timeout=9000);print('back in his chair',A.evaluate("[DU.F.pl.u2.ch,DU.F.pl.u2.n]"),B.evaluate("DU.M.tr.length"))
    print('game still runs',A.evaluate("(()=>{let n=0;const F=JSON.parse(JSON.stringify(DU.F));while(!F.win&&n++<6000){const w=DR.wait(F);if(!w.length||DR.AUTO.has(F.ph)||DR.HOLD.has(F.ph))DR.end(F);else w.forEach(u=>{if(DR.wait(F).includes(u)){const e=DR.act(F,u,DR.bot(F,u));if(e)DR.end(F)}})}return[F.win,n]})()"))
    # the head leaves too
    A.evaluate("RM.leave()");g=None
    for i in range(40):
        g=next((x for x in(B,D) if x.evaluate("RM.on()&&RM.host()&&!!DU.F")),None)
        if g and not g.evaluate("!!DU.F.pl.u1"):break
        B.wait_for_timeout(300)
    print('head left, bot sits for him',g and g.evaluate("[!!DU.F.pl.u1,DU.F.lg.at(-1).t]"))
    for x in(B,D): x.evaluate("RM.leave()")
    A.wait_for_timeout(500)
    # الأرشيف against a friend: five kinds of right answers and a win
    A.evaluate("S.arn=3;S.art=0;S.arw=0;S.ars='u1';A.nav('garch')");A.evaluate("A.gset('gam,man')");A.wait_for_timeout(200);A.screenshot(path='shots/d_garch.png',full_page=True);A.click('[data-a=gvs][data-v=u2]');A.wait_for_function("RM.data()&&S.scr==='room'");B.wait_for_selector('#inv_ [data-a=invyes]');B.click('#inv_ [data-a=invyes]');A.wait_for_function("RM.mem().length===2");A.wait_for_timeout(300);A.click('[data-a=start]');A.wait_for_function("AU.W")
    for i in range(3):
        A.wait_for_function("AU.W.ph==='wait'");t=A.evaluate("AU.W.turn");g=A if t=='u1' else B;g.wait_for_function("t=>AU.W.ph==='wait'&&AU.W.turn===t",arg=t);g.evaluate("AU.X.ago()");g.wait_for_function("AU.W.ph==='ask'");
        if g is B: B.locator('.asl.my').first.click();A.wait_for_function("AU.W.ph==='ask'&&AU.W.turn==='u1'")
        A.click('[data-a=aan]');A.evaluate("(()=>{const F=AU.F,v=ARC.val(ARC.D.K[F.k],F.sl[F.tg]);window.__v=ARC.D.P[v];document.getElementById('aqi').value=window.__v;document.getElementById('aqi').oninput()})()");A.evaluate("(()=>{const F=AU.F,v=ARC.val(ARC.D.K[F.k],F.sl[F.tg]);document.querySelector('.aql [data-i=\"'+v+'\"]').click()})()")
        if i==0:A.click('.adb')
        A.click('#arq .go');A.wait_for_function("AU.W.ph==='rev'");A.wait_for_timeout(300)
        if i==0:A.screenshot(path='shots/d_rev.png',full_page=True);B.click('[data-a=arep]')
        A.click('[data-a=aok]')
    A.wait_for_function("AU.W.ph==='over'");A.wait_for_timeout(900);print('archive counts',val('ext/u1'),val('an/u1/ar'),'| loser',val('ext/u2'),val('an/u2/ar'));print('report',val('rep'));print('new trophies',A.evaluate("ALLT.filter(t=>t.gm==='a'&&got(all_(N.me.n),t)).map(t=>t.n)"))
    A.evaluate("RM.leave()");A.wait_for_timeout(300);A.evaluate("A.nav('prof')");A.wait_for_timeout(500);A.screenshot(path='shots/d_prof.png',full_page=True);A.evaluate("A.nav('rep')");A.wait_for_timeout(600);print(A.evaluate("document.querySelector('.rpt').textContent.split('==')[2]"),A.evaluate("REP.length"))
    print('denied',json.loads(urllib.request.urlopen(U+'__log').read())[-8:],ERR)

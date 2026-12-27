# عشرة على عشرة, friends, the new profile and the back button
from playwright.sync_api import sync_playwright
import json,urllib.request,urllib.parse
U='http://localhost:8200/';ERR=[];FONT=open('t13.py').read().split('FONT="""')[1].split('"""')[0]
def val(p): return json.loads(urllib.request.urlopen(U+'__val?'+urllib.parse.quote(p)).read())
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);P=[]
    def user(i,**k):
        g=b.new_context(viewport={'width':390,'height':780},**k).new_page();g.add_init_script(FONT);g.on('pageerror',lambda e:ERR.append(str(e)[:300]));g.on('console',lambda m:m.type=='error' and 'ERR_FAILED' not in m.text and '404' not in m.text and ERR.append(m.text[:200]));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+f'?as=u{i}');g.wait_for_selector('.onc');return g
    P=[user(i) for i in(1,2,3)];A,B,C=P;sh=lambda g,n,f=True:(g.wait_for_timeout(300),g.screenshot(path=f'shots/t_{n}.png',full_page=f))
    # who sees whom: the owner is everybody's friend, the others are strangers
    A.wait_for_timeout(500);print('online: owner',A.evaluate("online().map(x=>x.n)"),'| friend',B.evaluate("online().map(x=>x.n)"));sh(A,'home')
    B.evaluate("A.pf('سعود_9')");print('stranger',B.locator('.nfr').count(),B.locator('[data-a=cmp]').count());sh(B,'stranger');B.click('.nfr [data-a=fadd]');C.wait_for_timeout(500);print('request',C.evaluate("reqL().map(x=>x.n)"),C.locator('.nbd').count());C.evaluate("A.nav('prof')");C.click('[data-a=ptab][data-v=f]');sh(C,'friends');C.click('[data-a=fyes]');C.wait_for_timeout(500)
    print('friends now',B.evaluate("frL().map(x=>x.n)"),C.evaluate("frL().map(x=>x.n)"),'request gone',val('frq'),'online',B.evaluate("online().length"))
    C.fill('#frs','عبد');C.wait_for_timeout(150);print('search',C.inner_text('#frr').split());C.evaluate("A.pf('محمد')");C.click('[data-a=foff]');C.click('[data-a=foff]');C.wait_for_timeout(500);print('took the owner off',C.evaluate("isFn('محمد')"),A.evaluate("isFn('سعود_9')"),val('fr'))
    # play
    A.evaluate("A.nav('gten')");sh(A,'page');A.click('.tqk');A.wait_for_timeout(420);sh(A,'boot',False);A.wait_for_function("!document.querySelector('.tpad.wt')")
    for i in range(10):
        A.wait_for_function("k=>S.tn_.k===k&&!document.querySelector('.tpad.wt')",arg=i);s=A.evaluate("DATA[S.tn_.ids[S.tn_.k]].s")
        A.evaluate("v=>TN10.val(v)",[s,s,s,s-2,s+1,s-7,s-12,s-30,s,s-4][i]);A.wait_for_timeout(90)
        if i==0: sh(A,'play',False);print('answer or time on the page',A.evaluate("[document.querySelector('#app').innerText.includes('ثانية'),document.querySelector('#app').innerHTML.includes('data-s')]"),'fits',A.evaluate("document.documentElement.scrollHeight-innerHeight"))
        A.click('#tok')
        if i==1: A.wait_for_timeout(230);A.screenshot(path='shots/t_stamp.png');A.wait_for_timeout(330);A.screenshot(path='shots/t_slide.png')
        if i==3: A.reload();A.wait_for_selector('#tok');A.wait_for_timeout(300);print('reload keeps place',A.evaluate("[S.scr,S.tn_.k]"))
    A.wait_for_function("S.scr==='tres'");A.wait_for_timeout(3600);sh(A,'result');print('result',A.inner_text('#tsn_'),val('ten/u1'),val('ext/u1'),val('an/u1/tn')[:330]);print('new trophies',A.evaluate("ALLT.filter(t=>t.gm==='t'&&got(all_(N.me.n),t)).map(t=>t.n)"))
    # back goes to exactly where it was
    A.click('.pgh .bkb');A.wait_for_timeout(300);sh(A,'board');print('back from result',A.evaluate("S.scr"));A.click('.lk_[data-v="t,محمد"]');A.wait_for_timeout(400);sh(A,'pgm_t');r=[A.evaluate("S.scr")]
    A.click('.pgw');A.wait_for_timeout(200);r.append(A.evaluate("S.scr"));A.click('.bkb');A.wait_for_timeout(150);r.append(A.evaluate("S.scr"));A.click('.bkb');A.wait_for_timeout(150);r.append(A.evaluate("S.scr"));A.click('.bkb');A.wait_for_timeout(150);r.append(A.evaluate("S.scr"));print('trail',r)
    A.evaluate("A.nav('prof')");A.evaluate("A.trof('محمد')");A.evaluate("scrollTo(0,900)");A.evaluate("A.pf('عبدالله')");A.wait_for_timeout(150);A.evaluate("history.back()");A.wait_for_timeout(300);print('phone back gesture',A.evaluate("[S.scr,scrollY]"));A.evaluate("history.back()");A.wait_for_timeout(300);print('again',A.evaluate("S.scr"))
    # leaving in the middle
    B.evaluate("A.nav('gten')");B.click('.tqk');B.wait_for_function("!document.querySelector('.tpad.wt')");B.click('#tok');B.wait_for_function("S.tn_.k===1&&!document.querySelector('.tpad.wt')");B.click('.bkb');print('asks first',B.inner_text('.bkb'));B.click('.bkb');B.wait_for_timeout(400);print('left',B.evaluate("S.scr"),val('an/u2/tn'))
    A.evaluate("N.set('ashz/u1',{n:N.me.n,best:14,runs:97,wins:0,sw:0})");A.wait_for_timeout(300);A.evaluate("A.nav('prof')");sh(A,'prof');A.evaluate("A.pgm('z,محمد')");sh(A,'pgm_z');B.evaluate("A.pf('محمد')");sh(B,'friend')
    A.evaluate("A.nav('rep')");A.wait_for_timeout(500);print(A.evaluate("document.querySelector('.rpt').textContent.split('== عشرة')[1].split('== اللاع')[0]"))
    # thrown out by the owner, and back in
    A.evaluate("A.mban('u2',{dataset:{ok:1}})");B.wait_for_function("document.body.innerText.includes('ما تقدر تدخل')",timeout=9000);print('thrown out');A.evaluate("A.mban('u2',{dataset:{ok:1}})");A.wait_for_timeout(300);B.goto(U+'?as=u2');B.wait_for_selector('#nav button');print('back in, record kept',val('users/u2')['n'])
    A.set_viewport_size({'width':1280,'height':800})
    for k in['home','gten','prof']: A.evaluate(f"A.nav('{k}')");A.wait_for_timeout(300);sh(A,'pc_'+k,False)
    A.set_viewport_size({'width':360,'height':640});A.evaluate("A.tgo()");A.wait_for_function("!document.querySelector('.tpad.wt')");sh(A,'small',False);print('small overflow',A.evaluate("[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight-innerHeight]"))
    print('denied',json.loads(urllib.request.urlopen(U+'__log').read())[-8:],[g.evaluate("/undefined|NaN/.test(document.body.innerText)") for g in P],ERR)

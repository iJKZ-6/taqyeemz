# the new menu, records, تروفي, profile, analysis, comparison, mods in a room, and the update screen
from playwright.sync_api import sync_playwright
import json,sys,urllib.request
U='http://localhost:8200/';ERR=[]
src=open('t13.py').read();FONT=src.split('FONT="""')[1].split('"""')[0]
def val(p): return json.loads(urllib.request.urlopen(U+'__val?'+urllib.parse.quote(p)).read())
import urllib.parse
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);P=[]
    for i in range(3):
        g=b.new_context(viewport={'width':390,'height':780}).new_page();g.add_init_script(FONT);g.on('pageerror',lambda e:ERR.append(str(e)[:300]));g.on('console',lambda m:m.type=='error' and 'ERR_FAILED' not in m.text and '404' not in m.text and ERR.append(m.text[:200]));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+f'?as=u{i+1}');g.wait_for_selector('.onc');P.append(g)
    A,B,C=P;sh=lambda g,n,f=True:(g.wait_for_timeout(250),g.screenshot(path=f'shots/s_{n}.png',full_page=f))
    A.wait_for_timeout(600);sh(A,"home");print('nav',A.locator('#nav button').all_inner_texts())
    for k in ['garch','gdira','grate','gone','hall']: A.evaluate(f"A.nav('{k}')");sh(A,k)
    # climb: right answers with a known pace, then a wrong one
    def climb(g,n,sh_=False,quit=False):
        g.evaluate(f"S.xsh={'true' if sh_ else 'false'};A.axgo()")
        for i in range(n+(0 if quit else 1)):
            g.wait_for_function("S.scr==='ax'&&S.X.pick==null");g.wait_for_timeout(320)
            g.evaluate("w=>{const X=S.X,g=X.cur.map(i=>DATA[i]),h=g[0].s>g[1].s?0:1;A.axp(w?h:1-h);evT.forEach(clearTimeout);axNext()}",i<n)
            if g.evaluate("S.scr")=='axs' and i<n: g.evaluate("A.axcont()")
        if quit: g.evaluate("(()=>{const b=document.querySelector('[data-a=axquit]');A.axquit('',b);A.axquit('',b)})()")
        g.wait_for_timeout(300)
    print('base',val('ext/u1'));climb(A,3);climb(A,12);climb(A,0);climb(A,2,quit=True);climb(B,5)
    print('counted',val('ext/u1'),'summary',val('an/u1/ax')[:600]);A.wait_for_selector('.trp',timeout=9000);sh(A,'popup',False)
    print('no clock on screen',A.evaluate("document.body.innerText.includes('ثانية')"))
    A.evaluate("A.axhome()");A.wait_for_timeout(500);sh(A,'hall2');A.evaluate("A.nav('tro')");sh(A,'tro');A.click('.tgc[data-v=z]');A.click('.tq_.hv_');A.click('[data-a=trw]');A.keyboard.press('Escape');A.wait_for_timeout(300);print('stays in trophies',A.evaluate("S.scr"),val('pro/u1'))
    A.evaluate("A.nav('sets')");A.wait_for_timeout(500);sh(A,'prof');A.click('[data-a=wti][data-v=new]');A.wait_for_timeout(300);print('title',val('pro/u1/ti'),B.evaluate("tit('محمد')"),'only reached',A.locator('[data-a=wti]').all_inner_texts())
    A.evaluate("A.cmp('عبدالله')");A.wait_for_timeout(500);sh(A,'cmp');A.evaluate("A.nav('rep')");A.wait_for_timeout(500);sh(A,'rep');print('report private',B.evaluate("(A.nav('rep'),document.body.innerText.includes('لصاحب الموقع بس'))"))
    B.evaluate("A.pf('محمد')");B.wait_for_timeout(500);sh(B,'prof_other');B.evaluate("A.trof('محمد')");sh(B,'tro_other')
    # attempts trophy from old runs
    C.evaluate("N.set('ashz/u3',{n:N.me.n,best:11,runs:205,wins:0,sw:0})");C.wait_for_timeout(300);C.evaluate("N.get('ext/u3').then(x=>x)");C.reload();C.wait_for_selector('.onc');C.wait_for_timeout(900);print('old runs',val('ext/u3'),'has',C.evaluate("ALLT.filter(t=>got(all_(N.me.n),t)).map(t=>t.n)"));sh(C,'popup2',False)
    # room and mods
    A.evaluate("A.nav('home')");A.evaluate("A.grrm('',document.createElement('button'))");A.wait_for_function("RM.data()&&S.scr==='room'");B.evaluate("c=>RM.join(c)",A.evaluate("RM.code()"));B.wait_for_function("RM.data()");A.wait_for_timeout(300)
    A.locator('.rmd summary').click();A.click('[data-v="m_spy,0"]');A.wait_for_timeout(150);A.click('[data-v="m_dbl,2"]');A.wait_for_timeout(300);print('mods',A.evaluate("[S.mods.spy,S.mods.dbl,document.querySelector('.rmd').open]"),'friend sees',B.locator('.mdl span').all_inner_texts());sh(A,'room');sh(B,'roomB')
    A.click('[data-a=start]');A.wait_for_function("S.scr==='rcat'||S.scr==='cat'");print('limits in game',A.evaluate("S.G.lim"));A.evaluate("RM.leave()");B.evaluate("RM.leave()");A.wait_for_timeout(600)
    # update screen
    A.evaluate("A.nav('home')");A.evaluate("UP._t('zzz')");sh(A,'upd',False);A.evaluate("document.getElementById('upd').remove()")
    B.evaluate("A.nav('home')");B.evaluate("S.xsh=false;A.axgo()");B.evaluate("UP._t('zzz')");print('not in the middle of a climb',B.locator('#upd').count());B.evaluate("(()=>{const b=document.querySelector('[data-a=axquit]');A.axquit('',b);A.axquit('',b)})()");B.wait_for_timeout(200);print('after it ends',B.locator('#upd').count());B.click('#upd .go');B.wait_for_selector('.onc,.axs');print('reloaded',B.url)
    A.set_viewport_size({'width':1280,'height':800})
    for k in ['home','hall','tro','prof']: A.evaluate(f"A.nav('{k}')");A.wait_for_timeout(300);sh(A,'pc_'+k,False)
    print('denied',[x for x in json.loads(urllib.request.urlopen(U+'__log').read())][-8:],'undefined',[g.evaluate("/undefined|NaN/.test(document.body.innerText)") for g in P],ERR)

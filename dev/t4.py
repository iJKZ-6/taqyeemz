import json,urllib.request
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';ERR=[]
get=lambda p:json.loads(urllib.request.urlopen(U+'__val?'+p).read())
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def op(u,w,h):
        c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce');g=c.new_page();g.on('pageerror',lambda e:ERR.append((u,str(e))));g.goto(U+'?as='+u);g.wait_for_selector('#nav button');g.wait_for_timeout(500);return g
    g=op('u2',390,844);t=lambda path,v:g.evaluate("([p,v])=>N.set(p,v).then(()=>'ok').catch(()=>'refused')",[path,v])
    g.evaluate("RM.on()&&RM.leave()");g.wait_for_timeout(200)
    g.evaluate("xput({...xget(N.me.n),best:21,runs:30});earn(()=>({sb:21,sr:12,nb:3,nr:2}))");g.wait_for_timeout(100)
    print('lower best',t('ashz/u2',{'n':'عبدالله','best':1,'runs':1,'wins':0,'sw':0}),'| delete',t('ashz/u2',None),t('pro/u2',None),t('pro/u2/sb',None),t('pro/u2/sb',4),'| backup by member',t('backup/x',{'a':1}))
    print('iron',t('pro/u2/bg','iron'),'flag',t('pro/u2/bg','flag'),'steel',t('pro/u2/bg','steel'),'ember',t('pro/u2/bg','ember'),'wood',t('pro/u2/fr','wood'),'ironfr',t('pro/u2/fr','iron'),'shd',t('pro/u2/b1','shd'),'unequip',t('pro/u2/b1',None))
    g.evaluate("wear('b1','shd')");g.evaluate("A.nav('prof')");g.wait_for_timeout(300);g.screenshot(path='shots/s_m.png',full_page=True)
    a=op('u1',1366,800);a.wait_for_timeout(500);k=get('backup');print('backup',list(k), list(json.loads(list(k.values())[0]['data'])));a.reload();a.wait_for_timeout(700);print(len(get('backup')))
    a.evaluate("A.pf('عبدالله')");a.wait_for_timeout(300);a.screenshot(path='shots/s_pc.png',full_page=True);a.evaluate("A.gtab('fr')");a.wait_for_timeout(200);a.screenshot(path='shots/s_fr.png',full_page=True)
    print(ERR)

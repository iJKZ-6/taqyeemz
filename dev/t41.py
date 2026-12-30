# ظلّك inside the site: the tile, in and out, the back button, progress in the account
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    def dev(c,u):
        g=c.new_page();g.on('pageerror',lambda e:E.append(u+' '+str(e)[:300]));g.goto(U+'?as='+u);g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1300);g.evaluate("(()=>{const e=document.querySelector('#news .go');e&&e.click()})()");g.wait_for_timeout(500);return g
    fr=lambda g:[f for f in g.frames if '/dhil/' in f.url][0]
    c=b.new_context(viewport={'width':390,'height':780});g=dev(c,'u1');print('tile',g.locator('.gmw').count(),g.locator('.gmw em').count());g.click('.gdh');g.wait_for_selector('#dhf');g.wait_for_timeout(2500);f=fr(g);f.click('[data-v=road]');g.go_back();g.wait_for_timeout(500);print('back in menu',g.locator('#dhf').count(),f.locator('#hb h1').count())
    f.click('[data-v=who]');f.click('[data-c=b]');f.click('[data-v=main]');f.click('[data-v=free]');f.click('[data-l="2"]');f.click('#gf');g.wait_for_timeout(500);g.go_back();g.wait_for_timeout(400);print('in match stays',g.locator('#dhf').count(),f.evaluate("!!DH.M"),f.inner_text('#tst'));f.click('#bq');f.click('[data-x]');g.wait_for_timeout(2200);print('left',g.locator('#dhf').count(),g.evaluate("[S.scr,document.documentElement.className]"));print('acc',g.evaluate("N.get('me/'+N.uid+'/dhil')"))
    c2=b.new_context(viewport={'width':1366,'height':680});h=dev(c2,'u1');h.click('.gdh');h.wait_for_selector('#dhf');h.wait_for_timeout(2500);print('other phone, same account',h.evaluate("[DHIL.saved().me,DHIL.saved().lvl]"));h.go_back();h.wait_for_timeout(400);print('back leaves',h.locator('#dhf').count())
    k=dev(c,'u3');k.click('.gdh');k.wait_for_selector('#dhf');k.wait_for_timeout(2000);print('other account, same phone',k.evaluate("JSON.stringify(DHIL.saved())"));print('errors',E)

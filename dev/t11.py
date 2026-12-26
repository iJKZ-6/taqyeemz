# the update notice: once per account, on every device, never inside a room
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def dev(u,w=390,h=780,hash=''):
        g=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce').new_page();g.on('pageerror',lambda e:E.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as='+u+hash);g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1900);return g
    for u in ('u1','u2','u3','u4'):
        z=dev(u);z.evaluate("N.set('me/'+N.uid+'/news',null)");z.wait_for_timeout(150);z.close()
    n=lambda g:g.locator('#news').count()
    a=dev('u1');a.evaluate("N.set('me/u1/news',null)");a.evaluate("localStorage.clear()");a.reload();a.wait_for_selector('#news');a.screenshot(path='shots/n1.png');print('first visit',n(a),a.evaluate("document.activeElement.textContent"))
    a.evaluate("draw()");print('still there after a redraw',n(a));a.click('#news .go');a.wait_for_timeout(300);print('after حسناً',n(a));a.reload();a.wait_for_timeout(2200);print("second visit",n(a))
    c=dev('u1',1366,768);print('same account, other device',n(c))
    d=dev('u2');print('another account',n(d));d.screenshot(path='shots/n2.png')
    e=dev('u3',1366,768);print('pc',n(e));e.screenshot(path='shots/n3.png');e.keyboard.press('Escape');print('escape',n(e))
    a.evaluate("RM.create()");a.wait_for_selector('.codeb');code=a.inner_text('.codeb b');f=dev('u4',hash='#room-'+code);f.wait_for_selector('.codeb');print('opened from a room link',n(f));f.evaluate("RM.leave()");f.wait_for_timeout(700);f.evaluate("A.nav('home')");f.wait_for_timeout(1700);print("later, back home",n(f))
    f.click('#news .go');f.evaluate("A.news()");f.wait_for_timeout(200);f.screenshot(path='shots/n4.png');print('list on demand',n(f))
    s=dev('u2',320,568);s.screenshot(path='shots/n5.png');print('small phone button visible',s.evaluate("(()=>{const r=document.querySelector('#news .go').getBoundingClientRect();return r.bottom<=innerHeight})()"),E)

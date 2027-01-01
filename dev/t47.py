# the door: inside an app it hands over the link, in a browser the google button waits for its window and then wakes
from playwright.sync_api import sync_playwright
import sys
sys.path.insert(0,'/home/claude/dhil6')
from v import css
I='Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) ';IP='Mozilla/5.0 (iPad; CPU OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) '
UA={'tiktok ipad':(IP+'Mobile/15E148 musical_ly_38.0 BytedanceWebview/d8a21c6',1),'snap':(I+'Version/18.5 Mobile/15E148 Safari/604.1 Snapchat/13.0',1),'insta':(I+'Mobile/22F76 Instagram 380.0',1),'android webview':('Mozilla/5.0 (Linux; Android 14; SM-S921B; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/130.0 Mobile Safari/537.36',1),'safari':(I+'Version/18.5 Mobile/15E148 Safari/604.1',0),'safari ipad':('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15',0),'chrome iphone':(I+'CriOS/130.0 Mobile/15E148 Safari/604.1',0),'samsung':('Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36',0),'pc':('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',0)}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
    for k,(u,w) in UA.items():
        g=b.new_context(viewport={'width':390,'height':780},user_agent=u,has_touch=True,permissions=['clipboard-read','clipboard-write']).new_page();g.on('pageerror',lambda e:E.append(k+str(e)[:200]));g.route('**/fonts.g*/**',lambda r:r.fulfill(body=css,content_type='text/css'));g.goto('http://localhost:8200/');g.wait_for_selector('.gb h2');g.wait_for_timeout(600)
        a=g.locator('[data-a=gcopy]').count();print(k,'OK' if a==w else 'WRONG',end=' ')
        if a:
            if k[0]=='t':g.screenshot(path='/tmp/door.png')
            g.click('[data-a=gcopy]');g.wait_for_timeout(200);print(g.evaluate("navigator.clipboard.readText()"),g.inner_text('[data-a=gcopy]'));g.click('[data-a=ghere]')
        print(g.inner_text('.gg'),g.is_enabled('.gg'))
    print('errors',E)
    g.evaluate("(()=>{N.warm=false;gate()})()");print('cold',g.inner_text('.gg'),g.is_enabled('.gg'));g.evaluate("N.warm=true;gate()");g.click('.gg');g.wait_for_selector('#nav button',state='attached',timeout=9000);print('signed in',g.evaluate('N.state'))

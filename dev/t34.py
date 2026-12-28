from playwright.sync_api import sync_playwright
U='http://localhost:8200/';E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for t,w,h in(('p',390,780),('l',844,390),('d',1280,800)):
        g=b.new_context(viewport={'width':w,'height':h}).new_page();g.on('pageerror',lambda e:E.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as=u1');g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1200);g.evaluate("(()=>{const e=document.querySelector('#news .go');e&&e.click()})()");g.evaluate("A.nav('graya')");g.click('[data-a=rygo]');g.wait_for_timeout(2500);f=[f for f in g.frames if '/raya/' in f.url][0]
        f.click('[data-a=arm][data-v=a]');f.click('[data-a=op][data-v=jabi]');g.wait_for_timeout(500);g.screenshot(path=f'shots/x_{t}1.png');f.click('[data-a=watch]');g.wait_for_timeout(400);g.screenshot(path=f'shots/x_{t}2.png')
    print(E)
from PIL import Image
I=[Image.open(f'shots/x_{x}.png').convert('RGB') for x in('p1','p2','l1','l2')];W=Image.new('RGB',(390*2+16+844,790))
W.paste(I[0],(0,0));W.paste(I[1],(398,0));W.paste(I[2],(796,0));W.paste(I[3],(796,398));W.save('shots/A.png')

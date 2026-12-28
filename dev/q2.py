from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);
    def dev(u):
        g=b.new_context(viewport={'width':390,'height':780}).new_page();g.on('pageerror',lambda e:print('ERR',e.message,e.stack[:500]));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto('http://localhost:8200/?as='+u);g.wait_for_timeout(2500);return g
    c=dev('u2');g=dev('u1');g.evaluate("A.nav('graya')");g.wait_for_timeout(2500);f=[f for f in g.frames if '/raya/' in f.url][0];f.click('[data-a=foe]');g.wait_for_timeout(300);print(f.evaluate("[scr]"));g.screenshot(path='shots/q.png')

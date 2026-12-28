from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':390,'height':780});g.on('pageerror',lambda e:print('ERR',e.message,e.stack[:300]));g.goto('file:///home/claude/raya/index.html');g.wait_for_selector('.mn');g.click('[data-a=foe]');g.wait_for_timeout(300);print(g.evaluate("[scr,A.foe.toString().slice(0,60)]"))

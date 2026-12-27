import sys
from playwright.sync_api import sync_playwright
N=['محمد','عبدالله','سعود_9','Faisal']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for i in range(4):
        g=b.new_context().new_page();g.route('**/fonts.g*/**',lambda r:r.abort());g.goto('http://localhost:8200/');g.evaluate(f"sessionStorage.setItem('next','u{i+1}')");g.wait_for_selector('.gg');g.click('.gg');g.wait_for_selector('#gi');g.fill('#gi','shella');g.click('button[type=submit]');g.wait_for_selector('form[data-k=name]');g.fill('#gi',N[i]);g.click('button[type=submit]');g.wait_for_selector('.onc');g.evaluate("N.set('me/'+N.uid+'/news',999)")

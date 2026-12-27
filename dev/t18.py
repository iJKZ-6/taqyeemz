# the update screen the real way: the site changes on the server while the page stays open
from playwright.sync_api import sync_playwright
import re,time,urllib.request
U='http://localhost:8200/';cur={'v':'aaaa1111','ok':True};ERR=[];hits=[]
def V(v): urllib.request.urlopen(U+'__v?'+v).read()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':390,'height':780});g=c.new_page();g.on('pageerror',lambda e:ERR.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort())
    V('aaaa1111');g.goto(U+'?as=u1');g.wait_for_selector('.onc');g.wait_for_timeout(600);g.evaluate("document.querySelectorAll('#news').forEach(e=>e.remove())")
    g.click('#mnb');g.click('#mnu [data-a=upck]');g.wait_for_timeout(700);print('same version:',g.inner_text('#toast'),g.locator('#upd').count())
    V('down')
    # back from another app with the network still asleep
    g.evaluate("(()=>{const o=Date.now;Date.now=()=>o()+40000;document.dispatchEvent(new Event('visibilitychange'))})()");g.wait_for_timeout(1500);print('network asleep, screens:',g.locator('#upd').count());V('bbbb2222');t=time.time();g.wait_for_selector('#upd',timeout=15000);print("shown by itself after %.1f s"%(time.time()-t));g.screenshot(path='shots/u_real.png')
    g.click('#upd .go');g.wait_for_selector('.onc');g.wait_for_timeout(1200);print('now on',g.evaluate("[...document.scripts].map(s=>s.src).find(s=>/site.js/.test(s))"),'asks again?',g.locator('#upd').count());g.evaluate("document.querySelectorAll('#news').forEach(e=>e.remove())")
    # nothing in the middle of a climb, then at once when it is over
    V('cccc3333');g.evaluate("S.xsh=false;A.axgo()");g.evaluate("UP.look(1)");g.wait_for_timeout(700);print('while climbing',g.locator('#upd').count());g.evaluate("A.axhome()");g.wait_for_timeout(500);print('after',g.locator('#upd').count(),ERR)

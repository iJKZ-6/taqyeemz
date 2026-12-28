# the notes on the site: from the page, from inside the game, and the owner's page
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def dev(u,w=390,h=780):
        g=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce').new_page();g.on('pageerror',lambda e:E.append(u+' '+str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as='+u);g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1500);return g
    a=dev('u2');a.evaluate("NW.all()");a.wait_for_timeout(400);a.screenshot(path='shots/n_news.png');a.click('#news .go')
    a.click('#mnb');a.wait_for_timeout(400);a.screenshot(path='shots/n_menu.png');a.click('.mnp [data-v=note]');a.wait_for_timeout(300);a.click('[data-a=ntg][data-v=di]');a.click('[data-a=nti] >> nth=1');a.fill('#ntx','تعطل دور لاعب لما طلع من الروم');a.click('[data-a=ntv] >> nth=1');a.screenshot(path='shots/n_form.png',full_page=True);a.click('#ntsd');a.wait_for_timeout(700);a.screenshot(path='shots/n_sent.png',full_page=True)
    a.click('[data-a=ntg][data-v=ry]');a.wait_for_selector('#ryf');a.wait_for_timeout(3000);f=[x for x in a.frames if '/raya/' in x.url][0];a.screenshot(path='shots/n_ry.png')
    f.click('[data-a=ntt][data-v=card]');f.click('[data-a=naf][data-v=e]');f.click('.npk [data-v=e_pir]');f.click('[data-a=ni][data-v=bug]');f.fill('#nx','أحرق نفسه مع الساحرات');f.click('[data-a=nsd]');a.wait_for_timeout(700);a.screenshot(path='shots/n_ry2.png');f.click('.nt2 [data-a=nt]');f.click('[data-a=nmy]');a.wait_for_timeout(700);a.screenshot(path='shots/n_ry3.png')
    o=dev('u1');print('owner',o.evaluate("N.owner"),'new',o.evaluate("NTS.nw"));o.click('#mnb');o.wait_for_timeout(400);o.screenshot(path='shots/n_omenu.png');o.click('.mnp [data-v=nbox]');o.wait_for_timeout(400);o.click('[data-a=nbs] >> nth=2');o.wait_for_timeout(400)
    i=o.locator('.nirw input').first;i.fill('بنعدلها بالتحديث الجاي');o.locator('[data-a=nbr]').first.click();o.wait_for_timeout(500);o.screenshot(path='shots/n_box.png',full_page=True)
    f.click('.dg [data-a=nt]');f.click('.nt_ [data-a=nmy]');a.wait_for_timeout(700);print(f.inner_text('.nls'));print('mem',a.evaluate("RAYA.mem().length"),E,o.evaluate("fetch('/__log').then(r=>r.text())"))
    # a kept match against the baron teaches him
    f.evaluate("(async()=>{close_();const G0=GW.mk(['a','e'],0,[null,null],[null,null]);G=G0;LOG.start();LOG.c.m=[[0,1,'x_dec',-1,0,0,0,9,9,-1],[0,1,'a_grd',0,0,0,0,9,9,-1],[0,1,'a_grd',0,0,0,0,9,9,-1]];G.res=[[1,2,1]];LOG.end(1)})()");a.wait_for_timeout(900);print('learned',a.evaluate("JSON.stringify(RAYA.mem())"),a.evaluate("N.get('ray').then(v=>/mm/.test(JSON.stringify(v)))"))

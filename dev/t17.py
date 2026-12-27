# twelve players: every page that lists names must stay readable
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';FONT=open('t13.py').read().split('FONT="""')[1].split('"""')[0];ERR=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    g=b.new_context(viewport={'width':390,'height':780}).new_page();g.add_init_script(FONT);g.on('pageerror',lambda e:ERR.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as=u1');g.wait_for_selector('.onc');g.wait_for_timeout(500)
    g.evaluate("""()=>{'طلال Kerneny ysf All dmr فياه Mo1 Qznl ابوطعه نايف ashz abdulrahman_99'.split(' ').forEach((n,i)=>{USERS['x'+i]={n};UID.set(n,'x'+i);PRES['x'+i]={on:true};XP.set(n,{n,best:12+i,runs:20+i,wins:n==='ashz'?1:0,sw:0,first:n==='ashz'?1e12:0});PRO.set('x'+i,{nr:9,nb:i+2,w:11,x:12,g:22,sb:15})});XP.set(N.me.n,{n:N.me.n,best:30,runs:99,wins:1,sw:1});PRO.set('u1',{nr:9,nb:30,w:11,x:12,g:22,sb:15})}""")
    for k,j in(('cmp0',"A.cmp('')"),('cmp1',"A.cmp('ابوطعه')"),('prof',"A.nav('prof')"),('home',"A.nav('home')"),('hall',"A.nav('hall')"),('garch',"S.gam='man';A.nav('garch')")):
        g.evaluate(j);g.wait_for_timeout(300);g.add_style_tag(content='#nav{position:static!important}.trp,#news{display:none!important}');g.screenshot(path=f'shots/n_{k}.png',full_page=True)
        print(k,'cut or squeezed',g.evaluate("[...document.querySelectorAll('#app button')].filter(b=>b.scrollWidth>b.clientWidth+2||b.clientWidth<40).map(b=>b.textContent.slice(0,20))"),'overflow',g.evaluate("document.documentElement.scrollWidth-innerWidth"))
    print(ERR)

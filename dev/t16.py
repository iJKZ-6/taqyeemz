# how it looks with a winner and many trophies
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';FONT=open('t13.py').read().split('FONT="""')[1].split('"""')[0];ERR=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);P=[]
    for i in range(3):
        g=b.new_context(viewport={'width':390,'height':780}).new_page();g.add_init_script(FONT);g.on('pageerror',lambda e:ERR.append(str(e)[:300]));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+f'?as=u{i+1}');g.wait_for_selector('.onc');P.append(g)
    A,B,C=P
    for g,b_,r,w,nr in((A,15,93,0,89),(B,30,296,1,120),(C,26,164,0,64)): g.evaluate("async([b,r,w,nr])=>{await N.set('ashz/'+N.uid,{n:N.me.n,best:b,runs:r,wins:w,sw:0,...(w?{first:Date.now()}:{})});await N.upd('pro/'+N.uid,{nb:b,nr});await N.upd('ext/'+N.uid,{ta:r,aw:3,ag:22,ap:9,as:15,ah:1,ad:2,af:1})}",[b_,r,w,nr])
    A.wait_for_timeout(700);A.add_style_tag(content='.trp{display:none!important}#nav{position:static!important}')
    for k in['home','hall','tro']: A.evaluate(f"A.nav('{k}')");A.wait_for_timeout(400);A.screenshot(path=f'shots/r_{k}.png',full_page=True)
    A.evaluate("window.__t=[...document.querySelectorAll('.trg')][1].scrollIntoView()")
    print(B.evaluate("[tit(N.me.n),tits(N.me.n).map(t=>t[1]).join()]"),A.evaluate("ALLT.filter(t=>t.q==='at'&&got(all_('عبدالله'),t)).map(t=>t.n)"),ERR)

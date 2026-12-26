# الأرشيف on two phones and a watcher, against the bot, and the owner's crests
from playwright.sync_api import sync_playwright
import base64,io
from PIL import Image,ImageDraw
U='http://localhost:8200/';ERR=[]
FONT="""document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent=`@font-face{font-family:Lalezar;src:url(http://localhost:8301/lalezar/files/lalezar-arabic-400-normal.woff2)}@font-face{font-family:Tajawal;font-weight:500 900;src:url(http://localhost:8301/tajawal/files/tajawal-arabic-700-normal.woff2)}`;document.head.append(s)})"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);P=[]
    for i in range(3):
        g=b.new_context(viewport={'width':390,'height':780}).new_page();g.add_init_script(FONT);g.on('pageerror',lambda e:ERR.append(str(e)));g.on('console',lambda m:m.type=='error' and 'ERR_FAILED' not in m.text and ERR.append(m.text[:160]));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+f'?as=u{i+1}');g.wait_for_selector('#nav button');P.append(g)
    A,B,C=P;A.wait_for_timeout(500);A.screenshot(path='shots/a_home.png')
    # crests
    A.evaluate("A.alg()");A.wait_for_selector('.alg label');im=Image.new('RGB',(300,300),'white');d=ImageDraw.Draw(im);d.ellipse((30,30,270,270),fill='navy');d.ellipse((110,110,190,190),fill='white');f=io.BytesIO();im.save(f,'PNG')
    A.set_input_files('.alg label[data-k="الهلال"] input',{'name':'x.png','mimeType':'image/png','buffer':f.getvalue()});A.wait_for_selector('.alg label.ok');A.screenshot(path='shots/a_logos.png');print('crest saved',A.evaluate("AU.CR['الهلال'].length"),'corner clear, middle kept',A.evaluate("(async()=>{const m=new Image();m.src=AU.CR['الهلال'];await m.decode();const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.drawImage(m,0,0);return[g.getImageData(2,2,1,1).data[3],g.getImageData(64,64,1,1).data[3]]})()"))
    print('another account cannot write',B.evaluate("N.set('logos/النصر','data:image/png;base64,AAAA').then(()=>'WROTE').catch(()=>'refused')"))
    # room
    A.evaluate("RM.create()");A.wait_for_function("RM.data()");c=A.evaluate("RM.code()")
    for g in(B,C): g.evaluate("c=>RM.join(c)",c);g.wait_for_function("RM.data()")
    A.wait_for_timeout(300);A.evaluate("A.rset('rmode,arch')");A.wait_for_timeout(300);A.click('[data-v="arn,0"]');A.wait_for_timeout(200);print('open rounds force a target',A.evaluate("[AU.v('arn'),AU.v('arw')]"));A.click('[data-v="arn,3"]');A.click('[data-v="arw,0"]');A.click('[data-v="arm,2"]');A.click('[data-v="art,0"]');A.wait_for_timeout(300);A.screenshot(path='shots/a_room.png',full_page=True);B.screenshot(path='shots/a_roomB.png',full_page=True);A.click('[data-a=start]')
    for g in P: g.wait_for_selector('.avw')
    A.wait_for_timeout(500);A.screenshot(path='shots/a_toss.png');print('public while closed',A.evaluate("Object.keys(AU.W).join()"),'early press',[g.locator('[data-a=ago]').count() for g in P]);A.wait_for_timeout(2600);[g.screenshot(path=f'shots/a_w{i}.png') for i,g in enumerate(P)];print('who can open',[g.locator('[data-a=ago]').count() for g in P],A.evaluate("AU.W.turn"))
    h=A if A.evaluate("AU.W.turn")=='u1' else B;h.click('[data-a=ago]');[g.wait_for_function("AU.W.ph==='ask'") for g in P];A.wait_for_timeout(500);[g.screenshot(path=f'shots/a_g{i}.png') for i,g in enumerate(P)];print('all closed',C.evaluate("[AU.W.sl.length,AU.W.sl.filter(x=>x.o).length,AU.W.gs]"),'no clock',C.locator('.ack').count())
    print('season locked',[g.locator('.lck').count() for g in P],'tap says no',h.evaluate("(()=>{const b=document.querySelector('.lck'),s=AU.W.s;b.click();return[b.tagName,AU.W.s===s,document.body.innerText.includes('الموسم آخر خانة')]})()"));h.wait_for_timeout(300);h.screenshot(path='shots/a_lock.png')
    print('leak to others',[g.evaluate("(()=>{const x=AU.W.sl[AU.W.tg];return 'v' in x})()") for g in P],'watcher has buttons',C.locator('.asl.my,.avw .go').count())
    n=0;rev=0;ans=0
    while n<160 and A.evaluate("AU.W.ph")!='over':
        n+=1;ph=A.evaluate("AU.W.ph")
        if ph=='rev':
            rev+=1
            if rev==1: A.wait_for_timeout(500);[g.screenshot(path=f'shots/a_r{i}.png') for i,g in enumerate(P[:2])]
            A.click('[data-a=aok]');A.wait_for_timeout(500)
            if rev==1: A.screenshot(path='shots/a_w9.png')
            continue
        if ph=='wait':
            g=A if A.evaluate("AU.W.turn")=='u1' else B
            if g.locator('[data-a=ago]').count(): g.click('[data-a=ago]')
            g.wait_for_timeout(300);continue
        t=A.evaluate("AU.W.turn");g=A if t=='u1' else B
        try:g.wait_for_function(f"AU.W.turn==='{t}'&&AU.W.ph==='ask'",timeout=2000)
        except Exception: continue
        if n%5==0 or not g.locator('.asl.my').count():
            g.click('[data-a=aan]');v=A.evaluate("(()=>{const F=AU.F,x=F.sl[F.tg];const k=ARC.D.K[F.k],v=ARC.val(k,x);return x.t==='c'?ARC.D.C[v]:x.t==='s'?v:x.t==='h'||x.t==='a'?ARC.D.T[v][0]:ARC.D.P[v]})()");bad=ans==0
            if bad: g.fill('#aqi','الم');g.wait_for_timeout(200);g.screenshot(path='shots/a_sheet.png')
            g.fill('#aqi',v[:9]);g.wait_for_timeout(150);L=g.locator('.aql button');txts=L.all_inner_texts();j=next((i for i,x in enumerate(txts) if x.strip().split('\n')[-1]==v.replace('-','/')),0)
            if v.replace('-','/') not in [x.strip().split('\n')[-1] for x in txts]: g.fill('#aqi',v);g.wait_for_timeout(100);txts=L.all_inner_texts();j=[x.strip().split('\n')[-1] for x in txts].index(v.replace('-','/'))
            L.nth(j).click()
            if ans==2 and g.locator('.adb').count(): g.click('.adb')
            g.click('#arq .go');ans+=1
        else:g.locator('.asl.my').first.click()
        g.wait_for_timeout(350)
    for g in P: g.wait_for_function("AU.W.ph==='over'")
    A.wait_for_timeout(400);A.screenshot(path='shots/a_over.png');print('steps',n,'cards',A.evaluate("AU.W.rd+1"),'score',A.evaluate("AU.W.sc"),'same on all',len({g.evaluate("JSON.stringify(AU.W.sc)") for g in P})==1,'logged',[g.evaluate("[...LG.values()].filter(x=>x.k==='arch').length") for g in P])
    # the head leaves in the middle: the next one carries on
    A.click('[data-a=aag]');B.wait_for_function("AU.W.ph==='wait'");A.evaluate("RM.leave()");B.wait_for_function("RM.host()&&!!AU.F",timeout=9000);print('new head carries on',B.evaluate("[AU.F.ph,AU.F.ps.map(p=>p.n)]"))
    # alone against the bot
    A.wait_for_timeout(300);A.evaluate("A.nav('rooms')");A.screenshot(path='shots/a_rooms.png',full_page=True);A.evaluate("S.ars='u1'");A.click('[data-a=atry]');A.wait_for_selector('.avw');A.wait_for_timeout(300);print('chosen starter',A.evaluate('[AU.W.turn,AU.W.toss]'));s=A.evaluate("AU.W.s");A.click('[data-a=ago]');A.wait_for_function("AU.W.ph==='ask'");A.click('[data-a=amn]');A.click('[data-z=t][data-t="30"]');A.wait_for_timeout(300);print('clock added midway',A.locator('.ack').all_inner_texts());A.click('[data-a=amn]');A.screenshot(path='shots/a_menu.png');A.click('[data-z=t][data-t="0"]');A.wait_for_timeout(300);print('and gone',A.locator('.ack').count());A.evaluate("document.querySelector('.ov,.sheet,dialog[open]')&&0")
    for i in range(30):
        if A.evaluate("AU.W.turn")=='u1' and A.locator('.asl.my').count(): A.locator('.asl.my').first.click()
        A.wait_for_timeout(500)
    print('bot plays',A.evaluate("AU.W.s")-s,A.evaluate("AU.W.ps[1].n"));A.set_viewport_size({'width':360,'height':640});A.wait_for_timeout(300);A.screenshot(path='shots/a_small.png');A.set_viewport_size({'width':1280,'height':800});A.wait_for_timeout(300);A.screenshot(path='shots/a_pc.png');print('undefined',A.evaluate("document.body.innerText.includes('undefined')"),ERR)

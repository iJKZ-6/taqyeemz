# pictures of the movement itself: flying cards, the hit, the reveal, and practice as a chosen side
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';ERR=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);g=b.new_context(viewport={'width':390,'height':780}).new_page();g.on('pageerror',lambda e:ERR.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort())
    g.goto(U+'?as=u1');g.wait_for_selector('#nav button');g.wait_for_timeout(500);g.evaluate("RM.on()&&RM.leave()");g.wait_for_timeout(300);g.click('#nav [data-v=rooms]');g.click('[data-a=drl][data-v=k]');g.screenshot(path='shots/m_pick.png')
    g.click('[data-a=dtry]');g.wait_for_selector('.rdt');g.wait_for_timeout(300);g.screenshot(path='shots/m_r0.png');g.click('.rdt');g.wait_for_timeout(1200);g.screenshot(path='shots/m_r1.png');print('forced traitor',g.evaluate('DU.M.ex'))
    g.evaluate("""()=>{const l=['محمد','عبدالله','سعود_9','Faisal','ابوطعه','dmr','Qznl','فياه'].map((n,i)=>({id:i?'z'+i:'u1',n}));const F=DR.start(l,{force:{id:'u1',r:'k'}});['ready','d0','dawn','d1'].forEach(()=>DR.end(F));DU.stop();N.on=()=>()=>{};N.get=async()=>null;DU.host=async()=>{};window.F1=F;window.P1=()=>{DU.recv({d:JSON.stringify(DR.pub(F))});DU._m(DR.mine(F,'u1'),1)};F.turn='u1';F.did=0;const c=k=>DR.CARD.indexOf(k);F.pl.u1.hand=[1,c('ev'),c('camel'),c('ali')];F.deck=F.deck.filter(x=>!F.pl.u1.hand.includes(x));F.ord.forEach(u=>{if(u!=='u1')F.pl[u].hand=F.pl[u].hand.filter(x=>![1,c('ev'),c('camel'),c('ali')].includes(x))});P1()}""")
    g.wait_for_timeout(300)
    def step(js,name,ts):
        g.evaluate(js);last=0
        for t in ts: g.wait_for_timeout(t-last);g.screenshot(path=f'shots/m_{name}{t}.png');last=t+45
    q=g.evaluate("F1.ord.filter(u=>u!=='u1')")
    g.evaluate(f"A.dcard(String(DR.CARD.indexOf('ev')));A.dseat('{q[2]}')")
    step(f"DU.U.lr=document.querySelector('.hc.sl').getBoundingClientRect();DR.act(F1,'u1',{{s:F1.s,k:'play',c:DR.CARD.indexOf('ev'),t:'{q[2]}'}});P1()",'hit',[200,620])
    g.wait_for_timeout(1500);print('counter',g.evaluate(f"document.querySelector('.st[data-v={q[2]}] .mt').innerText"))
    step("F1.did=1;DR.act(F1,'u1',{s:F1.s,k:'end'});DR.end(F1);P1()",'draw',[230])
    g.wait_for_timeout(1500)
    g.evaluate(f"F1.turn='{q[0]}';F1.did=0;F1.pl['{q[0]}'].hand=[2,3];P1()");g.wait_for_timeout(200)
    step(f"DR.act(F1,'{q[0]}',{{s:F1.s,k:'play',c:2,t:'{q[4]}'}});P1()",'bot',[230,650]);g.wait_for_timeout(1600)
    step(f"F1.ph='pick';F1.pk={{by:'{q[0]}',tg:'{q[1]}',w:'acc'}};F1.pl['{q[1]}'].tr[0]={{t:'k',r:0}};F1.pl.u1.tr[0]={{t:'k',r:0}};F1.s++;DR.act(F1,'{q[0]}',{{s:F1.s,i:0}});P1()",'rev',[600,1450,2300])
    g.wait_for_timeout(1500)
    g.evaluate("Q0=0;F1.turn='u1';F1.did=0;F1.ph='play';F1.s++;F1.pl.u1.hand=[DR.CARD.indexOf('storm'),1,DR.CARD.indexOf('camel')];P1()");g.wait_for_timeout(300)
    print('one tap',g.evaluate(f"(()=>{{let n=0;const o=N.set;N.set=async(p,v)=>{{n=v}};A.dcard('1');A.dseat('{q[3]}');N.set=o;return n}})()"));g.wait_for_timeout(6200)
    before=g.evaluate("F1.ord.map(u=>F1.pl[u].ch)");step("DR.act(F1,'u1',{s:F1.s,k:'play',c:DR.CARD.indexOf('storm')});P1()",'storm',[900]);print('storm changed all',g.evaluate("b=>F1.ord.every((u,i)=>!F1.pl[u].al||F1.pl[u].ch!==b[i])",before));g.wait_for_timeout(2500)
    step(f"F1.ph='n2';F1.s++;F1.in={{}};F1.sh='{q[3]}';F1.vic='{q[4]}';F1.cat1='{q[5]}';F1.pl.u1.tr.forEach(t=>{{t.r=0}});P1()",'n2',[300])
    step("DR.act(F1,'u1',{s:F1.s,c:1});P1()",'cf',[500,2400]);print('card by chance',g.evaluate("F1.in.u1"))
    step("DR.end(F1);P1()",'die',[500,1250,2300]);g.wait_for_timeout(2500);g.screenshot(path='shots/m_res.png');print('victim',g.evaluate("F1.res"))
    step("DR.end(F1);P1()",'cat',[900]);g.wait_for_timeout(2500);print('cat',g.evaluate("F1.ord.filter(u=>DR.has(F1.pl[u],'cat')).length"))
    step("F1.pl.u1.ex=1;F1.ph='n1';F1.s++;F1.in={u1:{v:F1.ord.find(u=>u!=='u1'&&F1.pl[u].al)}};P1()",'n1g',[300])
    print('layers left',g.evaluate("[document.querySelectorAll('.fly,.ftg').length,!!document.getElementById('dbn')]"),ERR)

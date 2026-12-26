# pictures of every table size, from one real room with bots
import sys
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';ERR=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    def op(u,w,h):
        c=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce',device_scale_factor=1);g=c.new_page();g.on('pageerror',lambda e:ERR.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as='+u);g.wait_for_selector('#nav button');g.wait_for_timeout(500);return g
    g=op('u1',390,844);g.evaluate("RM.on()&&RM.leave()");g.wait_for_timeout(300)
    g.click('#nav [data-v=rooms]');g.wait_for_timeout(200);g.screenshot(path='shots/e_rooms.png',full_page=True);g.click('[data-a=dtry]');g.wait_for_selector('.rdt');g.click('.rdt');g.click('[data-a=dok]');g.evaluate("DR.DUR.d0=DR.DUR.d1=1;DR.DUR.dawn=1.5")
    print('voice on',g.evaluate('DU.vOn()'),'ac',g.evaluate('AC&&AC.state'))
    g.wait_for_function("DU.W.ph==='play'",timeout=30000);g.wait_for_timeout(2000);g.screenshot(path='shots/e_6.png')
    for n,sz in [(12,(390,844)),(12,(390,700)),(12,(360,640)),(8,(390,844)),(4,(390,844)),(12,(1366,768))]:
        # dress the table: accusations, blue cards, revealed cards, a dead seat
        g.set_viewport_size({'width':sz[0],'height':sz[1]})
        g.evaluate("""n=>{const l=[{id:'u1',n:'محمد'}];const B=['عبدالله','سعود_9','Faisal','ابوطعه','dmr','Qznl','فياه','طلال','ysf_1','ناصر','خالد_الطويل'];for(let i=0;i<n-1;i++)l.push({id:'z'+i,n:B[i]});
          const F=DR.start(l,{});['ready','d0','dawn','d1'].forEach(()=>DR.end(F));F.turn='u1';const c=k=>DR.CARD.indexOf(k),q=F.ord.filter(u=>u!=='u1');F.pl[q[0]].red=[0,1,2,3,4];F.pl[q[1]].blue=[c('fort')];F.pl[q[2]].blue=[c('gun'),c('link')];F.pl[q[2]].red=[c('ev'),6];F.pl[q[0]].tr[0].r=1;F.pl[q[0]].tr[1].r=1;if(n>5){F.pl[q[4]].al=0;F.pl[q[4]].tr.forEach(t=>t.r=1);F.pl[q[4]].hand=[]}
          F.pl.u1.hand=[c('ev'),9,c('ali'),c('camel'),c('fire'),12,c('link')+1];F.pl.u1.red=[7,8];F.lg.push({i:91,t:'سعود_9 حط دليل على Faisal.',k:''});
          clearInterval;window.__F=F;DU.stop();DU.recv({d:JSON.stringify({...DR.pub(F),bg:[]})});}""",n)
        g.evaluate("DU._m&&DU._m(DR.mine(__F,'u1'))");g.wait_for_timeout(400);k=f'e_t{n}_{sz[0]}_{sz[1]}';g.screenshot(path=f'shots/{k}.png');print(k,'height',g.evaluate('document.documentElement.scrollHeight'),'of',sz[1],'ovf',g.evaluate('document.documentElement.scrollWidth-innerWidth'))
        if n==12 and sz[1]==844: g.evaluate(f"A.dcard(String(DR.CARD.indexOf('ev')))");g.wait_for_timeout(100);g.screenshot(path='shots/e_sel.png');g.evaluate("A.dcard(String(DU.U.sel))")
    print(ERR)

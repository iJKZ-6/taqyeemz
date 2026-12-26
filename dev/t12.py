# pause on four phones, and the interrogation room seen the same by everybody
from playwright.sync_api import sync_playwright
U='http://localhost:8200/';ERR=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);P=[]
    for i in range(4):
        g=b.new_context(viewport={'width':390,'height':780}).new_page();g.on('pageerror',lambda e:ERR.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+f'?as=u{i+1}');g.wait_for_selector('#nav button');P.append(g)
    A,B,C,D=P;A.wait_for_timeout(500);A.evaluate("RM.create()");A.wait_for_function("RM.data()");c=A.evaluate("RM.code()")
    for g in P[1:]: g.evaluate("c=>RM.join(c)",c);g.wait_for_function("RM.data()")
    A.evaluate("S.rmode='dira';S.dbt=0;A.rset('rmode,dira');RM.begin()")
    for g in P: g.wait_for_selector('.rdt')
    A.evaluate("(()=>{const F=DU.F;for(let i=0;i<9&&F.ph!=='play';i++)DR.end(F);DU._c()})()")
    for g in P: g.wait_for_function("DU.W.ph==='play'")
    B.wait_for_timeout(3500);B.click('[data-a=dpz]')
    for g in P: g.wait_for_selector('.pz_')
    print('names',[g.inner_text('.pz_ p').split('\n')[0][:30] for g in P],'resume button',[g.locator('.pz_ [data-a=dgon]').count() for g in P])
    t=[g.inner_text('#dck') for g in P];C.evaluate("N.set('dira/'+RM.code()+'/act/'+N.uid,JSON.stringify({q:'zz',k:'go'}))");A.wait_for_timeout(3000);print('frozen',t==[g.inner_text('#dck') for g in P],'still paused',A.evaluate("!!DU.F.pz"))
    B.click('[data-a=dgon]');[g.wait_for_selector('.pz_',state='detached') for g in P];print('resumed by the one who stopped it')
    D.click('[data-a=dpz]');A.click('.pz_ [data-a=dgon]');D.wait_for_selector('.pz_',state='detached');print('head resumed it')
    A.evaluate("(()=>{const F=DU.F;F.in={};F.ph='n1';F.s++;DU._c()})()");B.wait_for_function("DU.W.ph==='n1'");A.wait_for_timeout(900);print('night buttons',[g.locator('[data-a=dpz]').count() for g in P]);A.click('[data-a=dpz]');C.wait_for_selector('.pz_');print('night text',C.inner_text('.pz_ p').split('\n')[0]);A.click('[data-a=dgon]')
    A.evaluate("(()=>{const F=DU.F;F.vic='u2';F.sh='u2';F.ncd=1;F.pz=null;F.ph='ncz';DR.end(F);DU._c()})()")
    n=0
    while n<4:
        A.wait_for_timeout(250);ph=A.evaluate("DU.W.ph")
        if ph=='vd':break
        for g in P:
            if g.locator('[data-a=dn2]').count():
                if g is A or g.evaluate("DU.W.iq.u===N.uid"):
                    others=[h.locator('[data-a=dn2]').count() for h in P if h is not g];print('asked',g.evaluate("N.uid"),others);leak=any('حمى' in h.inner_text('#app') for h in P);print('shield leak',leak);g.click('[data-v="-1"]');n+=1;g.wait_for_timeout(1500);break
    for g in P: g.wait_for_selector('.vd_',timeout=20000)
    A.wait_for_timeout(6500);print([g.inner_text('.vrs strong') for g in P],[g.inner_text('.vsh') for g in P]);A.wait_for_function("DU.W.ph==='play'",timeout=20000);print('back to day',ERR)

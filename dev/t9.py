# at night a tap makes no sound on any phone
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']);g=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce').new_page();E=[];g.on('pageerror',lambda e:E.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort())
    g.goto('http://localhost:8200/?as=u1');g.wait_for_selector('#nav button');g.wait_for_timeout(500);g.evaluate("RM.on()&&RM.leave()");g.wait_for_timeout(300)
    g.evaluate("window.HIT=[];Object.keys(FX).forEach(k=>{const f=FX[k];FX[k]=a=>{HIT.push(k);return f(a)}});navigator.vibrate=()=>{HIT.push('vib')}")
    g.click('#nav [data-v=rooms]');g.click('[data-a=dtry]');g.wait_for_selector('.dz');g.wait_for_timeout(300)
    for ph in ['dawn','n1','nc','n1z','play']:
        g.evaluate("""ph=>{const F=DR.start(['u1','a','b','c'].map(id=>({id,n:id})),{});F.pl.u1.ex=1;F.ph=ph;F.turn='u1';F.s=50+Math.random()*1e6|0;F.pl.u1.tr=[{t:'k',r:0},{t:'c',r:0},{t:'s',r:0},{t:'s',r:0},{t:'s',r:0}];DU.stop();N.on=()=>()=>{};N.get=async()=>null;DU.host=async()=>{};DU.recv({d:JSON.stringify({...DR.pub(F),bg:[]})});DU._m(DR.mine(F,'u1'));HIT.length=0}""",ph)
        if g.locator('.nb').count(): g.locator('.nb').nth(1).click();g.wait_for_timeout(80);g.click('[data-a=dnok]')
        g.click('[data-a=dmenu]');g.click('.sh [data-a=dx]');g.wait_for_timeout(150);print(ph,'sounds:',g.evaluate('HIT'))
    print(E)

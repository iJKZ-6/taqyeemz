# ظلّك: a friend on a computer against one on a phone
from playwright.sync_api import sync_playwright
import random,sys
CLK="(()=>{if(!/dhil/.test(location.pathname)||!window.name.includes('fast'))return;let T=0,q=[],tm=[],id=1;performance.now=()=>T;window.requestAnimationFrame=f=>{q.push(f);return q.length};window.setTimeout=(f,d=0)=>{tm.push([T+(d||0),f,++id]);return id};window.clearTimeout=i=>{tm=tm.filter(t=>t[2]!==i)};window.__step=(d,n=1)=>{for(let k=0;k<n;k++){T+=d;const due=tm.filter(t=>t[0]<=T).sort((a,b)=>a[0]-b[0]);tm=tm.filter(t=>t[0]>T);due.forEach(t=>t[1]());const z=q;q=[];z.forEach(f=>f(T))}}})()"
WALK="""()=>{const w=DH.w;if(DH.mode!=='rec')return;const K=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];K.forEach(c=>onkeyup({code:c}));const b=w.b.at(-1),t=w.t;const go=t>150?[4.5,6.5]:(window.__g=t%51<20||!window.__g?(DH.M.B.P&&t<60?[.85,6.5]:[1+Math.random()*7,6.5+Math.random()*5]):window.__g);let d=[go[0]-b.x,go[1]-b.y];if(document.getElementById('g').classList.contains('wd'))d=[d[1],d[0]];const zz=0;const e={preventDefault(){}};if(Math.abs(d[0])>.15)onkeydown({code:d[0]>0?'ArrowRight':'ArrowLeft',...e});if(Math.abs(d[1])>.15)onkeydown({code:d[1]>0?'ArrowDown':'ArrowUp',...e})}"""
TAP="(()=>{const o=DH.w.b.find(b=>b.side&&!b.dead)||{x:4.5,y:2};const c=DH.toC(o.x,o.y);const cv=document.getElementById('v');if(DH.mode==='rec'){cv.onpointerdown({preventDefault(){},pointerId:1,clientX:c[0],clientY:c[1]});cv.onpointerup({type:'pointerup',pointerId:1,clientX:c[0],clientY:c[1]})}})()"
U='http://localhost:8200/';E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    def dev(u):
        c=b.new_context(viewport=({'width':1366,'height':680} if u=='u1' else {'width':390,'height':780}));c.add_init_script(CLK);g=c.new_page();g.on('pageerror',lambda e:E.append(u+' '+str(e)[:300]+str(e.stack)[:200]));g.goto(U+'?as='+u);g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1300);g.evaluate("(()=>{const e=document.querySelector('#news .go');e&&e.click();const o=document.createElement.bind(document);document.createElement=t=>{const e=o(t);if(t==='iframe')e.name='fast';return e}})()");g.wait_for_timeout(400);return g
    fr=lambda g:[f for f in g.frames if '/dhil/' in f.url][0]
    a=dev('u1');c=dev('u2')
    a.click('.gdh');a.wait_for_selector('#dhf');a.wait_for_timeout(2500);f=fr(a);f.evaluate("__step(16,3);DH.ql(.4);DH.R3.render=()=>{};DH.view('fr');__step(16,3)");a.wait_for_timeout(1700);print(f.inner_text('#frl')[:160].replace('\n',' | '));a.screenshot(path='dev/shots/m_list.png')
    f.locator('[data-q]').first.click();a.wait_for_timeout(700);c.screenshot(path='dev/shots/m_inv.png');print('card',c.inner_text('#inv_').replace('\n',' | '));c.click('[data-a=dhno]');a.wait_for_timeout(900);print('refused:',f.inner_text('#frl')[:60].replace('\n',' | '));f.locator('[data-a=x]').click()
    a.wait_for_timeout(300);f.locator('[data-q]').first.click();a.wait_for_timeout(600);c.click('[data-a=dhok]');c.wait_for_selector('#dhf');c.wait_for_timeout(2600);h=fr(c);h.evaluate("__step(16,3);DH.ql(.4);DH.R3.render=()=>{}");a.wait_for_timeout(1200);print('both in',[x.evaluate("[!!DH.M,DH.M&&DH.M.fr.n,DH.M&&DH.FI]") for x in(f,h)])
    for r in range(9):
        for x in(f,h):x.evaluate("__step(33,90)")
        for i in range(14):
            for x in(f,h):
                x.evaluate(WALK);x.evaluate("__step(33,18)")
                if i%4==2:x.evaluate(TAP)
        if r==0:
            for _ in range(30):
                f.evaluate("__step(33,8)")
                if f.evaluate("DH.mode")=='wait' and 'بانتظار' in f.inner_text('#pn'):break
                if f.evaluate("DH.mode")=='review' and f.locator('#ok').count():f.evaluate("ok.click()")
            a.wait_for_timeout(200);a.screenshot(path='dev/shots/m_wait.png')
        done=[0,0]
        for _ in range(260):
            for k,x in enumerate((f,h)):
                if done[k]:continue
                q=x.evaluate("[DH.mode,!!document.getElementById('ok'),!!document.getElementById('nx')]")
                if q[2]:done[k]=1;continue
                if q[0]=='review' and q[1]:x.evaluate("document.getElementById('ok').click()")
                x.evaluate("__step(33,8)")
            a.wait_for_timeout(15)
            if all(done):break
        else:print('STUCK',r,[x.evaluate("[DH.mode,DH.M&&DH.M.n]") for x in(f,h)]);break
        s=[x.evaluate("[DH.M.sc.join('-'),DH.duel.st,DH.duel.over]") for x in(f,h)];print(r,s,'OK' if s[0][0]==s[1][0][::-1] else 'DIFFERENT')
        if r==0:
            f.evaluate("nx.click()");a.wait_for_timeout(500);h.evaluate("__step(33,40)");f.evaluate("__step(33,40)");a.screenshot(path='dev/shots/m_a.png');c.screenshot(path='dev/shots/m_b.png');print('waits for the other',f.evaluate("DH.M.n"),h.inner_text('#pa,#pb')[:60] if 0 else h.locator('.pl.ok').count());h.evaluate("nx.click()");a.wait_for_timeout(700)
        else:
            f.evaluate("nx.click()");a.wait_for_timeout(120);h.evaluate("nx.click()");a.wait_for_timeout(500)
        if s[0][2]:break
        print('  next round',[x.evaluate("DH.M.n") for x in(f,h)])
    a.wait_for_timeout(2200);print('end',[x.inner_text('#hb').replace('\n',' ')[:110] for x in(f,h)]);a.screenshot(path='dev/shots/m_end.png')
    # leaving in the middle
    f.evaluate("DH.view('fr');__step(16,2)");a.wait_for_timeout(1700);h.evaluate("DH.home();__step(16,2)");f.locator('[data-q]').first.click();a.wait_for_timeout(600);print('asks inside the game:',h.inner_text('#inq').replace('\n',' | '));h.click('#inq [data-a=ok]');a.wait_for_timeout(900);print('again',[x.evaluate("!!DH.M") for x in(f,h)]);h.evaluate("bq.click();bq.click()");a.wait_for_timeout(700);print('left ->',f.inner_text('#hb').replace('\n',' ')[:90]);print('an',a.evaluate("N.get('an/'+N.uid+'/dh')"));print('errors',E)

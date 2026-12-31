# the end of a match on an android phone: held upright, the tilt sensor is noisy there. nothing may shake
from playwright.sync_api import sync_playwright
import random,sys
sys.path.insert(0,'/home/claude/dhil6')
from v import css
W_,H_=map(int,(sys.argv[1] if len(sys.argv)>1 else '360x612').split('x'))
U='http://localhost:8200/';UA='Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);E=[]
    c=b.new_context(viewport={'width':W_,'height':H_},device_scale_factor=2,is_mobile=True,has_touch=True,user_agent=UA);g=c.new_page();g.on('pageerror',lambda e:E.append(str(e)[:200]));g.route('**/fonts.g*/**',lambda r:r.fulfill(body=css,content_type='text/css'));g.goto(U+'?as=u1');g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1500);g.evaluate("(()=>{const e=document.querySelector('#news .go');e&&e.click()})()")
    g.evaluate("RAYA_=1");g.click('[data-v=graya]');g.wait_for_timeout(3500);f=[x for x in g.frames if '/raya/' in x.url][0]
    f.evaluate("(()=>{const q=GW.mk(['a','c'],0,[],[null,null]);G=q;G.p[ME].ld=Object.keys(LD)[0];G.p[1-ME].ld=Object.keys(LD)[1];G.res=[[30,20,1],[10,22,1]];G.win=1;LOG.end=()=>{};busy=1;fin(run)})()");g.wait_for_timeout(2500);g.screenshot(path='dev/shots/s_end.png')
    M="""()=>new Promise(k=>{const S={},t0=performance.now(),els=[...document.querySelectorAll('.en,.en>*,.ea .cd,.tb')];let n=0,mu=0,tr=0,jm=0,pt=null;const hc=document.querySelector('.ea .cd');const O=new MutationObserver(l=>mu+=l.filter(x=>x.type==='childList').length);O.observe(document.body,{childList:true,subtree:true});const q=()=>{n++;const tm=(hc.style.transform.match(/-?[\\d.]+(?=deg)/g)||[0,0]).map(Number);if(pt){const j=Math.hypot(tm[0]-pt[0],tm[1]-pt[1]);tr+=j;jm=Math.max(jm,j)}pt=tm;els.forEach((e,i)=>{const r=e.getBoundingClientRect(),v=[r.left,r.top,r.width,r.height],o=S[i]=S[i]||{c:e.className||e.tagName,p:v,mv:0,mx:0,fl:0,d:0};const d=v[2]-o.p[2];const m=Math.max(...v.map((x,j)=>Math.abs(x-o.p[j])));if(m>.3)o.mv++;o.mx=Math.max(o.mx,m);if(Math.sign(d)*o.d<0&&Math.abs(d)>.2)o.fl++;if(d)o.d=Math.sign(d);o.p=v});performance.now()-t0<4000?requestAnimationFrame(q):(O.disconnect(),k({frames:n,mutations:mu,turned:+tr.toFixed(1),biggest_step:+jm.toFixed(2),moved:Object.values(S).filter(o=>o.mv).map(o=>[o.c,'moved '+o.mv,'max '+o.mx.toFixed(1),'flips '+o.fl])}))};q()})"""
    print('still phone',f.evaluate(M))
    # upright: gamma jumps between the two ends, which is what the sensor really does near 90 degrees
    f.evaluate("window.__n=setInterval(()=>{const s=Math.random()<.5?-1:1;dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:0,beta:88+Math.random()*3,gamma:s*(60+Math.random()*28)}))},16)")
    print('scroll',f.evaluate('[scrollY,document.documentElement.scrollHeight,innerHeight]'),'transforms',0);print('upright',f.evaluate(M));f.evaluate("clearInterval(__n);window.__n=setInterval(()=>dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:0,beta:45+Math.random()*2,gamma:Math.random()*2})),16)");print('in the hand',f.evaluate(M));f.evaluate("clearInterval(__n)")
    f.evaluate("G.win=0;G.res=[[30,20,0],[10,22,1],[40,31,0]];fin(run)");g.wait_for_timeout(2500);g.screenshot(path='dev/shots/s_win.png');print('won',f.evaluate("[document.documentElement.scrollHeight,innerHeight]"),f.evaluate(M));print('errors',E)

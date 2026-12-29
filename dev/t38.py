# the owner's page of statistics: each friend against the bots
from playwright.sync_api import sync_playwright
import json
U='http://localhost:8200/';E=[]
def m(f,w,bn=None,bv=None,at=1):
    x=dict(v=2,at=1798435179127+at*1000,f=[f,'a'],ld=[f+'1','a1'],dk=[{},{}],h0=[[],[]],m=[],w=w,res=[] if w==9 else [[1,2,1 if w else 0],[1,2,1 if w else 0]],ms=1000)
    if bn:x['bn']=bn
    if bv:x['bv']=bv
    return json.dumps(x)
A=[m('d',1)]*3+[m('d',-1)]+[m('d',0)]*4+[m('a',0)]*5+[m('c',0)]+[m('c',1)]*2+[m('b',0)]+[m('b',1)]*2+[m('e',0)]*2+[m('e',1)]*4
D={'u1':[m('a',9),m('a',1),m('b',1),m('b',1)],'u2':A,'u3':[m('a',0),m('b',1,'baron')],'u4':[m('c',1,'baron')]*2}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def go(u,w=390,h=780):
        g=b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce').new_page();g.on('pageerror',lambda e:E.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as='+u);g.wait_for_selector('#nav button',state='attached');g.wait_for_timeout(1500);return g
    for u,L in D.items():
        q=go(u);
        for i,j in enumerate(L):q.evaluate("([k,j])=>N.set('ray/'+N.uid+'/'+k,j)",[f'x{i:02}',j])
        q.context.close()
    g=go('u1');print('owner',g.evaluate("N.owner"));g.evaluate("N.owner=true;A.nav('rep')");g.wait_for_selector('.ryq');g.wait_for_timeout(500);print(g.inner_text('.ryp'));g.screenshot(path='shots/p1.png')
    g.click('.ryq button >> nth=0');g.wait_for_timeout(300);print(g.inner_text('.ryd'));g.evaluate("document.querySelector('.ryp').scrollIntoView()");g.wait_for_timeout(200);g.screenshot(path='shots/p2.png')
    g.evaluate("N.set('ray/u1/z1',%s)"%json.dumps(m('d',0,'baron','newmind',9)));g.evaluate("N.set('ray/u1/z2',%s)"%json.dumps(m('d',1,'jabi','newmind',9)));g.evaluate("N.set('ray/u1/z3',%s)"%json.dumps(m('d',1,'jabi','303d741',8)));g.evaluate("A.nav('home')");g.evaluate("A.nav('rep')");g.wait_for_timeout(1500);g.evaluate("A.rpo('u1')");print('later',g.inner_text('.ryd'));print('wide',g.evaluate("document.documentElement.scrollWidth-innerWidth"))
    g.evaluate("(()=>{document.querySelector('.ryp').scrollIntoView()})()");g.set_viewport_size({'width':320,'height':600});g.wait_for_timeout(300);g.screenshot(path='shots/p3.png');print('320',g.evaluate("document.documentElement.scrollWidth-innerWidth"))
    q=go('u2');q.evaluate("N.owner=false;A.nav('rep')");q.wait_for_timeout(1200);print('friend sees',q.locator('.ryq').count(),q.locator('.rpt').count());print(E)
from PIL import Image
I=[Image.open(f'shots/p{i}.png').convert('RGB') for i in(1,2,3)];W=Image.new('RGB',(1116,780));x=0
for i in I:W.paste(i,(x,0));x+=i.width+8
W.save('shots/p.png')

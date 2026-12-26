# a person as the leader (does not play), and the voice clips
from playwright.sync_api import sync_playwright
import json,urllib.request
U='http://localhost:8200/';ERR=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    def op(u):
        c=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce');g=c.new_page();g.on('pageerror',lambda e:ERR.append((u,str(e))));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto(U+'?as='+u);g.wait_for_selector('#nav button');g.wait_for_timeout(500);g.evaluate("RM.on()&&RM.leave()");g.wait_for_timeout(300);return g
    A,B=op('u1'),op('u2');A.evaluate("A.dgo_()");A.click('[data-a=rmake]');A.wait_for_selector('.codeb');B.evaluate(f"A.rgo('{A.inner_text('.codeb b')}')");B.wait_for_selector('.codeb')
    A.click('[data-v="rmode,dira"]');A.click('[data-v="dnr,1"]');A.wait_for_timeout(200);print('start disabled with 1 player:',A.locator('[data-a=start]').is_disabled(),A.inner_text('[data-a=start]'));A.click('[data-v="dbt,5"]');A.wait_for_timeout(200);A.screenshot(path='shots/f_room.png',full_page=True);A.click('[data-a=start]')
    B.wait_for_selector('.rdt');A.wait_for_timeout(300);A.screenshot(path='shots/f_ready.png');B.click('.rdt');B.click('[data-a=dok]');A.wait_for_selector('.say');A.wait_for_timeout(400);A.screenshot(path='shots/f_nar.png');A.click('[data-a=dnx]')
    ph=lambda:A.evaluate('DU.W.ph');seen=[];shots=set()
    for i in range(700):
        x=ph()
        if not seen or seen[-1]!=x: seen.append(x)
        if x=='over': break
        if x in('n1','nc','dawn') and x not in shots: shots.add(x);A.wait_for_timeout(100);A.screenshot(path=f'shots/f_{x}.png')
        if A.locator('[data-a=dnx]:not(:disabled)').count(): A.locator('[data-a=dnx]').first.click()
        B.evaluate("""()=>{const W=DU.W,M=DU.M;if(!W||!M||W.win||!W.pl[N.uid].al)return;const F0=DU.F;const w=['dawn','n1'].includes(W.ph)?M.ex:W.ph==='nc'?M.c:['ready','swap','res'].includes(W.ph)||W.ph==='n2'||W.ph==='play'&&W.turn===N.uid||W.ph==='pick'&&W.pk.by===N.uid;if(!w||M.in&&(W.ph!=='n1'||W.pur||M.in.g))return;
          const L=DR.live(W).filter(u=>u!==N.uid);if(['dawn','n1','nc'].includes(W.ph)){{const k=W.ph==='n1'&&M.in?'g':'v';A.dnv(L[k==='g'?1:0]);A.dnok(k)}}else if(['ready','swap','res'].includes(W.ph))A.dok();else if(W.ph==='n2')A.dn2('-1');else if(W.ph==='pick')A.dpick(W.pl[W.pk.tg].tr.indexOf(0));else W.did?A.dend():A.ddraw()}""")
        if i==60: A.evaluate("A.dseat(DU.W.ord[0])");A.wait_for_timeout(150);A.screenshot(path='shots/f_seat.png');A.evaluate("A.dx()");A.screenshot(path='shots/f_play.png')
        A.wait_for_timeout(250)
    print('phases',' '.join(seen)[:500]);A.wait_for_timeout(500);A.screenshot(path='shots/f_over.png')
    ks=['close','meet','kclose','kill','chief','cclose','open','night','choose','cons','wint','wink'];print('clips decode',A.evaluate("async ks=>{const o=[];for(const k of ks){const r=await fetch('voice/'+k+'.mp3');const b=await ctx().decodeAudioData(await r.arrayBuffer());o.push(k+':'+b.duration.toFixed(1))}return o.join(' ')}",ks))
    print('game logged with bots:',A.evaluate("Object.values(RM.data().log||{}).length"),ERR)

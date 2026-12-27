from playwright.sync_api import sync_playwright
import sys
FONT="""document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent=`@font-face{font-family:Lalezar;src:url(http://localhost:8301/lalezar/files/lalezar-arabic-400-normal.woff2);unicode-range:U+0600-06FF}@font-face{font-family:Lalezar;src:url(http://localhost:8301/lalezar/files/lalezar-latin-400-normal.woff2);unicode-range:U+0000-00FF}@font-face{font-family:Tajawal;font-weight:500 900;src:url(http://localhost:8301/tajawal/files/tajawal-arabic-700-normal.woff2)}`;document.head.append(s)})"""
E=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def mk(u,w=390,h=780):
        g=b.new_context(viewport={'width':w,'height':h},has_touch=w<900).new_page();g.add_init_script(FONT);g.on('pageerror',lambda e:E.append(str(e)));g.route('**/fonts.g*/**',lambda r:r.abort());g.goto('http://localhost:8200/?as='+u);g.wait_for_selector('.onc');return g
    A=mk('u1');sh=lambda n,f=False:(A.wait_for_timeout(450),A.evaluate('document.fonts.ready.then(()=>1)') and A.screenshot(path='/home/claude/taqyeemz/dev/shots/'+n+'.png',full_page=bool(f)))
    A.evaluate("N.set('ashz/u1',{n:N.me.n,best:17,runs:142,wins:0,sw:0}),N.set('ext/u1',{tb:0,ta:0,aw:3,ag:14,ap:8,xg:4})")
    B=mk('u2');B.evaluate("N.set('fr/u1/u2',null),N.set('fr/u2/u1',null)");B.wait_for_timeout(200);B.evaluate("FRD.ask('u1',{})");A.wait_for_timeout(400)
    A.evaluate("scrollTo(0,0)");sh('m_home');A.click('#mnb');sh('m_menu');A.click('#mnu [data-v=sets]');sh('m_sets',1);A.evaluate("A.nav('frnd')");sh('m_fr',1)
    A.click('#nav [data-v=tro]');sh('m_tro',1);A.click('.tgc[data-v=z]');sh('m_z',1);A.evaluate("scrollTo(0,0)");A.click('[data-a=trn][data-v="1"]');sh('m_a',1)
    A.click('[data-a=trn][data-v="1"]');A.click('[data-a=trn][data-v="1"]');sh('m_r',1);A.evaluate("A.trg_('z')");A.click('.tq_.hv_');sh('m_det');A.click('[data-a=trw]');A.wait_for_timeout(200);print('worn',A.evaluate("document.querySelector('#trd_ .go').textContent"));A.keyboard.press('Escape')
    A.evaluate("A.nav('home');A.nav('prof')");sh('m_prof',1);A.evaluate("A.pgm('z,محمد')");sh('m_pgm',1);A.evaluate("A.cmp('')");sh('m_cmp',1)
    A.set_viewport_size({'width':1280,'height':800});
    for k in['home','tro','sets']:A.evaluate(f"A.nav('{k}')");sh('m_pc_'+k)
    A.evaluate("A.trg_('z')");sh('m_pc_z')
    print(E)

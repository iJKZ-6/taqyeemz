# the menu, the swipe, the back button and the back gesture
exec(open('t21.py').read().split("    A=mk('u1')")[0]+r"""
    A=mk('u1');S=lambda:A.evaluate("S.scr+(S.scr==='trog'?':'+S.trk:'')")
    A.click('#mnb');A.evaluate("history.back()");A.wait_for_timeout(400);print('menu closed by the back gesture',A.locator('#mnu').count(),S())
    A.click('#nav [data-v=tro]');A.click('.tgc[data-v=a]');sw="(d)=>{const t=(k,x)=>{const o=new Touch({identifier:1,target:app,clientX:x,clientY:400});document.dispatchEvent(new TouchEvent(k,{touches:k==='touchend'?[]:[o],changedTouches:[o],bubbles:true}))};t('touchstart',190);t('touchend',190+d)}"
    A.evaluate(sw,120);a=S();A.evaluate(sw,-120);A.evaluate(sw,-120);b=S();A.evaluate(sw,20);print('swipe',a,b,'small move',S());A.click('[data-v="trf,left"]');A.wait_for_timeout(100);print('filter',A.locator('.tq_').count(),A.locator('.tq_.hv_').count())
    A.click('.bkb');print('back',S());A.evaluate("A.nav('home')")
    A.evaluate("A.nav('prof')");A.evaluate("A.pgm('z,محمد')");A.click('[data-a=tgm_]');print(S());A.click('.bkb');print(S());A.click('.bkb');print(S());A.click('.bkb');print(S())
    A.click('#mnb');A.click('#mnu [data-a=msnd]');print('sound',A.evaluate("S.snd"));A.click('#mnu [data-a=msnd]');A.click('#mnu [data-v=sty]');A.wait_for_timeout(200);A.click('[data-a=st][data-v=neon]');print('style',A.evaluate("document.documentElement.dataset.st"),S());A.click('[data-a=st][data-v=classic]')
    A.click('#mnb');A.click('#mnu [data-v=news]');A.wait_for_timeout(300);A.screenshot(path='shots/m_news.png');A.click('#news .go')
    A.evaluate("RM.create()");A.wait_for_selector('.codeb');A.wait_for_timeout(300);A.screenshot(path='shots/m_room.png');A.click('#mnb');A.click('#mnu [data-v=frnd]');A.wait_for_timeout(200);print('room bar',A.inner_text('#bar'));A.screenshot(path='shots/m_roomfr.png');A.evaluate("RM.leave()");A.wait_for_timeout(300)
    A.evaluate("A.nav('gone')");A.wait_for_timeout(200);A.evaluate("A.mode('setup')");A.wait_for_timeout(300);A.screenshot(path='shots/m_setup.png');A.evaluate("A.nav('gten')");A.wait_for_timeout(300);A.screenshot(path='shots/m_ten.png');A.evaluate("A.mode('axin')");A.wait_for_timeout(300);print('Ashz has no menu button',A.locator('#mnb').count());A.screenshot(path='shots/m_axin.png');A.evaluate("A.nav('hall')");A.wait_for_timeout(300);A.screenshot(path='shots/m_hall.png');print(E)
""")

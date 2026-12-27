exec(open('t21.py').read().split("    A=mk('u1')")[0]+r"""
    P=[mk(f'u{i}') for i in(1,2,3,4)];A,B,C,D=P;S='/home/claude/taqyeemz/dev/shots/'
    sh=lambda g,n:g.screenshot(path=S+n+'.png')
    A.evaluate("RM.create()");A.wait_for_function("RM.data()");c=A.evaluate("RM.code()")
    for g in P[1:]: g.evaluate("c=>RM.join(c)",c);g.wait_for_function("RM.data()")
    A.wait_for_timeout(300);A.evaluate("S.rounds=3;S.timer=0;A.rset('rmode,setup')");A.evaluate("A.start()");A.wait_for_timeout(700);sh(B,'p_int');A.wait_for_timeout(1900);print('gone',B.locator('#int').count())
    A.click('[data-a=cat][data-v=a]')
    for i,g in enumerate(P):
        g.wait_for_selector('[data-a=pass],[data-a=open]');g.click('[data-a=pass]');g.wait_for_timeout(200)
        if g.locator('[data-a=nomod]').count(): g.click('[data-a=nomod]')
        g.evaluate(f"document.querySelectorAll('.num').forEach((e,k)=>{{e.value={60+i*8}+k;e.dispatchEvent(new Event('input',{{bubbles:true}}))}})")
        g.wait_for_timeout(100);
        if i==2:A.wait_for_timeout(200);sh(A,'p_wait')
        g.click('#next')
    A.wait_for_selector('[data-a=reveal]');A.wait_for_timeout(300);sh(A,'p_talk');A.click('[data-a=reveal]');A.wait_for_timeout(700);sh(A,'p_r1');A.wait_for_selector('.up .jd',timeout=8000);A.wait_for_timeout(140);sh(A,'p_r2');A.wait_for_timeout(1200);sh(A,'p_r3')
    A.set_viewport_size({'width':1280,'height':800});A.wait_for_timeout(300);sh(A,'p_pc');A.set_viewport_size({'width':390,'height':780})
    A.evaluate("S.G.round=S.G.rounds");
    for k in range(6):
        if A.locator('[data-a=nextk]:not([disabled])').count():A.click('[data-a=nextk]');A.wait_for_timeout(2300)
    for a in('toboard','round'):
        if A.locator(f'[data-a={a}]').count():A.wait_for_timeout(500);A.locator(f'[data-a={a}]').click(timeout=15000)
    A.wait_for_timeout(1500);sh(A,'p_fin');A.evaluate("A.again()");A.wait_for_timeout(300);A.evaluate("A.rset('rmode,disc')");A.evaluate("A.start()");A.wait_for_timeout(500);sh(B,'p_rd');A.evaluate("A.tkrand()");A.wait_for_timeout(700);sh(B,'p_tg');A.evaluate("RM.push('lobby')");A.wait_for_timeout(300)
    A.evaluate("A.rset('rmode,dira')");A.evaluate("A.start()");A.wait_for_timeout(1400);sh(B,'p_dira');A.wait_for_timeout(1500);print('dira',B.evaluate("DU.W&&DU.W.ph"),B.locator('#int').count());print(E)
""")

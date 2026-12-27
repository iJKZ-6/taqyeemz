exec(open('t21.py').read().split("    A=mk('u1')")[0]+r"""
    P=[mk(f'u{i}') for i in(1,2)];A,B=P;S='/home/claude/taqyeemz/dev/shots/'
    sh=lambda g,n:g.screenshot(path=S+n+'.png')
    A.evaluate("A.nav('garch')");A.wait_for_timeout(300);sh(A,'q_page')
    A.evaluate("RM.create()");A.wait_for_function("RM.data()");c=A.evaluate("RM.code()");B.evaluate("c=>RM.join(c)",c);B.wait_for_function("RM.data()");A.wait_for_timeout(300)
    A.evaluate("S.ars='';A.rset('rmode,arch')");A.evaluate("A.rset('arn,3')");A.evaluate("A.start()");A.wait_for_selector('.avw.wait');A.wait_for_timeout(450);sh(A,'q_w1');A.wait_for_timeout(3000);sh(A,'q_w2')
    T=lambda:A if A.evaluate("AU.W.turn")=='u1' else B
    ans=lambda g,ok,d=0:g.evaluate("([ok,d])=>{const F=AU.F||null;return 0}",[ok,d])
    g=T();g.click('[data-a=ago]');A.wait_for_function("AU.W.ph==='ask'");A.wait_for_timeout(150);sh(A,'q_f1');A.wait_for_timeout(900);sh(A,'q_f2')
    g=T();s=g.evaluate("AU.W.s");g.click('.asl.my');A.wait_for_function("s=>AU.W.s>s",arg=s);A.wait_for_timeout(120);sh(A,'q_o1')
    v="(()=>{const F=AU.F,x=F.sl[F.tg];return ARC.val(ARC.D.K[F.k],x)})()"
    def answer(d,ok):
        g=T();val=A.evaluate(v)
        if not ok: val=(val+1)%50
        g.click('[data-a=aan]');nm=g.evaluate("v=>ARC.D.P[v]",val);g.fill('#aqi',nm);g.wait_for_timeout(150);g.evaluate("v=>document.querySelector(`.aql [data-i='${v}']`).click()",val)
        if d:g.click('.adb')
        g.click('#arq .go')
    answer(0,1);A.wait_for_function("AU.W.ph==='rev'");A.wait_for_timeout(380);sh(A,'q_g1');A.wait_for_timeout(350);sh(A,'q_g2');A.wait_for_timeout(1900);sh(A,'q_g3');print('overlay still in the way',A.evaluate("(()=>{const e=document.querySelector('.agl_');return e?getComputedStyle(e).visibility:'none'})()"))
    A.click('[data-a=aok]');A.wait_for_function("AU.W.ph==='wait'");g=T();g.click('[data-a=ago]');A.wait_for_function("AU.W.ph==='ask'");A.wait_for_timeout(300);answer(1,0);A.wait_for_function("AU.W.ph==='rev'");A.wait_for_timeout(620);sh(B,'q_x')
    A.click('[data-a=aok]');A.wait_for_function("AU.W.ph==='wait'");g=T();g.click('[data-a=ago]');A.wait_for_function("AU.W.ph==='ask'");A.wait_for_timeout(300);answer(0,1);A.wait_for_function("AU.W.ph==='rev'");A.wait_for_timeout(300);A.click('[data-a=aok]');A.wait_for_timeout(600)
    print(A.evaluate("AU.W.ph"));A.wait_for_timeout(600);sh(A,'q_over')
    A.set_viewport_size({'width':1280,'height':800});A.wait_for_timeout(300);sh(A,'q_pc');A.set_viewport_size({'width':360,'height':640});A.evaluate("A.aag()");A.wait_for_timeout(3000);T().click('[data-a=ago]');A.wait_for_timeout(1300);sh(A,'q_s');print(E)
""")

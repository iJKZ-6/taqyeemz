# can every word be read? contrast of all visible text on every page in every style
exec(open('t21.py').read().split("    A=mk('u1')")[0]+r"""
    A=mk('u1');A.emulate_media(reduced_motion='reduce');bad={}
    JS='''()=>{const P=s=>{const c=document.createElement('canvas').getContext('2d');c.fillStyle='#000';c.fillStyle=s;c.clearRect(0,0,1,1);c.fillRect(0,0,1,1);const d=c.getImageData(0,0,1,1).data;return[d[0],d[1],d[2],d[3]/255]},L=c=>{const f=c.slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]},mix=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1);
    const out=[],W=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=W.nextNode()){const t=n.textContent.trim();if(!t)continue;const e=n.parentElement;if(e.closest('svg,script,style,[hidden],[aria-hidden=true],:disabled,.vh'))continue;const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(!r.width||!r.height||s.visibility!=='visible'||r.right<0||r.left>innerWidth)continue;
      let st=[],x=e,img=0,op=1;while(x){const q=getComputedStyle(x);op*=+q.opacity;if(q.backgroundImage!=='none'){img=1;break}const b=P(q.backgroundColor);if(b[3]>0){st.push(b);if(b[3]>=1)break}if(x!==document.body&&(q.position==='absolute')&&x.previousElementSibling&&/svg/i.test(x.previousElementSibling.tagName)){img=1;break}x=x.parentElement}
      if(img||op<.3)continue;let bg=[255,255,255,1];st.reverse().forEach(b=>bg=mix(b,bg));const c=mix(P(s.color),bg),a=L(c),b=L(bg),k=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(k<3)out.push((e.className&&typeof e.className==='string'?e.className:e.tagName)+' < '+(e.parentElement.className||e.parentElement.tagName)+' | '+t.slice(0,24)+' | '+k.toFixed(1))}return[...new Set(out)]}'''
    def ck(n):
        A.wait_for_timeout(120)
        for x in A.evaluate(JS): bad.setdefault(x.split(' | ')[0],set()).add(n+': '+x.split(' | ',1)[1])
    A.evaluate("N.set('ashz/u1',{n:N.me.n,best:17,runs:142,wins:1,sw:1}),N.set('ext/u1',{tb:0,ta:0,aw:3,ag:14,ap:8,xg:4})");A.wait_for_timeout(300)
    for st in ['classic','island','west','neon','horror','samurai']:
        A.evaluate(f"S.st='{st}';S.tq='';S.tl=''")
        for k in ['home','rooms','tro','trog','prof','frnd','sets','hall','log','garch','gdira','grate','gone','gten','graya','cmp','rep','disc','setup','axin','pgm']:
            A.evaluate(f"S.pf='';S.G=null;show('{k}')");ck(st+' '+k)
        A.evaluate("show('disc');S.tq='gt';show('disc',1)");ck(st+' search');A.evaluate("S.tq='';S.tl='h';show('disc',1)");ck(st+' list');A.screenshot(path='shots/v_'+st+'.png',full_page=True);A.evaluate("tOpen(40)");ck(st+' tg')
        A.evaluate("S.names=['محمد','سعود_9','Faisal','نايف'];S.mods={dbl:1,spy:1,sab:1,hilo:1,bet:1,shield:1};S.rounds=3;A.start();INT.off()");ck(st+' cat');A.evaluate("A.cat('a')");ck(st+' intro');A.evaluate("A.pass()");ck(st+' pass');A.evaluate("A.open()");ck(st+' mods');A.evaluate("A.mod('dbl')");ck(st+' modc');A.evaluate("A.back&&A.nomod()");ck(st+' guess')
        A.evaluate("S.G.pans=S.names.map((_,i)=>[60+i,70+i*2,80]);S.G.um={};show('talk')");ck(st+' talk');A.evaluate("A.reveal()");A.wait_for_timeout(300);ck(st+' reveal');A.evaluate("A.nextk();A.nextk&&S.G.k<2&&A.nextk()");A.wait_for_timeout(200);A.evaluate("show('board')");ck(st+' board');A.evaluate("show('final')");ck(st+' final')
        A.evaluate("S.G=null;MNU.open()");ck(st+' menu');A.evaluate("MNU.close();RM.create()");A.wait_for_selector('.codeb')
        for m in ['setup','arch','dira','disc']:A.evaluate(f"A.rset('rmode,{m}')");ck(st+' room '+m)
        A.evaluate("RM.leave()");A.wait_for_timeout(200)
    A.evaluate("S.st='classic'")
    for k,v in bad.items(): print(k,len(v),sorted(v)[:3])
    print(E)
""")

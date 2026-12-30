// تقييمز: what is counted quietly while people play. trophies, each player's analysis, and the "تحديث" screen.
// ext/<uid>: numbers that only go up, the trophies are read from them.  an/<uid>/<game>: one small summary per game
const EX=new Map(),AN=new Map();
const ext_=n=>EX.get(UID.get(n))||{};
// every write reads the latest first and waits for the one before it, so two phones or a quick finish never lose a count
const CT=(()=>{let chain=Promise.resolve(),seen=null,rdy={},at=0,q=[],on=0;const js=x=>{try{return JSON.parse(x)||{}}catch(e){return{}}};
  const up=p=>{const o={...(EX.get(N.uid)||{})},w={};Object.entries(p).forEach(([k,v])=>{if(v)w[k]=o[k]=(o[k]||0)+v});if(!Object.keys(w).length)return;EX.set(N.uid,o);N.quiet('upd','ext/'+N.uid,w);check()};
  const an=(g,f)=>{if(!N.me)return;chain=chain.then(async()=>{const o=js(await N.get('an/'+N.uid+'/'+g));f(o);const s=JSON.stringify(o);if(s.length>19000)return;await N.set('an/'+N.uid+'/'+g,s);AN.set(N.uid,{...(AN.get(N.uid)||{}),[g]:s})}).catch(()=>{})};
  // the attempts played before this update count once, as they stand
  const base=()=>{if(rdy.ashz&&rdy.ext&&ext_(N.me.n).tb==null){const v=xget(N.me.n).runs||0;EX.set(N.uid,{...(EX.get(N.uid)||{}),tb:v});N.quiet('upd','ext/'+N.uid,{tb:v})}};
  const mark=k=>{rdy[k]=1;if(rdy.ashz&&rdy.ext&&rdy.pro){base();check()}};
  // a new trophy: mine drops in from the top with a sound, a friend's in the same room is announced
  const names=n=>new Set(ALLT.filter(t=>got(all_(n),t)).map(t=>t.id));
  const check=()=>{if(!(rdy.ashz&&rdy.ext&&rdy.pro)||!N.me)return;const old=seen,now={};const L=[N.me.n,...(RM.on()?RM.mem().map(x=>x.n).filter(n=>n!==N.me.n):[])];L.forEach(n=>now[n]=names(n));seen={...(seen||{}),...now};let last=null;try{last=JSON.parse(localStorage.getItem(KEY+'-tro-'+N.uid))}catch(e){}
    const mine=now[N.me.n],was=old?old[N.me.n]:last&&new Set(last);try{localStorage.setItem(KEY+'-tro-'+N.uid,JSON.stringify([...mine]))}catch(e){}
    if(was)q.push(...ALLT.filter(t=>mine.has(t.id)&&!was.has(t.id)));else q.push(...ALLT.filter(t=>t.q==='at'&&mine.has(t.id)).slice(-1));
    if(old)L.slice(1).forEach(n=>{if(!old[n])return;const f=ALLT.find(t=>now[n].has(t.id)&&!old[n].has(t.id));if(f)toast(`${n} فتح تروفي "${f.n}"`)});pop()};
  const pop=()=>{if(on||!q.length)return;if(DU.quiet&&DU.quiet()||S.scr==='tplay')return void setTimeout(pop,4000);on=1;q=q.filter((t,i)=>q.findIndex(x=>x.id===t.id)===i);const t=q.shift(),e=document.createElement('div');e.className='trp t_'+t.tr;e.setAttribute('role','status');e.innerHTML=`${troArt(t,N.me.n)}<div><small>تروفي ${TRN[t.tr]}</small><b>${esc(t.n)}</b><span>${need(t.q,t.v)}</span></div>`;document.body.append(e);setTimeout(()=>sfx('loot'),120);setTimeout(()=>e.classList.add('out'),4200);setTimeout(()=>{e.remove();on=0;pop()},4700)};
  const load=async force=>{if(!force&&Date.now()-at<3e4)return;at=Date.now();try{const v=await N.get('an')||{};AN.clear();Object.entries(v).forEach(([k,x])=>AN.set(k,x));if(['prof','hall','cmp','rep','pgm'].includes(S.scr)&&!(document.activeElement&&/INPUT|SELECT/.test(document.activeElement.tagName))){const y=scrollY;draw();scrollTo(0,y)}}catch(e){at=0}};
  return{up,an,mark,check,load,get:(n,g)=>js((AN.get(UID.get(n))||{})[g]),of:(id,g)=>js((AN.get(id)||{})[g])}})();
// ---- one step back: every page remembers where it was opened from, and how far down it was
const NAVI=(()=>{const ROOT=['home','rooms','room','tro'],P_=['home','rooms','room','tro','trog','frnd','sets','prof','pgm','hall','log','garch','graya','gdira','grate','gone','gten','cmp','rep','note','nbox','axin','setup','disc','logos'];let st=[],cur=null;const kp=()=>{try{sessionStorage.setItem(KEY+'-nav',JSON.stringify([st,cur]))}catch(e){}};try{const x=JSON.parse(sessionStorage.getItem(KEY+'-nav'));if(x&&Array.isArray(x[0])){st=x[0];cur=x[1]}}catch(e){}
  const mk=s=>({s,pf:S.pf||'',pg:S.pg||'',c:s==='cmp'?S.cmp||'':'',tb:s==='trog'?S.trk||'z':''}),key=e=>[e.s,e.pf,e.pg&&e.s==='pgm'?e.pg:'',e.c].join('|');
  const to=s=>{const n=mk(s);if(cur&&P_.includes(cur.s)&&key(cur)!==key(n)){cur.y=scrollY;st.push(cur);try{history.pushState({t:1},'')}catch(e){}}const i=st.findIndex(e=>key(e)===key(n));if(i>=0)st.length=i;if(s==='home'||s==='room'||s==='rooms')st=[];if(st.length>25)st.shift();cur=n;kp()};
  const back=()=>{let e=st.pop();while(e&&(e.s==='room')!==RM.on()&&(e.s==='room'||e.s==='home'))e=st.pop();if(!e){if(RM.on())return RM.back();if(S.scr==='home')return;const u=S.scr==='tres'?'gten':'home';S.X=null;S.pf='';return show(u)}
    if(e.s==='room')return RM.back();S.X=null;if(!RM.on())S.G=null;S.pf=e.pf;S.pg=e.pg;if(e.c)S.cmp=e.c;if(e.tb)S.trk=e.tb;cur=e;S.scr=e.s;armed=false;kp();save();draw();scrollTo(0,e.y||0)};
  addEventListener('popstate',()=>{if(DHG.on){DHG.pop();return}if(RY.on){RY.pop();return}if(MNU.on||TRDT.on){MNU.close();TRDT.close();return}if(!LINKED||/^#room-/.test(location.hash))return;if(PLAY.includes(S.scr)){try{history.pushState({t:1},'')}catch(e){}return}if(S.scr==='tres'||st.length||S.scr!=='home')back()});
  return{to,back,has:()=>st.length>0,clear(){st=[];kp()},ROOT,get n(){return st.length}}})();
const bkI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',bkB=`<button class="bkb" data-a="bk_">${bkI}<span>رجوع</span></button>`;
const inc=(o,k,ok)=>{const a=o[k]=o[k]||[0,0];if(ok)a[0]++;a[1]++},plus=(o,k,v=1)=>{o[k]=(o[k]||0)+v},cap=(o,n)=>{const e=Object.entries(o);if(e.length<=n)return o;return Object.fromEntries(e.sort((a,b)=>b[1]-a[1]).slice(0,n))};

// ---- مواجهة Ashz: how long each choice took. never shown while playing, and thrown away if the page was hidden meanwhile
const AT=(()=>{let k='',t=0,bad=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)bad=1});
  return{see(X){if(X.demo||X.pick!=null)return;const c=X.step+':'+X.cur.join();if(c===k)return;k=c;t=Date.now();bad=X.tk===c||document.hidden?1:0;X.tk=c;save()},
    pick(X,ok){if(X.demo)return;const c=X.step+':'+X.cur.join(),ms=k===c&&!bad?Math.min(6e5,Date.now()-t):null;(X.lg=X.lg||[]).push([X.cur[X.pick],X.cur[1-X.pick],ok?1:0,ms,X.step])},
    end(X,won,quit){if(X.demo||!N.me||X.n!==N.me.n)return;if(X.step>0)CT.up({ta:1});const L=X.lg||[],sh=X.sh0?1:0,all=L.length&&L.every(x=>x[3]!=null)?L.reduce((a,x)=>a+x[3],0):null;
      CT.an('ax',o=>{plus(o,sh?'sn':'n');plus(o,sh?'ss':'st',X.step);if(quit)plus(o,'q');if(!sh){o.f=o.f||{};if(!won&&!quit)plus(o.f,X.step);o.l=[...(o.l||[]),X.step].slice(-40)}
        o.z=o.z||{};o.c=o.c||{};o.g=o.g||{};L.forEach(([p,w,ok,ms,st])=>{const a=DATA[p],b=DATA[w];if(!a||!b)return;inc(o.z,zi(st),ok);[...new Set([...a.c,...b.c])].forEach(c=>inc(o.c,c,ok));if(!ok)plus(o.g,p);if(ms!=null){plus(o,'tm',ms);plus(o,'tn');if(ok&&ms>250&&(o.bt==null||ms<o.bt))o.bt=ms}});o.g=cap(o.g,150);
        if(won&&all!=null&&(o.wt==null||all<o.wt))o.wt=all;const ten=L.filter(x=>x[4]<10&&x[2]);if(X.step>=10&&!sh&&ten.length>=10){const f=L.filter(x=>x[4]<10);if(f.every(x=>x[3]!=null)){const s=f.reduce((a,x)=>a+x[3],0);if(o.t10==null||s<o.t10)o.t10=s}}})}}})();

// ---- الأرشيف: each phone counts its own player. trophies need a person on the other side
const RT=(()=>{const st=()=>S.rt_=S.rt_||{};
  return{arch(W,F,ms){const me=N.uid,p=W.ps.find(x=>x.id===me);if(!p)return;const s=st(),o=W.ps.find(x=>x.id!==me),bot=!!o.bot;
      if(s.g!==W.gid){Object.assign(s,{g:W.gid,d:0,bad:0,n:0,r:-1,e:0,ms:[]});CT.an('ar',a=>plus(a,'s'))}
      s.d=Math.max(s.d,W.sc[o.id]-W.sc[me]);
      if(W.ph==='rev'&&s.r!==W.rd){s.r=W.rd;const x=W.sl[W.tg],A=W.tr.filter(t=>t.u===me),good=A.some(t=>t.g),open=W.sl.filter(y=>y.o).length,comp=W.sl[0].v,yr=+String(W.sl[1].v).slice(0,4),D=ARC.D,gi=D.G.findIndex(g=>g.includes(comp)),gk=ARC.GK[gi];s.n+=A.length;s.bad+=A.filter(t=>!t.g).length;
        if(good&&!bot)CT.up({ag:x.t==='g'?1:0,ap:x.t==='p'?1:0,as:gk==='ksa'?1:0,ah:yr<2000?1:0,ad:A.some(t=>t.g&&t.d)?1:0,af:open<=2?1:0});
        const T=(s.ms||[]).splice(0),k=F?F.k:null,none=!W.res.u||W.res.why==='dare';if(A.length||F)CT.an('ar',a=>{a.t=a.t||{};a.gr=a.gr||{};A.forEach(t=>{inc(a.t,x.t,t.g);if(gk)inc(a.gr,gk,t.g)});if(good){plus(a,'op',open);plus(a,'on')}T.forEach(m=>{plus(a,'tm',m);plus(a,'tn')});if(k!=null){if(none){a.nk=a.nk||{};plus(a.nk,k);a.nk=cap(a.nk,300)}else if(open<=3){a.ez=a.ez||{};plus(a.ez,k);a.ez=cap(a.ez,300)}}})}
      if(W.ph==='over'&&!s.e){s.e=1;const w=W.win===me;if(w&&!bot)CT.up({aw:1,ac:s.d>=10?1:0,an:s.n>0&&!s.bad?1:0});const d=s.d;CT.an('ar',a=>{plus(a,'e');if(bot){a.b=a.b||{};inc(a.b,o.bot-1,w)}else{plus(a,'g');if(w)plus(a,'w');a.vs=a.vs||{};inc(a.vs,o.id,w)}if(w&&d>(a.cb||0))a.cb=d})}save()},
    said(ms){const s=st();if(ms<6e5)(s.ms=s.ms||[]).push(ms)},
    dira(W){const p=W.pl[N.uid];if(!p)return;const s=st();if(s.dg!==W.gid){s.dg=W.gid;s.de=0;CT.an('di',a=>plus(a,'s'));save()}
      if(W.win&&!s.de){s.de=1;save();const k=!!p.ex,w=k===(W.win==='k'),b=Object.keys(W.pl).some(u=>/^bot/.test(u)),host=RM.host(),n=W.ord.length,nt=W.nt;CT.an('di',a=>{plus(a,'e');plus(a,b?'bg':'g');if(w)plus(a,b?'bw':'w');if(!b)inc(a,k?'k':'t',w);if(!p.al)plus(a,'dead');if(host){a.h=a.h||{};inc(a.h,(b?'b':'')+n,W.win==='t');plus(a,'nt',nt)}})}},
    rate(p){const h=S.G&&S.G.hist?S.G.hist.filter(x=>x.n===N.me.n):[];CT.an('rt',a=>{plus(a,'g');if(p.w)plus(a,'w');plus(a,'x',+p.x||0);h.forEach(x=>{plus(a,'dn');plus(a,'ds',x.d);plus(a,'bs',x.v-x.s);if(!a.wg||x.d>a.wg[1])a.wg=[x.a,x.d]})})}}})();

// ---- a newer version is out: everybody gets one screen with one button, between games and never in the middle of one
const UP=(()=>{const cur=(/\?v=(\w+)/.exec(document.currentScript.src)||[])[1]; // this file's own stamp: the files after it are not in the page yet
  let nw='',at=0,op=0;
  // the phone's connection may still be asleep when the page comes back, so a failed look is tried again soon and never uses up the wait
  let busy=null,tr=0;const look=force=>busy||(!cur||document.hidden||!force&&Date.now()-at<3e4?Promise.resolve(nw?1:0):busy=ask(force).finally(()=>busy=null)),ask=async force=>{let v='';try{const c=new AbortController(),k=setTimeout(()=>c.abort(),5000),t=await fetch('index.html?n='+Date.now(),{cache:'no-store',signal:c.signal}).then(r=>r.ok?r.text():'');clearTimeout(k);v=(/stats\.js\?v=(\w+)/.exec(t)||[])[1]||''}catch(e){}
    if(!v){if(tr++<6)setTimeout(()=>look(1),2000);return -1}tr=0;at=Date.now();if(v===cur){nw='';return 0}nw=v;show_(force===2);return 1};
  const free=()=>!RY.on&&!PLAY.includes(S.scr)||S.scr==='axs'&&S.X&&S.X.rec;
  const show_=f=>{if(!nw||op||!LINKED||!free())return;let t=0;try{t=+sessionStorage.getItem('up-'+nw)||0}catch(e){}if(!f&&Date.now()-t<6e4)return;op=1;const e=document.createElement('div');e.id='upd';e.innerHTML=`<div role="alertdialog" aria-modal="true" aria-labelledby="uph"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M52 32a20 20 0 1 1-6-14M47 6v13H34" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg><h2 id="uph">نزل تحديث جديد!</h2><p>حدّث الصفحة الحين عشان <b>ما تضيع أرقامك وإحصائياتك</b>، ويجيك كل جديد.</p><button class="go">تحديث</button></div>`;document.body.append(e);const b=e.querySelector('.go');b.onclick=()=>{b.disabled=true;b.textContent='نحدّث…';try{sessionStorage.setItem('up-'+nw,Date.now())}catch(x){}save();location.replace(location.pathname+'?u='+nw+location.hash)};b.focus({preventScroll:true})};
  setInterval(()=>look(),6e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(look,400)});['pageshow','online','focus'].forEach(k=>addEventListener(k,()=>setTimeout(look,400)));setTimeout(look,8e3);
  return{show(){show_();look()},look,_t(v){nw=v;show_()}}})();

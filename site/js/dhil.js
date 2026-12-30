// ظلّك: the game lives on its own page inside a frame. here: opening it, the player's progress in his account, and the counts of every match
const DHG=(()=>{
  let fr=null,cb=null,sv={},tm=0,ld=0,pend=null,px=0;const ver=(/\?v=(\w+)/.exec(document.currentScript.src)||[])[1]||Date.now(),key=()=>'dhil-of-'+N.uid,P=x=>{try{return JSON.parse(x)||{}}catch(e){return{}}};
  const edge=()=>{const e=document.createElement('div');e.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)';document.body.append(e);const c=getComputedStyle(e),r=[c.paddingTop,c.paddingBottom];e.remove();return r};
  const vars=()=>{try{const[a,b]=edge(),s=fr.contentDocument.documentElement.style;s.setProperty('--sat',a);s.setProperty('--sab',b)}catch(e){}};
  const tint=on=>{const m=document.querySelector('meta[name=theme-color]');if(m){m.dataset.o=m.dataset.o||m.content;m.content=on?'#1b0c31':m.dataset.o}document.documentElement.classList.toggle('dho',on);const y=scrollY;requestAnimationFrame(()=>{scrollTo(0,y+1);requestAnimationFrame(()=>scrollTo(0,y))})};
  // the copy on this phone and the one in the account: the later one is the right one
  // the ten challenges are ten trophies on the site. the counts only ever go up
  const bits=n=>{let c=0;for(;n;n&=n-1)c++;return c},tro=()=>{const p=sv.road;if(!p||!N.uid)return;const k=p.k||{},v={hg:Math.min(10,k.g||0),hp:k.p?1:0,hr:Math.min(5,k.r||0),ht:Math.min(3,k.t||0),ho:k.o?1:0,hs:k.s?1:0,he:k.e?1:0,hm:bits(p.m||0),hf:Math.min(3,(p.f||[]).length),hj:p.w&&p.w.j?1:0},e=ext_(N.me.n),d={};Object.keys(v).forEach(q=>{const x=v[q]-(e[q]||0);if(x>0)d[q]=x});if(Object.keys(d).length)CT.up(d)};
  const push=()=>{tro();clearTimeout(tm);tm=0;N.quiet('set','me/'+N.uid+'/dhil',JSON.stringify(sv))};
  const open=async()=>{if(fr||ld)return;ld=1;let a={};try{a=P(await Promise.race([N.get('me/'+N.uid+'/dhil'),new Promise(r=>setTimeout(r,4000,null))]))}catch(e){}let b={};try{b=P(localStorage.getItem(key()))}catch(e){}ld=0;sv=(b.at||0)>(a.at||0)?b:a;fr=document.createElement('iframe');fr.id='dhf';fr.title='ظلّك';fr.allow='autoplay';fr.onload=()=>{vars();fr.contentWindow.focus()};fr.src='dhil/index.html?v='+ver;tint(true);document.body.append(fr);try{history.pushState({t:1},'')}catch(e){}};
  const at=p=>{if(p===px)return;px=p;N.quiet('set','presence/'+N.uid+'/dh',p||null)},fromIn=m=>Math.abs(Date.now()-(m.at||0))<9e4;const close=()=>{if(!fr)return;try{cb&&cb.bye&&cb.bye()}catch(e){}at(0);if(tm)push();fr.remove();fr=null;cb=null;tint(false);draw()};
  window.DHIL={saved:()=>sv,keep(o){sv={...o,at:Date.now()};try{localStorage.setItem(key(),JSON.stringify(sv))}catch(e){}clearTimeout(tm);tm=setTimeout(push,1500)},close,ready:c=>{cb=c;vars();at(1);if(pend){const p=pend;pend=null;setTimeout(()=>cb&&cb.net(p[0],p[1],1),400)}},get me(){return N.uid},at,here:u=>!!(PRES[u]&&PRES[u].on),
    // friends first by who is here
   
    friends:()=>Object.keys(USERS).filter(u=>u!==N.uid&&isF(u)).map(u=>({u,n:USERS[u].n,on:PRES[u]&&PRES[u].on?1:0,p:PRES[u]&&PRES[u].dh||0})).sort((a,b)=>b.on-a.on||b.p-a.p),
    send:(u,o)=>N.quiet('set','invites/'+u+'/'+N.uid,{k:'dh',n:N.me.n,at:N.TS,...o}),
    done:r=>CT.an('dh',o=>{const w=r.sc[0]>r.sc[1]?0:r.sc[0]<r.sc[1]?1:2;plus(o,'n');plus(o,'g',r.g);plus(o,'x',r.x);[['v',r.k],['m',r.m],['c',r.me]].forEach(([k,i])=>{const q=o[k]=o[k]||{};q[i]=q[i]||[0,0,0];q[i][w]++});if(r.r)plus(o,'rd');if(r.f)plus(o,'fr');else{const q=o.d=o.d||{};q[r.l]=q[r.l]||[0,0,0];q[r.l][w]++}o.l=[...(o.l||[]),[r.k,r.sc[0],r.sc[1]]].slice(-40)})};
  addEventListener('pagehide',()=>{if(tm)push()});
  const got=(u,m)=>{if(!isF(u)||!fromIn(m))return;m={...m,n:(USERS[u]||{}).n||m.n};if(cb)return cb.net(u,m);if(m.t==='ask'){if(RY.on||RM.on())return window.DHIL.send(u,{t:'busy',q:m.q});INV={dh:1,n:m.n,u,m};invDraw();sfx('gold');clearTimeout(got.t);got.t=setTimeout(()=>{if(INV&&INV.dh){INV=null;invDraw()}},45e3)}else if(m.t==='x'&&INV&&INV.dh&&INV.u===u){INV=null;invDraw()}},
    ans=y=>{const i=INV;INV=null;invDraw();if(!i||!i.dh)return;if(!y)return window.DHIL.send(i.u,{t:'no',q:i.m.q});pend=[i.u,i.m];open()};
  return{open,got,ans,get px(){return px?{dh:px}:{}},get on(){return!!fr},pop(){if(cb&&cb.back()){try{history.pushState({t:1},'')}catch(e){}return}close()},art:()=>'<div class="dhart" aria-hidden="true"><img src="dhil/art.webp" alt=""></div>'}})();
Object.assign(A,{dhok(){DHG.ans(1)},dhno(){DHG.ans(0)}});

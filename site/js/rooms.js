// تقييمز: rooms. The host's device runs the game; everyone else follows the same state live.
const RM=(()=>{
  let R=null,busy='',wasOn=false;
  const m={on:()=>!!R,host:()=>!!R&&R.d&&R.d.host===N.uid,code:()=>R&&R.code,data:()=>R&&R.d};
  const P_=()=>'rooms/'+R.code,mem=()=>Object.entries((R.d&&R.d.mem)||{}).map(([id,x])=>({id,...x})).sort((a,b)=>(a.at||0)-(b.at||0));
  m.mem=mem;m.hostUp=()=>{const h=R.d.mem&&R.d.mem[R.d.host];return !!(h&&h.on)};m.hostName=()=>((R.d.mem||{})[R.d.host]||{}).n||'الرئيس';
  const AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',mk=()=>Array.from({length:4},()=>AB[Math.random()*AB.length|0]).join('');
  const setts=()=>JSON.stringify({mode:S.rmode||'setup',rounds:S.rounds,who:S.rwho||'host',mods:S.mods,gold:S.gold,streak:S.streak,near:S.near,timer:S.timer,flop:S.flop,dch:!!S.dch,dmx:!!S.dmx,dmr:!!S.dmr,dnr:!!S.dnr,dva:!!S.dva,dst:!!S.dst,...Object.fromEntries(DR.SP.map(k=>['dt'+k,S['dt'+k]!==false])),dft:S.dft||0,arn:AU.v('arn'),art:AU.v('art'),arw:AU.v('arw'),arm:AU.v('arm'),ryt:S.ryt==null?60:S.ryt});
  m.set=()=>{try{return JSON.parse(R.d.set)}catch(e){return{}}};
  const mode_=()=>S.rmode||'setup';
  const slim=()=>JSON.stringify({...S.G,cur:null,pick:null,order:[]});
  const q=()=>S.G.gid+'-'+S.G.round+'-'+(S.G.sub||0);
  const here=()=>{if(!R)return;const p=P_()+'/mem/'+N.uid;N.quiet('set',p+'/on',true);N.bye(p+'/on',false).catch(()=>{});N.quiet('upd','presence/'+N.uid,{rm:R.code})};
  const drop=msg=>{const o=R;R=null;DU.stop();AU.stop();RY.stop();if(o){o.off&&o.off();N.nobye('rooms/'+o.code+'/mem/'+N.uid+'/on').catch(()=>{})}try{localStorage.removeItem(KEY+'-room')}catch(e){}N.quiet('upd','presence/'+N.uid,{rm:null});S.G=null;show('rooms');if(msg)toast(msg)};
  const listen=code=>{R={code,d:null,seq:0,off:null};try{localStorage.setItem(KEY+'-room',code)}catch(e){}R.off=N.on('rooms/'+code,sync,()=>drop('ما قدرنا نوصل للروم.'));here()};
  m.create=async()=>{S.dnr=false;let c=mk();for(let i=0;i<6&&await N.get('rooms/'+c);i++)c=mk();await N.set('rooms/'+c,{host:N.uid,at:N.TS,set:setts(),st:{ph:'lobby',n:1},mem:{[N.uid]:{n:N.me.n,on:true,at:Date.now()}}});listen(c)};
  m.join=async code=>{code=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,4);if(code.length<4)return'الكود 4 خانات.';if(R&&R.code===code)return m.back();if(R)await m.leave(true);
    const d=await N.get('rooms/'+code);if(!d)return'ما فيه روم بهالكود. تأكد منه من رئيس الجلسة.';
    try{await N.set('rooms/'+code+'/mem/'+N.uid,{n:N.me.n,on:true,at:(d.mem&&d.mem[N.uid]&&d.mem[N.uid].at)||Date.now()})}catch(e){return'ما تقدر تدخل هالروم.'}listen(code);return''};
  m.leave=async quiet=>{if(!R)return;const c=R.code,o=mem().filter(x=>x.id!==N.uid),host=m.host();const nx=o.find(x=>x.on);const p='rooms/'+c;R.off&&R.off();R.off=null;
    try{await N.nobye(p+'/mem/'+N.uid+'/on');if(host&&nx)await N.upd(p,{['mem/'+N.uid]:null,host:nx.id});else if(host){await N.set('guess/'+c,null).catch(()=>{});await N.set('spy/'+c,null).catch(()=>{});await N.set('dira/'+c,null).catch(()=>{});await N.set(p,null)}else await N.set(p+'/mem/'+N.uid,null)}catch(e){}
    if(quiet){R=null;S.G=null;DU.stop();AU.stop();RY.stop()}else drop('')};
  m.push=(ph,x={},st)=>{const n=Math.max(R.seq,(R.d&&R.d.st&&R.d.st.n)||0)+1;R.seq=n;R.ph=ph;const o={ph,n,...x};if(S.G&&!['dira','arch','raya','lobby','disc','tg'].includes(ph))o.g=slim();N.set(P_()+'/st',o).catch(()=>toast('الاتصال ضعيف. نحاول مرة ثانية…'));if(st!==false)enter(o)};
  function sync(d){if(!R)return;if(!d)return drop('انقفل الروم.');if(!d.mem||!d.mem[N.uid]){if(R.d)return drop('طلعت من الروم.');return}
    const first=!R.d,old=R.d;R.d=d;const st=d.st||{ph:'lobby',n:1};
    const sw=old&&old.host!==d.host&&[old.host,d.host].includes(N.uid);
    if(st.n>R.seq||sw&&st.ph!=='guess'){R.seq=st.n;enter(st)}else sw&&S.scr==='rwait'?draw():refresh(old);
    if(sw&&m.host()){const x=m.set();S.rmode=x.mode;S.rwho=x.who;['rounds','gold','streak','near','timer','flop','dch','dmx','dmr','dnr','dva','dst','dft','arn','art','arw','arm','ryt',...DR.SP.map(k=>'dt'+k)].forEach(k=>{if(x[k]!=null)S[k]=x[k]});if(x.mods)S.mods={...S.mods,...x.mods};if(st.ph==='lobby')draw()}
    mirror();DU.host();AU.host();RY.host();if(m.host())work()}
  function enter(st){R.ph=st.ph;R.q=st.q;R.qi=st.q||0;const g=st.g?JSON.parse(st.g):null;
    if(st.ph==='raya'){S.G=null;DU.stop();AU.stop();return RY.recv(st)}RY.stop();if(st.ph==='dira'){S.G=null;AU.stop();return DU.recv(st)}DU.stop();if(st.ph==='arch'){S.G=null;return AU.recv(st)}AU.stop();
    if(st.ph==='lobby'){S.G=null;return show('room')}
    if(st.ph==='disc'){S.G=null;return show(m.host()?'disc':'rdisc')}
    if(st.ph==='tg'){S.G=null;S.tg=st.i;if(!S.used.includes(st.i)){S.used.push(st.i);usave()}return show('tg')}
    if(!g)return show('room');S.G=g;S.G.order=g.turns.map((_,i)=>i);
    if(st.ph==='cat'){if(g.round===1)INT.go('rate',g.gid);return show('rcat')}
    if(st.ph==='talk')return show('rtalk');
    if(st.ph==='guess'){const i=g.turns.findIndex(x=>x.id===N.uid);g.games.forEach(x=>{if(!S.used.includes(x))S.used.push(x)});usave();if(i<0)return show('rwatch');S.G.turn=i;S.G.pans=[];if(m.isDone(N.uid))return show('rwait');
      if(S.rum&&S.rum.q===st.q){S.G.um[P()]=S.rum.m;if(S.rum.v)S.G.pans[S.rum.i]=S.rum.v}return show('intro')}
    show(st.ph)}
  // every finished game is copied into each player's own سجل الشلة, so it outlives the room
  function mirror(){const me=N.me.n,since=(R.d.mem[N.uid]||{}).at||0;S.mir=S.mir||[];let c=0;m.logs().forEach((x,id)=>{if(S.mir.includes(id))return;S.mir=[...S.mir,id].slice(-400);
      const p=(x.p||[]).find(y=>y.n===me);if(LG.has(id)||x.at<=(S.zero||0)||!p&&x.at<since)return;LG.set(id,x);c++;if(x.k)return void N.quiet('set','me/'+N.uid+'/log/'+id,JSON.stringify(x));N.quiet('set','me/'+N.uid+'/log/'+id,JSON.stringify(x));
      if(p){RT.rate(p);const b=earn(o=>({g:o.g+1,w:o.w+(p.w?1:0),x:o.x+(+p.x||0)})),f=fresh_(b);if(f.length)toast('انفتح لك: '+f.join('، '))}});if(c){lsave();save()}}
  m.isDone=id=>!!(R&&R.d&&R.d.done&&R.d.done[id]===R.q);
  m.spyT=()=>S.G.turns.filter(t=>t.id!==N.uid&&m.isDone(t.id)).map(t=>t.u);
  function refresh(old){const s=S.scr;if(['room','rwait','rcat','rtalk','rwatch','rdisc','mods','dira','arch','raya'].includes(s))return draw();
    if(s==='tg'&&JSON.stringify([old&&old.vote,old&&old.rate])!==JSON.stringify([R.d.vote,R.d.rate])&&document.activeElement.id!=='tsr')return draw();chrome()}
  // ---- host's side
  async function work(){const d=R.d,ph=R.ph;
    if(ph==='cat'&&d.pick&&d.pick.q===S.G.gid+'-'+S.G.round&&busy!==d.pick.q){busy=d.pick.q;return pickCat(d.pick.c)}
    if(ph==='guess'&&S.G&&S.G.turns.every(t=>m.isDone(t.id)))collect()}
  const pickCat=c=>{const g=S.G;g.cat=c;g.sub=0;deal();sendGuess()};
  const sendGuess=()=>{const g=S.G;g.pans=[];g.ans=[];g.um={};m.push('guess',{q:q()})};
  async function collect(){const k=R.q;if(!k||busy===k+'c')return;busy=k+'c';const base=JSON.parse(R.d.st.g);
    try{await N.set(P_()+'/open/'+k,true);const all=await N.get('guess/'+R.code+'/'+k)||{};const g=S.G=base;g.order=[];g.pans=[];g.um={};g.miss=[];
      g.turns.forEach((t,i)=>{let x=null;try{x=JSON.parse(all[t.id])}catch(e){}const ok=x&&Array.isArray(x.v)&&x.v.length===3&&x.v.every(v=>Number.isInteger(v)&&v>=0&&v<=100);g.pans[i]=ok?x.v:[50,50,50];if(!ok)g.miss.push(t.n);
        if(ok&&x.m&&MODS[x.m.k]&&!g.team&&g.left[t.u][x.m.k]>0){g.um[t.u]={...x.m,by:t.n};if(g.left[t.u][x.m.k]<50)g.left[t.u][x.m.k]--}});
      m.push('talk')}catch(e){busy='';toast('ما وصلت كل التخمينات. جرب مرة ثانية.')}}
  const toCat=async()=>{const g=S.G,who=S.rwho==='turn'?g.turns[ord()[0]].id:N.uid;await N.upd(P_(),{picker:who,pick:null});m.push('cat')};
  m.begin=()=>{const mode=S.rmode||'setup',on=mem().filter(x=>x.on).slice(0,mode==='dira'?13:10);if(mode==='dira')return DU.begin(on.map(x=>({id:x.id,n:x.n})));if(mode==='arch')return AU.begin(on.map(x=>({id:x.id,n:x.n})));if(mode==='raya')return RY.begin(on.map(x=>({id:x.id,n:x.n})));if(mode==='disc')return m.push('disc');
    const keep=[S.names,S.team];S.team=mode==='tsetup';S.names=(S.team?shuf(on):on).map(x=>x.n);if(S.team&&S.names.length<4){[S.names,S.team]=keep;return toast('طور الفريق يحتاج 4 متصلين أو أكثر.')}
    m.raw.start();[S.names,S.team]=keep;const by=new Map(on.map(x=>[x.n,x.id]));S.G.turns.forEach(t=>t.id=by.get(t.n));S.G.gid=Date.now().toString(36);toCat()};
  // ---- actions that behave differently inside a room
  m.raw={};
  m.wire=()=>{const o=m.raw;['start','cat','swap','pass','use','next','reveal','nextk','toboard','round','again','quit'].forEach(k=>o[k]=A[k]);
    const w=(k,f)=>A[k]=(v,b)=>R?f(v,b):o[k](v,b);
    w('start',()=>m.host()&&m.begin());const s0=A.start;A.start=(v,b)=>{s0(v,b);if(!R&&S.G&&S.scr!=='setup')INT.go('rate',Date.now())};
    w('cat',v=>{if(R.ph!=='cat')return;if(m.host())pickCat(v);else{N.quiet('set',P_()+'/pick',{c:v,q:S.G.gid+'-'+S.G.round});toast('اخترت '+catN(v))}});
    w('swap',()=>{if(!m.host())return;const g=S.G;g.sub=(g.sub||0)+1;deal();sendGuess()});
    w('pass',()=>A.open());
    w('use',async()=>{const x=S.G.pick;if(!x)return;const spy=x.k==='spy',t=spy&&S.G.turns.findIndex(y=>y.u===x.x);
      if(spy){try{const id=S.G.turns[t].id;await N.set('spy/'+R.code+'/'+R.q+'/'+N.uid,id);S.G.pans[t]=JSON.parse(await N.get('guess/'+R.code+'/'+R.q+'/'+id)).v}catch(e){return toast('ما ضبط التجسس. اختر لاعب ثاني.')}}
      o.use();S.rum={q:R.q,m:S.G.um[P()]||null,i:t,v:spy?S.G.pans[t]:null};save()});
    w('next',async()=>{const c=S.G.cur;if(!c||!c.v.every(v=>v!=null)||R.sent===R.q)return;const k=R.q;R.sent=k;
      try{if(!(await N.get('guess/'+R.code+'/'+k+'/'+N.uid)))await N.set('guess/'+R.code+'/'+k+'/'+N.uid,JSON.stringify({v:c.v,m:c.m||null}));await N.set(P_()+'/done/'+N.uid,k);if(R&&R.q===k&&R.ph==='guess')show('rwait')}
      catch(e){if(R&&R.q===k){R.sent='';toast('ما انرسلت أرقامك. اضغط التالي مرة ثانية.')}}});
    ['reveal','nextk','toboard'].forEach(k=>w(k,(v,b)=>{if(!m.host())return;o[k](v,b);m.push(S.scr,{},false)}));
    w('round',()=>{if(!m.host())return;const g=S.G;if(g.round<g.rounds){g.round++;g.cat='';toCat();if(isGold())sfx('gold')}else{record();show('final');sfx('win');m.push('final',{},false)}});
    w('again',()=>m.host()&&m.push('lobby'));
    w('quit',(v,b)=>{if(b.dataset.ok){if(m.host())return m.push('lobby');return m.leave()}b.dataset.ok=1;const t=b.textContent;b.textContent='متأكد؟';setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent=t}},3000)});
    Object.assign(A,{
      rmake:async(v,b)=>{b.disabled=true;try{S.dft=0;await m.create()}catch(e){toast('ما انفتح الروم. جرب مرة ثانية.');b.disabled=false}},
      rjoin:async()=>{const e=document.getElementById('rc'),x=await m.join(e.value);if(x)document.getElementById('rce').textContent=x},
      rleave:(v,b)=>{if(b.dataset.ok)return m.leave();b.dataset.ok=1;b.textContent='أكيد؟ اضغط مرة ثانية'},
      rback:()=>m.back(),rforce:()=>collect(),rtake:async()=>{try{await N.set(P_()+'/host',N.uid);toast('صرت رئيس الجلسة.')}catch(e){toast('الرئيس رجع متصل.')}},
      rkick:(v,b)=>{if(!b.dataset.ok){b.dataset.ok=1;b.textContent='تأكيد';return}N.upd(P_(),{['ban/'+v]:true,['mem/'+v]:null})},
      rcrown:(v,b)=>{if(!b.dataset.ok){b.dataset.ok=1;b.textContent='تأكيد';return}N.set(P_()+'/host',v)},
      rlink:async()=>{const u=location.origin+location.pathname+'#room-'+R.code,t='تعال نلعب تقييمز. كود الروم: '+R.code;try{if(navigator.share&&/Mobi|Android|iPhone/.test(navigator.userAgent))return await navigator.share({text:t,url:u});await navigator.clipboard.writeText(t+'\n'+u);toast('انتسخ الرابط. الصقه للعيال.')}catch(e){if(e.name!=='AbortError')toast('كود الروم: '+R.code)}},
      rcall:id=>{N.quiet('set','invites/'+id+'/'+N.uid,{c:R.code,n:N.me.n,at:N.TS});toast('وصلته الدعوة.')},
      rset:v=>{const[k,x]=v.split(',');if(k==='all')MK.forEach(y=>S.mods[y]=+x);else if(k.startsWith('m_'))S.mods[k.slice(2)]=+x;else if(k==='rmode'||k==='rwho'||k==='ryv')S[k]=x;else if(['gold','streak','near','flop','dch','dmx','dmr','dva','dst',...DR.SP.map(k=>'dt'+k)].includes(k))S[k]=!S[k];else if(k==='dnr')S.dnr=x==='1';else{S[k]=+x;if(mode_()==='arch'&&!AU.v('arn')&&!AU.v('arw')){S[k==='arn'?'arw':'arn']=k==='arn'?20:7;toast(k==='arn'?'جولات مفتوحة، فالفوز من 20 نقطة. تقدر تغيرها.':'رجعنا عدد الجولات 7، لازم اللعبة لها نهاية.')}}if(!R){save();return show(S.scr,1)}N.quiet('set',P_()+'/set',setts());show('room',1)},
      rhost:()=>{S.rtake=true;draw()}
    })};
  m.back=()=>{if(R&&R.d&&R.d.st)enter(R.d.st);return''};
  m.resume=async()=>{const h=/^#room-([A-Za-z0-9]{4})$/.exec(location.hash);let c=h&&h[1];if(h)history.replaceState(null,'',location.pathname+location.search);if(!c)try{c=localStorage.getItem(KEY+'-room')}catch(e){}if(!c)return;const x=await m.join(c);if(x){try{localStorage.removeItem(KEY+'-room')}catch(e){}if(h){show('rooms');toast(x)}}};
  m.conn=on=>{if(on&&!wasOn)here();wasOn=on};
  // ---- votes on a discussed game
  m.qi=()=>R.qi||0;
  m.tk=i=>{const v=(R.d.vote||{})[i]||{},r=Object.values((R.d.rate||{})[i]||{}),c=[0,0,0];Object.values(v).forEach(x=>c[x]!=null&&c[x]++);return{i,v:c,s:r.length?Math.round(r.reduce((a,b)=>a+b,0)/r.length):null,n:''}};
  let rt=0;m.vote=v=>N.quiet('set',P_()+'/vote/'+S.tg+'/'+N.uid,v);m.rate=v=>{clearTimeout(rt);const i=S.tg;rt=setTimeout(()=>R&&N.quiet('set',P_()+'/rate/'+i+'/'+N.uid,v),400)};
  // ---- the sitting's record
  m.logs=()=>{const o=new Map();Object.entries((R.d&&R.d.log)||{}).forEach(([k,v])=>{try{o.set(k,JSON.parse(v))}catch(e){}});return o};
  m.log=x=>{if(m.host())N.quiet('set',P_()+'/log/'+x.id,JSON.stringify(x))};
  return m;
})();
const who=(id,n,on,x='')=>`<div class="mb ${on?'':'off'}${pc(n)}">${plt(n)}${ava(n,'',on)}<div><b>${esc(n)}</b>${badge(n)}<small>${on?'متصل':'مو متصل'}</small></div>${x}</div>`;
const wait_=(h,p,x='')=>`<div class="mid"><div class="dots" aria-hidden="true"><i></i><i></i><i></i></div><h2>${h}</h2><p style="font-size:19px">${p}</p>${x}</div>`;
const RTG=(k,t,p)=>`<div class="tg"><div><h3>${t}</h3><p class="small">${p}</p></div><button data-a="rset" data-v="${k}" aria-pressed="${!!S[k]}" class="${S[k]?'on':''}">${S[k]?'شغال':'مطفي'}</button></div>`,RSG=(k,v,o,l)=>`<div class="seg" role="group" aria-label="${l}">${o.map(([a,n])=>`<button data-a="rset" data-v="${k},${a}" aria-pressed="${String(v)===String(a)}" class="${String(v)===String(a)?'on':''}">${n}</button>`).join('')}</div>`;
// each power has its own limit, and everybody in the room sees what the head chose
const RMD=(all,sg)=>`<div><h3>المودات لكل لاعب</h3>${sg('all',all,LIM,'كل المودات')}<details data-o="rm" ${opn.rm?'open':''} class="rmd"><summary>خصص كل مود لحاله (${MK.filter(k=>S.mods[k]).length} شغالة)<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></summary><div class="det">${MK.map(k=>`<div><div class="row" style="flex-wrap:nowrap">${mic(k)}<div><b>${MODS[k].n}</b><p class="small">${MODS[k].d}</p></div></div>${sg('m_'+k,S.mods[k],LIM,MODS[k].n)}</div>`).join('')}</div></details></div>`,limT=v=>(LIM.find(l=>l[0]===v)||[0,v+' مرات'])[1];
const MODEN={setup:'كم التقييم؟',disc:'نقاشات الألعاب',dira:'ليلة الديرة',arch:'الأرشيف',raya:'حرب الرايات'},minP=k=>k==='dira'?4:k==='arch'?1:2;
Object.assign(V,{
rooms(){const on=online().filter(x=>x.id!==N.uid);return `<h1 class="pt_">الرومات</h1><p style="font-size:18px">كل واحد يلعب من جواله. واحد يفتح الروم ويصير رئيس الجلسة، والباقين يدخلون بالكود.</p>
<div class="card rj"><h2>افتح روم جديد</h2><p>تطلع لك كود من 4 خانات ترسله للعيال، وأنت تختار الطور والإعدادات.</p><button class="go" data-a="rmake">افتح روم</button></div>
<div class="card rj"><h2>ادخل روم</h2><p>اكتب الكود اللي أرسله رئيس الجلسة.</p><input id="rc" class="codein" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD" aria-label="كود الروم"><p id="rce" class="er" role="alert"></p><button class="go" data-a="rjoin">ادخل</button></div>
<div class="card"><h3>المتصلين الحين (${on.length})</h3>${on.map(x=>who(x.id,x.n,true,x.rm?`<button class="x2" data-a="rgo" data-v="${esc(x.rm)}">في روم، ادخل معه</button>`:'')).join('')||'<p>ما فيه أحد غيرك داخل الموقع. أرسل لهم الرابط.</p>'}</div>`},
room(){const d=RM.data();if(!d)return wait_('ندخل الروم…','');const h=RM.host(),M=RM.mem(),s=h?null:RM.set(),mode=h?S.rmode||'setup':s.mode||'setup',on=M.filter(x=>x.on).length,oth=online().filter(x=>!M.some(y=>y.id===x.id));
const dn=mode==='dira'?Math.max(on-(S.dnr?1:0),S.dft||0):on,all=MK.every(k=>S.mods[k]===S.mods[MK[0]])?S.mods[MK[0]]:-1,tg_=RTG,sg=RSG;
return `<div class="card codeb"><span>كود الروم</span><b class="ltr">${RM.code()}</b><button data-a="rlink">أرسل الرابط للعيال</button></div>
<div class="card"><h3>الموجودين (${on} من ${M.length})</h3>${M.map(x=>who(x.id,x.n,x.on,frB(x.id)+(x.id===d.host?'<span class="tagx">الرئيس</span>':h?`<span class="mbx"><button class="x2" data-a="rcrown" data-v="${x.id}">سلّمه الرئاسة</button><button class="x2" data-a="rkick" data-v="${x.id}">طلّعه</button></span>`:''))).join('')}${h&&oth.length?`<h3 style="margin-top:14px">متصلين برا الروم</h3>${oth.map(x=>who(x.id,x.n,true,`<button class="x2" data-a="rcall" data-v="${x.id}">ادعه</button>`)).join('')}`:''}</div>
${h?`<div class="card" style="display:grid;gap:16px"><div><h3>وش نلعب؟</h3>${sg('rmode',mode,Object.entries(MODEN),'الطور')}</div>${mode==='arch'?AU.cfg(M,sg):mode==='raya'?RY.cfg(M,sg):mode==='dira'?`<p>خونة بين أهل الديرة، ومحاكمات، وليل. من 4 إلى 12 لاعب، وكل واحد من جواله.</p><div><h3>مين القائد؟</h3>${sg('dnr',S.dnr?1:0,[[0,'الموقع، بصوته'],[1,'أنا، وما ألعب']],'القائد')}<p class="small">${S.dnr?'تقرأ لهم الكلام من جوالك وتمشّي الليل، وتشوف كل الأوراق. تبي غيرك؟ سلّمه الرئاسة.':'الموقع يقول: الجميع يغمض، يا خونة افتحوا عيونكم… ويمشّي الليل لحاله.'}</p></div>${S.dnr?'':tg_('dva','الصوت من كل الجوالات','مطفي: يطلع من جوالك أنت بس. شغله إذا تلعبون عن بعد.')}<div><h3>نكمّل العدد ببوتات؟</h3>${sg('dft',S.dft||0,[[0,'لا'],...[4,6,8,10,12].map(n=>[n,'لين '+n])],'البوتات')}<p class="small">${(b=>b>0?`الحين معكم ${b===1?'بوت واحد':b===2?'بوتين':b+(b<11?' بوتات':' بوت')}. `:'')((S.dft||0)-on+(S.dnr?1:0))}اللي يدخل بعد البداية يقدر يمسك مكان بوت، واللي يطلع يكمّل البوت مكانه. الجولة اللي تبدأ ببوت ما تنحسب بالسجل.</p>${S.dft&&on===1&&!S.dnr?DU.pickR():''}</div>${tg_('dmx','مؤامرة أصعب','ورقة من كل واحد تنخلط وتتوزع عشوائي.')}${DU.spT(tg_)}${tg_('dst','ورقة الإعصار','ورقة خضراء تبدّل شخصيات الكل عشوائي وسط اللعب.')}${tg_('dmr','خائن زيادة','ورقة خائن زيادة في الأوراق.')}${DU.lob()}`:mode==='disc'?'<p>أنت تختار اللعبة، وتطلع عند الكل، وكل واحد يصوّت من جواله.</p>':`<div><h3>عدد الجولات</h3>${sg('rounds',S.rounds,[3,5,8,10].map(n=>[n,n]),'عدد الجولات')}</div><div><h3>مين يختار التصنيف؟</h3>${sg('rwho',S.rwho||'host',[['host','أنا الرئيس'],['turn','كل جولة واحد']],'من يختار التصنيف')}</div>${mode==='setup'?`${RMD(all,sg)}${tg_('gold','الجولة الذهبية','آخر جولة نقاطها مضاعفة.')}${tg_('streak','سلسلة الحماس','نقطة زيادة على التخمينات القريبة ورا بعض.')}<div><h3>مؤقت التخمين</h3>${sg('timer',S.timer,[[0,'مطفي'],[20,'20 ثانية'],[40,'40 ثانية']],'المؤقت')}</div>`:''}${tg_('near','نقطة الأقرب','إذا محد قرب، الأقرب ياخذ نقطة.')}`}</div>
<div class="end"><button class="go" data-a="start" ${dn<minP(mode)?'disabled':''}>${dn<minP(mode)?(mode==='dira'?`باقي ${minP(mode)-dn} عشان نبدأ، أو كمّل ببوتات`:'ننتظر واحد على الأقل'):'ابدأ للكل'}</button><button data-a="log">سجل الشلة</button><button data-a="rleave">اطلع من الروم</button></div>`
:`<div class="card"><h3>${esc(RM.hostName())} يجهز اللعب</h3><p style="font-size:19px"><b>${MODEN[mode]}</b>${mode==='disc'||mode==='dira'||mode==='arch'||mode==='raya'?'':` · ${s.rounds||5} جولات · ${s.who==='turn'?'كل جولة واحد يختار التصنيف':'الرئيس يختار التصنيف'}`}</p><p class="small">أول ما يبدأ، يفتح عندك لحاله.</p>${mode==='arch'&&s.arn!=null?`<p class="small">${AU.sum(s)}</p>`:''}${mode==='setup'&&s.mods?`<div class="mdl">${MK.map(k=>`<span class="${s.mods[k]?'':'off'}">${mic(k)}${MODS[k].n}<b>${limT(s.mods[k])}</b></span>`).join('')}</div>`:''}${mode==='dira'?DU.lob():''}</div><div class="end"><button data-a="log">سجل الشلة</button><button data-a="rleave">اطلع من الروم</button></div>`}`},
rcat(){const me=RM.data().picker===N.uid,p=(RM.data().mem[RM.data().picker]||{}).n||'';if(me||S.rtake&&RM.host()){S.rtake=false;return V.cat().replace(/<h2>.*?<\/h2>/,'<h2>اختر التصنيف للكل</h2>')}return top_()+(isGold()?'<div class="goldb">الجولة الذهبية: كل النقاط مضاعفة!</div>':'')+wait_(esc(p)+' يختار التصنيف','ثواني وتطلع الألعاب عندك.')+(RM.host()?'<div class="end"><button data-a="rhost">تأخر؟ اختر بداله</button></div>':'')},
rwait(){const T=S.G.turns,l=T.filter(t=>!RM.isDone(t.id));return top_()+wait_('وصلت أرقامك','ننتظر الباقين يخلصون.')+`${desks(T.map((t,i)=>desk({n:t.n,i,s:((RM.data().mem[t.id]||{}).on)?'':'<small>مو متصل</small>'},RM.isDone(t.id)?'bk':'th',RM.isDone(t.id)?'<b>✓</b><small>خلص</small>':'<b class="tdt_"><i></i><i></i><i></i></b><small>يخمّن…</small>')))}${RM.host()&&l.length?`<div class="end"><button data-a="rforce">كمّل بدون ${l.length===1?esc(l[0].n):l.length+' لاعبين'}</button><p class="small" style="text-align:center">اللي ما خلص تنحسب أرقامه 50.</p></div>`:''}`},
rtalk(){const g=S.G;return top_()+`<div class="mid"><h2 style="font-size:50px">الكل حط أرقامه</h2><p style="font-size:19px">خذوا راحتكم بالنقاش والطقطقة، والرئيس يكشف النتايج عند الكل بنفس الوقت.</p>${g.miss&&g.miss.length?`<p>ما لحق: ${g.miss.map(esc).join('، ')}</p>`:''}</div>${desks(g.names.map((n,i)=>desk({n,i},'bk','<b>✓</b>')))}<div class="end"><button class="go" data-a="reveal">اكشف النتايج للكل</button></div>`},
rwatch(){return top_()+wait_('القيم شغال','تتفرج الحين، وتدخل معهم القيم الجاي.')+games().map(g=>`<div class="card"><div class="gname">${esc(g.a)}</div><div class="small">${esc(meta(g))}</div></div>`).join('')},
rdisc(){return `<div class="row sp"><b>طور النقاشات</b><button class="x2" data-a="quit">اطلع</button></div>`+airB('نستنى')+wait_(esc(RM.hostName())+' يختار لعبة','أول ما يختار، تطلع عندك وتبدؤون النقاش.')}
});

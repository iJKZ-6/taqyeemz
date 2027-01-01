// تقييمز: the site around the game. Sign-in, menu, profiles, who is online, and the two records.
let USERS={},PRES={},CONN=true,LINKED=false,INVC='';
const toast=t=>{const e=document.getElementById('toast');e.textContent=t;e.className='show';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',3200)};
const online=()=>Object.entries(PRES).filter(([id,p])=>p&&p.on&&USERS[id]&&isF(id)).map(([id,p])=>({id,n:USERS[id].n,rm:p.rm})).sort((a,b)=>a.n.localeCompare(b.n,'ar'));
const friends=()=>{const l=[N.me.n,...frL().map(x=>x.n)].filter(n=>!S.names.some(x=>x.trim()===n)).slice(0,12);return l.length?`<div class="fr_"><span class="small">من أصدقائك:</span>${l.map(n=>`<button class="x2" data-a="addf" data-v="${esc(n)}">+ ${esc(n)}</button>`).join('')}</div>`:''};
const NI={home:'M4 15L16 5l12 10M7 13v14h18V13M13 27v-8h6v8',rooms:'M11 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 15a3.500 3.500 0 1 0 0-7M4 26c0-10 14-10 14 0M21 18c5 0 7 3 7 8',hall:'M7 5h18v3c0 9-3 13-9 13S7 17 7 8zM7 8H3c0 6 2 8 6 8M25 8h4c0 6-2 8-6 8M16 21v6M10 27h12',log:'M7 4h18v24H7zM12 11h8M12 16h8M12 21h5',tro:'M7 5h18v3c0 9-3 13-9 13S7 17 7 8zM7 8H3c0 6 2 8 6 8M25 8h4c0 6-2 8-6 8M16 21v6M10 27h12',prof:'M16 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM5 28c1-14 21-14 22 0'};
const NV=()=>[RM.on()?['rooms','الروم']:['home','الرئيسية'],...(RM.on()?[]:[['rooms','الرومات']]),['tro','تروفي']],NV2=[['prof','حسابي'],['frnd','الأصدقاء'],['sets','الإعدادات'],['note','ملاحظات']];
const PLAY=['tplay','cat','intro','pass','mods','modc','guess','talk','reveal','events','board','final','card','rcat','rwait','rtalk','rwatch','dira','arch','raya','ax','axs','axl'];
const HOST=['reveal','nextk','toboard','round','start','again','swap','tkq','tknext','tkrand','tkback'];
function chrome(){const s=S.scr,b=document.body,play=PLAY.includes(s)||RM.on()&&['tg','rdisc','disc'].includes(s);b.classList.toggle('play',play);b.classList.toggle('site',!play);b.classList.toggle('dira',s==='dira');b.classList.toggle('arch',s==='arch');if(s==='home')NW.show();else NW.out();UP.show();if(s!=='dira'){const e=document.getElementById('dbn');if(e)e.hidden=true}
  const cur={room:'rooms',rdisc:'rooms',setup:'home',disc:'home',tg:'home',axin:'home',hall:'home',log:'home',garch:'home',gdira:'home',grate:'home',gone:'home',graya:'home',logos:'home',cmp:'prof',rep:'sets',note:'sets',nbox:'sets',pgm:'prof',trog:'tro',gten:'home',tres:'home'}[s]||s,nav=document.getElementById('nav');
  nav.hidden=play;if(!play){const nb=([k,n],c='')=>`<button class="${c}" data-a="nav" data-v="${k}" ${cur===k?'aria-current="page"':''}><svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="${NI[k]||MI[k]}"/></svg><span>${n}</span>${k==='frnd'&&reqL().length?`<i class="nbd">${reqL().length}</i>`:''}</button>`;nav.innerHTML=`<div class="brand">تقييمز</div>${NV().map(x=>nb(x)).join('')}${NV2.map(x=>nb(x,'wide')).join('')}<button class="wide" data-a="news">${mi_('news')}<span>آخر التحديثات</span></button><div class="nv"><b>${online().length}</b> متصل الحين</div>`}else MNU.close();MNU.put(play);
  if(RM.on()){const h=RM.host();if(!h&&['reveal','events','board','talk','rtalk','final','intro','tg'].includes(s)){app.querySelectorAll('[data-a]').forEach(x=>HOST.includes(x.dataset.a)&&!x.closest('.row.sp:first-child .sq')&&x.remove());
      if(s!=='intro'&&s!=='tg'){const e=app.querySelector('.end');if(e&&!e.querySelector('.wl'))e.insertAdjacentHTML('afterbegin',`<p class="wl">${s==='final'?'الرئيس يقدر يبدأ قيم ثاني، ويفتح عندك لحاله.':'الرئيس '+esc(RM.hostName())+' يكمّل، وتتحرك الشاشة عند الكل.'}</p>`)}}
    const nx=document.getElementById('next');if(nx)nx.textContent='أرسل أرقامي';
    app.querySelectorAll('[data-a=again]').forEach(x=>x.textContent='رجّع الكل للروم');app.querySelectorAll('[data-a=home]').forEach(x=>s==='final'?x.remove():0);
  }
  const bar=document.getElementById('bar');let t='';
  if(!CONN)t='<span>انقطع الاتصال. نحاول نرجعك…</span>';
  else if(RM.on()&&RM.data()&&!RM.host()&&!RM.hostUp())t='<span>الرئيس مو متصل.</span><button class="x2" data-a="rtake">أنا أكمّل كرئيس</button>';
  else if(RM.on()&&['hall','log','prof','tro','trog','frnd','sets','cmp','rep','pgm'].includes(s))t=`<span>أنت في روم <b class="ltr">${RM.code()}</b></span><button class="x2" data-a="rback">ارجع للروم</button>`;
  bar.innerHTML=t;bar.hidden=!t}
// ---------- screens
const gname=(x,k)=>`<button class="lk_" data-a="${k?'pgm':'pf'}" data-v="${k?k+',':''}${esc(x)}">${esc(x)}</button>`;
const lrow=(i,n,sm,v,k)=>`<div class="lr${pc(n)}">${plt(n)}<span class="n">${i}</span><div class="nm_">${ava(n,'sm')}<div>${UID.has(n)?gname(n,k):`<b>${esc(n)}</b>`}${badge(n)}<small>${sm}</small></div></div><span class="wn">${v}</span></div>`;
const champs=()=>[...XP.values()].filter(x=>x.wins>0).sort((a,b)=>b.wins-a.wins||(a.first||9e15)-(b.first||9e15));
const timesT=n=>n===1?'مرة وحدة':n===2?'مرتين':n<11?n+' مرات':n+' مرة';
Object.assign(V,{
log(){const L=stand(),k=lead(),R=[...LGs().values()].sort((a,b)=>b.at-a.at),can=true;return `<div class="pgh">${S.ret!=='final'&&NAVI.has()?bkB:''}<h1 class="pt_">سجل الشلة</h1>${S.ret==='final'&&S.G?'<button data-a="leave">رجوع</button>':''}</div>${!R.length?`<div class="mid"><h2>ما فيه ولا قيم للحين</h2><p>أول ما تخلصون قيم فيه لاعبين أو أكثر، ينكتب هنا مين فاز.</p></div>`:`<div class="goldb"><span style="font-size:16px">${k?'المتصدر':'ما فيه متصدر'}</span>${k?`<div class="big" style="font-size:46px">${esc(k.n)}</div>${winT(k.c)}`:''}</div>
<div class="hg two"><div class="card"><h3>الترتيب</h3>${L.map((x,i)=>lrow(i+1,x.n,`${x.g} ${x.g>2&&x.g<11?'قيمات':'قيم'} · صح بالضبط ${x.x}${x.s>1?' · فايز '+x.s+' ورا بعض':''}`,`<b>${x.w}</b> فوز`)).join('')}</div>
<div class="card"><h3>القيمات</h3>${R.slice(0,20).map(x=>`<div class="lr"><div style="grid-column:1/3"><b>${x.p.filter(p=>p.w).map(p=>esc(p.n)).join(' و ')}</b><small>${new Date(+x.at||0).toLocaleString('ar-SA-u-ca-gregory-nu-latn',{weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'})} · ${x.k==='arch'?`الأرشيف · ${x.p.map(p=>esc(p.n)+' '+(+p.t||0)).join('، ')}`:x.k==='dira'?`ليلة الديرة، ${x.v==='t'?'فازوا المسالمين':'فازوا الخونة'} · ${x.p.map(p=>esc(p.n)).join('، ')}`:`${+x.r||0} جولات${x.tm?' · فرق':''} · ${x.p.map(p=>esc(p.n)+' '+(+p.t||0)).join('، ')}`}</small></div>${can?`<button class="pm" style="width:44px;height:44px;font-size:20px" data-a="rm" data-v="${esc(x.id)}" aria-label="احذف هذا القيم">×</button>`:''}</div>`).join('')}</div></div>${can?'<div class="end"><button data-a="lzero">صفّر السجل: شلة جديدة أو يوم جديد</button></div>':''}`}<p class="small ft">كل قيم تلعبونه، في روم أو على جهاز واحد، ينحفظ هنا في حسابك حتى لو انقفل الروم. التصفير يمسحه عندك أنت بس.</p>`}
});
Object.assign(A,{
nav(v){if(v==='graya'){RY.open();return}if(v==='gdhil'){DHG.open();return}S.pf='';if(NAVI.ROOT.includes(v))NAVI.clear();if(v==='rep'){CT.load(1);RY.report().then(()=>S.scr==='rep'&&draw())}if(v==='rooms'&&RM.on())return RM.back();if(v==='log')S.ret='';S.G=RM.on()?S.G:null;S.X=null;show(v)},
pf(v){S.pf=v===N.me.n?'':v;show('prof')},
rgo:async v=>{const x=await RM.join(v);if(x)toast(x)},
addf(v){const i=S.names.findIndex(n=>!n.trim());if(i>=0)S.names[i]=v;else if(S.names.length<MAX)S.names.push(v);show(S.scr,1)},
lzero(v,b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='أكيد؟ يروح السجل كله. اضغط مرة ثانية';return}LG.clear();lsave();S.zero=Date.now();N.quiet('set','me/'+N.uid+'/zero',S.zero);N.quiet('set','me/'+N.uid+'/log',null);show('log');toast('تصفّر السجل. بداية جديدة.')},
invset:async()=>{const v=document.getElementById('inv').value.trim();if(v.length<4)return toast('الكود 4 خانات أو أكثر.');try{await N.set('config/invite',v);INVC=v;toast('تغيّر كود الدعوة.')}catch(e){toast('ما انحفظ. جرب مرة ثانية.')}},
out:async()=>{if(RM.on())await RM.leave(true);await N.set('presence/'+N.uid,{on:false,at:N.TS}).catch(()=>{});try{localStorage.removeItem(KEY+'-room')}catch(e){}await N.logout();location.reload()},
invyes:async v=>{INV=null;invDraw();const x=await RM.join(v);if(x)toast(x)},invno(){INV=null;invDraw()},
glogin(v,b){b.disabled=true;const on=()=>{b.disabled=false};setTimeout(on,4000);N.login().finally(on)},gretry(){location.reload()},ghere(){inOk=1;gate()},async gcopy(v,b){const t=location.origin+location.pathname+location.hash;let ok=0;try{await navigator.clipboard.writeText(t);ok=1}catch(e){const i=document.createElement('textarea');i.value=t;i.readOnly=true;i.style.cssText='position:fixed;top:0;opacity:0';document.body.append(i);i.select();i.setSelectionRange(0,999);try{ok=document.execCommand('copy')}catch(q){}i.remove()}b.textContent=ok?'انتسخ. افتح سفاري أو كروم والصقه':'ما انتسخ. اضغط مطوّل على الرابط فوق وانسخه'}
});
 A.prof=()=>{S.X=null;S.pf='';show('prof')};
let INV=null;const invDraw=()=>{const e=document.getElementById('inv_');e.hidden=!INV;e.innerHTML=INV&&INV.dh?`<p><b>${esc(INV.n)}</b> يتحداك في ظلّك 🏮</p><div class="row"><button class="go2" data-a="dhok">قبول</button><button data-a="dhno">رفض</button></div>`:INV&&INV.ry?`<p><b>${esc(INV.n)}</b> يتحداك في حرب الرايات ⚔️</p><div class="row"><button class="go2" data-a="ryok">قبول</button><button data-a="ryno">رفض</button></div>`:INV?`<p><b>${esc(INV.n)}</b> يدعوك لروم <b class="ltr">${esc(INV.c)}</b></p><div class="row"><button class="go2" data-a="invyes" data-v="${esc(INV.c)}">ادخل</button><button data-a="invno">بعدين</button></div>`:''};
// ---------- sign-in, invite code and username
const G_I='<svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true"><path fill="#4285F4" d="M45 24.500c0-1.600-.1-3.100-.4-4.500H24v8.500h11.800a10 10 0 0 1-4.400 6.600v5.500h7.100C42.700 36.700 45 31.100 45 24.500z"/><path fill="#34A853" d="M24 46c5.900 0 10.900-2 14.500-5.300l-7.100-5.500c-2 1.300-4.500 2.100-7.400 2.100-5.700 0-10.500-3.900-12.200-9H4.500v5.700A22 22 0 0 0 24 46z"/><path fill="#FBBC05" d="M11.800 28.300a13 13 0 0 1 0-8.500v-5.700H4.500a22 22 0 0 0 0 19.900z"/><path fill="#EA4335" d="M24 10.800c3.200 0 6.100 1.100 8.400 3.300l6.300-6.300A22 22 0 0 0 4.500 14.100l7.300 5.700c1.700-5.200 6.500-9 12.200-9z"/></svg>';
const frm=(k,h,p,ph,btn,x='')=>`<h2>${h}</h2><p>${p}</p><form id="gf" data-k="${k}"><input id="gi" class="srch" maxlength="${k==='name'?14:24}" placeholder="${ph}" aria-label="${ph}" autocomplete="off" autocapitalize="off" spellcheck="false" required><p class="er" id="ge" role="alert"></p><button class="go" type="submit">${btn}</button></form>${x}`;
// google refuses to sign anybody in inside tiktok, snapchat and the like: say so and hand over the link
const inApp=()=>{const u=navigator.userAgent,ios=/iP(hone|ad|od)/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1;return/TikTok|musical_ly|trill|Bytedance|BytedanceWebview|Instagram|Snapchat|FBAN|FBAV|FB_IAB|Twitter|; wv\)/i.test(u)||ios&&!navigator.standalone&&!/Safari\//.test(u)};let inOk=0;
const gate=()=>{const s=N.state,ot='<button class="x2" data-a="out">ادخل بحساب ثاني</button>',step={invite:1,owner:1,name:2}[s];
const body={load:'<h2>لحظة…</h2><p>نجهز لك الجلسة.</p>',
 nocfg:'<h2>الموقع جاهز</h2><p>باقي بس نربطه بقاعدة البيانات عشان تشتغل الحسابات والرومات.</p>',
 fail:'<h2>ما قدرنا نوصل للموقع</h2><p>تأكد من النت وجرب مرة ثانية.</p><button class="go" data-a="gretry">جرب مرة ثانية</button>',
 out:inApp()&&!inOk?`<h2>افتحه من المتصفح</h2><p>أنت فاتح الموقع من داخل تطبيق، وقوقل ما يسجل الدخول من هنا. انسخ الرابط والصقه في سفاري أو كروم.</p><p class="lk_" dir="ltr">${location.host+location.pathname}</p><button class="go" data-a="gcopy">انسخ الرابط</button><button class="x2" data-a="ghere">أنا في المتصفح، كمّل</button>`:`<h2>سجّل دخولك</h2><p>بحساب قوقل، بدون كلمة سر جديدة. ما يطلع للشلة إلا اليوزر اللي تختاره، وإيميلك ما نعرضه لأحد.</p><button class="gg" data-a="glogin" ${N.warm?'':'disabled'}>${G_I}<span>${N.warm?'الدخول بحساب قوقل':'لحظة...'}</span></button><p class="er" role="alert">${esc(N.err)}</p>`,
 owner:frm('owner','أول واحد يدخل هو صاحب الموقع','اختر كود دعوة ترسله للعيال. محد يدخل الموقع بدونه، وتقدر تغيّره بعدين من حسابك.','كود الدعوة، مثلاً shella-2027','اعتمد الكود',ot),
 invite:frm('invite','معك كود الدعوة؟','الموقع خاص بالشلة. خذ الكود من صاحب الموقع، وتكتبه مرة وحدة بس.','كود الدعوة','ادخل',ot),
 ban:'<h2>ما تقدر تدخل</h2><p>صاحب الموقع وقّف حسابك. كلّمه إذا فيه غلط.</p>'+ot,
 name:frm('name','اختر يوزرك','هذا اسمك في اللعبة والسجلات، ولك لحالك. ما يتكرر وما يتغير، فاختره زين.','مثلاً محمد_7','هذا يوزري',ot)}[s];
document.body.className='site gt';document.body.style.background='';document.documentElement.dataset.st='classic';app.dataset.scr='gate';document.getElementById('nav').hidden=true;document.getElementById('bar').hidden=true;document.getElementById('deco').innerHTML='';
app.innerHTML=`<div class="ga"><div class="gart">${scene('classic','g')}<div class="gt_"><h1>تقييمز</h1><p>خمّن تقييم الألعاب، وواجه الشلة.</p></div></div><div class="gb">${step?`<div class="stp" aria-label="الخطوة ${step} من 2"><i class="f"></i><i class="${step>1?'f':''}"></i></div>`:''}${body}</div></div>`;const i=document.getElementById('gi');if(i&&matchMedia('(min-width:900px)').matches)i.focus()};
app.addEventListener('input',e=>{if(e.target.id==='gi'&&N.state==='name'){const v=e.target.value,b=v.trim().length>2?N.bad(v):'';document.getElementById('ge').textContent=b}if(e.target.id==='rc')e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'')});
app.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,b=f.querySelector('button'),i=document.getElementById('gi'),er=document.getElementById('ge'),v=i.value,k=f.dataset.k;b.disabled=true;er.textContent='';let x='';
  try{if(k==='owner'){if(v.trim().length<4)x='الكود 4 خانات أو أكثر.';else await N.claim(v)}else x=await(k==='invite'?N.join(v):N.take(v))}catch(q){x='فيه مشكلة بالاتصال. جرب مرة ثانية.'}
  if(b.isConnected){b.disabled=false;er.textContent=x||''}});
document.getElementById('nav').addEventListener('click',nclick);document.getElementById('bar').addEventListener('click',nclick);document.getElementById('inv_').addEventListener('click',nclick);
function nclick(e){const b=e.target.closest('[data-a]');if(b){ctx();sfx('tap');A[b.dataset.a](b.dataset.v,b)}}
addEventListener('keydown',e=>{if(e.target.closest('input,textarea,button,summary,a')||e.ctrlKey||e.metaKey||e.altKey)return;const c=q=>{const b=app.querySelector(q);if(b&&!b.disabled){e.preventDefault();b.click()}};
  if(S.scr==='ax'&&e.key==='ArrowRight')c('.duo button:first-child');else if(S.scr==='ax'&&e.key==='ArrowLeft')c('.duo button:last-child');else if(e.key==='Enter')c('.go:not([hidden])')});
addEventListener('hashchange',()=>{const m=/^#room-(\w{4})$/.exec(location.hash);if(m&&LINKED){history.replaceState(null,'',location.pathname+location.search);A.rgo(m[1])}});
// ---------- start
const soft=()=>{CT.check();if(['home','rooms','room','hall','rwait','log','garch','graya','grate','tro','trog','gten'].includes(S.scr)&&!DU.U.book&&(S.scr!=='rwait'||S.G)&&!(document.activeElement&&document.activeElement.tagName==='INPUT')&&!app.querySelector('[data-ok]')){const y=scrollY;draw();scrollTo(0,y)}else if(LINKED)chrome()};
async function enterSite(){if(LINKED)return;setTimeout(()=>RY.flush(),4000);RY.init();
  let mine=null;try{mine=localStorage.getItem(KEY+'-uid');if(mine!==N.uid){[KEY,LK,TKK,XK,KEY+'-room'].forEach(k=>localStorage.removeItem(k));LG.clear();TK.clear();XP.clear();localStorage.setItem(KEY+'-uid',N.uid)}}catch(e){}
  let old=null;try{old=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  const js=x=>{try{return JSON.parse(x)}catch(e){return null}};
  const [me,us]=await Promise.all([N.get('me/'+N.uid).catch(()=>null),N.get('users').catch(()=>null)]);USERS=us||{};
  if(me){if(me.log){LG.clear();Object.values(me.log).map(js).forEach(x=>x&&x.id&&LG.set(x.id,x));lsave()}Object.values(me.talks||{}).map(js).forEach(x=>x&&Number.isInteger(x.i)&&TK.set(x.i,x))}
  if(old&&(RMSAVED()||/^(r(oom|cat|wait|talk|watch|disc)|dira|arch|raya|logos)/.test(old.scr))){old.scr='home';old.G=null}
  if(old){old.team=false;if(old.scr==='tsetup')old.scr='home';if(old.rmode==='tsetup')old.rmode='setup'}
  LINKED=true;RM.wire();S=fresh();S.names=[N.me.n,''];
  load(old&&old.names?old:S);
  if(me&&me.seen){const s=js(me.seen);if(Array.isArray(s))S.used=[...new Set([...S.used,...s])]}
  if(me&&me.zero)S.zero=me.zero;NW.init(me&&me.news);
  const uids=()=>{UID.clear();Object.entries(USERS).forEach(([id,u])=>UID.set(u.n,id))};uids();
  if(N.owner)N.get('config/invite').then(v=>INVC=v||'').catch(()=>{});
  N.on('users',v=>{USERS=v||{};uids();soft()});
  N.on('pro',v=>{PRO.clear();Object.entries(v||{}).forEach(([k,x])=>PRO.set(k,x));CT.mark('pro');soft()});N.on('ext',v=>{EX.clear();Object.entries(v||{}).forEach(([k,x])=>EX.set(k,x));CT.mark('ext');soft()},()=>{});N.on('ten',v=>{TENB.clear();Object.entries(v||{}).forEach(([k,x])=>TENB.set(k,x));soft()},()=>{});FRD.wire();NTS.wire();if(N.owner)N.on('rep',v=>{REP=Object.entries(v||{}).flatMap(([u,o])=>Object.entries(o||{}).map(([k,x])=>[u,k,String(x)]));if(S.scr==='rep')draw()},()=>{});N.on('avatars',v=>{AV.clear();Object.entries(v||{}).forEach(([k,x])=>AV.set(k,x));soft()});N.on('presence',v=>{PRES=v||{};const l=JSON.stringify([RY.liveL(),RY.friends()]);if(l!==RY.ll){RY.ll=l;RY.live()}soft()});
  N.on('ashz',v=>{XP.clear();Object.values(v||{}).forEach(x=>x&&x.n&&XP.set(x.n,x));xsave();CT.mark('ashz');soft()});
  N.on('invites/'+N.uid,v=>{if(!v)return;const l=Object.entries(v).sort((a,b)=>b[1].at-a[1].at)[0];if(Object.keys(v).length)Object.keys(v).forEach(k=>N.quiet('set','invites/'+N.uid+'/'+k,null));Object.entries(v).forEach(([u,m])=>{if(m&&m.k==='ry'&&Math.abs(Date.now()-m.at)<3e5)RY.got(u,m);if(m&&m.k==='dh')DHG.got(u,m)});if(!l[1].k&&Date.now()-l[1].at<6e5&&l[1].c!==RM.code()&&isF(l[0])){INV=l[1];invDraw();sfx('gold')}});
  N.conn(on=>{CONN=on;if(on){N.bye('presence/'+N.uid,{on:false,at:N.TS}).catch(()=>{});N.quiet('set','presence/'+N.uid,{on:true,at:N.TS,rm:RM.code()||null,...(RY.lv?{lv:RY.lv}:{}),...RY.px,...DHG.px})}RM.conn(on);chrome()});
  if(N.owner)backup();
  RM.resume()}
// the owner's visit keeps one dated copy of everybody's points, for the last 14 days
async function backup(){try{const d=new Date().toLocaleDateString('en-CA'),b=await N.get('backup')||{};if(b[d])return;const [a,p,u,e,t]=await Promise.all(['ashz','pro','users','ext','ten'].map(x=>N.get(x)));if(!u)return;
  await N.set('backup/'+d,{at:N.TS,data:JSON.stringify({ashz:a,pro:p,users:u,ext:e,ten:t})});for(const k of Object.keys(b).sort().slice(0,-13))await N.set('backup/'+k,null)}catch(e){}}
const RMSAVED=()=>{try{return localStorage.getItem(KEY+'-room')||/^#room-/.test(location.hash)}catch(e){return false}};
let READY=false;N.onstate=()=>{if(N.state==='ok'&&READY)enterSite();else if(!LINKED)gate();else if(N.state==='out')location.reload()};
gate();
Promise.all(['data/games.json','data/talk.json'].map(f=>fetch(f).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([j,k])=>{TALK=k;DATA=j.map(([a,y,p,s,c,pl,m,d,w,c$],i)=>({i,a,y,p,s,c,pl,m,d,w,c$}));READY=true;N.start()}).catch(()=>{app.innerHTML='<div class="mid"><h2>ما قدرنا نحمّل الألعاب</h2><p>تأكد من النت وافتح الصفحة من جديد.</p></div>'});

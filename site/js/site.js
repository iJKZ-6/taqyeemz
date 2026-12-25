// تقييمز: the site around the game. Sign-in, menu, profiles, who is online, and the two records.
let USERS={},PRES={},CONN=true,LINKED=false,INVC='';
const toast=t=>{const e=document.getElementById('toast');e.textContent=t;e.className='show';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',3200)};
const online=()=>Object.entries(PRES).filter(([id,p])=>p&&p.on&&USERS[id]).map(([id,p])=>({id,n:USERS[id].n,rm:p.rm})).sort((a,b)=>a.n.localeCompare(b.n,'ar'));
const friends=()=>{const l=Object.values(USERS).map(u=>u.n).filter(n=>!S.names.some(x=>x.trim()===n)).slice(0,12);return l.length?`<div class="fr_"><span class="small">من حسابات الموقع:</span>${l.map(n=>`<button class="x2" data-a="addf" data-v="${esc(n)}">+ ${esc(n)}</button>`).join('')}</div>`:''};
const NI={home:'M4 15L16 5l12 10M7 13v14h18V13M13 27v-8h6v8',rooms:'M11 14a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 15a3.500 3.500 0 1 0 0-7M4 26c0-10 14-10 14 0M21 18c5 0 7 3 7 8',hall:'M7 5h18v3c0 9-3 13-9 13S7 17 7 8zM7 8H3c0 6 2 8 6 8M25 8h4c0 6-2 8-6 8M16 21v6M10 27h12',log:'M7 4h18v24H7zM12 11h8M12 16h8M12 21h5',prof:'M16 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM5 28c1-14 21-14 22 0'};
const NV=()=>[RM.on()?['rooms','الروم']:['home','الرئيسية'],...(RM.on()?[]:[['rooms','الرومات']]),['hall','السجل التاريخي'],['log',RM.on()?'سجل الجلسة':'سجل الشلة'],['prof','حسابي']];
const PLAY=['cat','intro','pass','mods','modc','guess','talk','reveal','events','board','final','card','rcat','rwait','rtalk','rwatch','ax','axs','axl'];
const HOST=['reveal','nextk','toboard','round','start','again','swap','tkq','tknext','tkrand','tkback'];
function chrome(){const s=S.scr,b=document.body,play=PLAY.includes(s)||RM.on()&&['tg','rdisc','disc'].includes(s);b.classList.toggle('play',play);b.classList.toggle('site',!play);
  const cur={room:'rooms',rdisc:'rooms',setup:'home',tsetup:'home',disc:'home',tg:'home',axin:'home'}[s]||s,nav=document.getElementById('nav');
  nav.hidden=play;if(!play)nav.innerHTML=`<div class="brand">تقييمز</div>${NV().map(([k,n])=>`<button data-a="nav" data-v="${k}" ${cur===k?'aria-current="page"':''}><svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="${NI[k]}"/></svg><span>${n}</span></button>`).join('')}<div class="nv"><b>${online().length}</b> متصل الحين</div>`;
  if(RM.on()){const h=RM.host();if(!h&&['reveal','events','board','talk','rtalk','final','intro','tg'].includes(s)){app.querySelectorAll('[data-a]').forEach(x=>HOST.includes(x.dataset.a)&&!x.closest('.row.sp:first-child .sq')&&x.remove());
      if(s!=='intro'&&s!=='tg'){const e=app.querySelector('.end');if(e&&!e.querySelector('.wl'))e.insertAdjacentHTML('afterbegin',`<p class="wl">${s==='final'?'الرئيس يقدر يبدأ قيم ثاني، ويفتح عندك لحاله.':'الرئيس '+esc(RM.hostName())+' يكمّل، وتتحرك الشاشة عند الكل.'}</p>`)}}
    const nx=document.getElementById('next');if(nx)nx.textContent='أرسل أرقامي';
    app.querySelectorAll('[data-a=again]').forEach(x=>x.textContent='رجّع الكل للروم');app.querySelectorAll('[data-a=home]').forEach(x=>s==='final'?x.remove():0);
    app.querySelectorAll('[data-a=log]').forEach(x=>x.textContent='سجل الجلسة')}
  const bar=document.getElementById('bar');let t='';
  if(!CONN)t='<span>انقطع الاتصال. نحاول نرجعك…</span>';
  else if(RM.on()&&RM.data()&&!RM.host()&&!RM.hostUp())t='<span>الرئيس مو متصل.</span><button class="x2" data-a="rtake">أنا أكمّل كرئيس</button>';
  else if(RM.on()&&['hall','log','prof'].includes(s))t=`<span>أنت في روم <b class="ltr">${RM.code()}</b></span><button class="x2" data-a="rback">ارجع للروم</button>`;
  bar.innerHTML=t;bar.hidden=!t}
// ---------- screens
const gname=x=>`<button class="lk_" data-a="pf" data-v="${esc(x)}">${esc(x)}</button>`;
const champs=()=>[...XP.values()].filter(x=>x.wins>0).sort((a,b)=>b.wins-a.wins||(a.first||9e15)-(b.first||9e15));
const timesT=n=>n===1?'مرة وحدة':n===2?'مرتين':n<11?n+' مرات':n+' مرة';
Object.assign(V,{
home(){const on=online(),c=champs()[0],l=lead();return `<div class="hero">${scene(S.st,'h')}<div class="ht"><h1>تقييمز</h1><p>حيّاك ${esc(N.me.n)}. وش نلعب اليوم؟</p></div><div class="hs">${snd()}</div></div>
<div class="hm"><section class="hmr"><button class="rmb" data-a="nav" data-v="rooms"><svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="${NI.rooms}"/></svg><span><b>العبوا كل واحد من جواله</b><small>افتح روم، أرسل الكود، وأنت رئيس الجلسة.</small></span></button>
<div class="card"><h3>المتصلين الحين (${on.length})</h3><div class="onl">${on.map(x=>who(x.id,x.n,true,x.id!==N.uid&&x.rm?`<button class="x2" data-a="rgo" data-v="${esc(x.rm)}">ادخل رومه</button>`:'')).join('')}</div>${on.length<2?'<p class="small" style="margin-top:8px">أنت لحالك الحين. أرسل رابط الموقع للعيال.</p>':''}</div>
<button class="lgb gold_" data-a="nav" data-v="hall"><svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="${NI.hall}"/></svg><span><b>السجل التاريخي</b><small>${c?`الأول: ${esc(c.n)}، هزم Ashz ${timesT(c.wins)}`:'محد هزم Ashz للحين. الكرسي فاضي.'}</small></span></button>
<button class="lgb" data-a="nav" data-v="log"><svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="${NI.log}"/></svg><span><b>سجل الشلة</b><small>${l?'المتصدر: '+esc(l.n):'ما فيه قيمات للحين'}</small></span></button></section>
<section class="hml"><h2>العبوا على جهاز واحد</h2><div class="modes">${MD.map(([k,n,d,c,b,f,art])=>`<button ${k?`data-a="mode" data-v="${k}"`:'disabled'} class="${k?'':'soon'}" style="background:${b};color:${f}"><svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMid ${k==='axin'?'slice':'meet'}" aria-hidden="true">${art.replace('@BOSS@',`<g transform="translate(108 208) scale(.98)">${boss()}</g>`)}</svg><span><b>${n}</b>${k?`<small>${d}</small><em>${c}</em>`:'<em>قريباً</em>'}</span></button>`).join('')}</div></section></div>
<p class="small ft">${DATA.length} لعبة، شفت منها ${S.used.length}. التقييمات من ميتاكريتك وممكن تتغير بنقطة أو نقطتين، والرسومات خاصة باللعبة.</p>`},
hall(){const C=champs(),t=C[0],sh=[...XP.values()].filter(x=>x.sw>0).sort((a,b)=>b.sw-a.sw||b.best-a.best),B=[...XP.values()].filter(x=>x.runs>0&&!x.wins).sort((a,b)=>b.best-a.best||a.runs-b.runs);
return `<div class="hh"><h1 class="pt_">السجل التاريخي</h1><p>كل من هزم Ashz، وكم مرة هزمه. هذا السجل ما يتصفّر.</p></div>
<div class="champ ${t?'':'none'}"><svg viewBox="0 0 360 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0h360v260H0z" fill="#2a0a12"/><path d="M180 260L20 0h110zM180 260L230 0h110z" fill="#5a1019"/><g transform="translate(180 268) scale(1.18)" opacity="${t?.5:1}">${boss(t?{crown:1}:{})}</g></svg>
<div>${t?`<svg class="cr" viewBox="-24 -34 48 42" aria-hidden="true">${crownP}</svg><span>قاهر Ashz الأول</span><b>${esc(t.n)}</b><em>هزمه ${timesT(t.wins)}</em>`:'<span>الكرسي فاضي</span><b>محد هزمه</b><em>أول واحد يوصل الدرجة 30 بدون درع ينكتب اسمه هنا.</em>'}</div></div>
<div class="hg"><div class="card"><h3>قاهرين Ashz</h3>${C.length>1?C.slice(1).map((x,i)=>`<div class="lr"><span class="n">${i+2}</span><div>${gname(x.n)}<small>${x.first?'أول مرة: '+new Date(x.first).toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',{day:'numeric',month:'long',year:'numeric'}):''}</small></div><span class="wn"><b>${x.wins}</b></span></div>`).join(''):`<p>${C.length?'للحين محد لحق '+esc(t.n)+'.':'القائمة فاضية.'}</p>`}</div>
<div class="card"><h3>هزموه بالدرع</h3>${sh.length?sh.map(x=>`<div class="lr"><span class="n">${ic('k')}</span><div>${gname(x.n)}</div><span class="wn"><b>${x.sw}</b></span></div>`).join(''):'<p>ولا أحد للحين.</p>'}</div>
<div class="card"><h3>الأقرب للقمة</h3>${B.length?B.map((x,i)=>`<div class="lr"><span class="n">${i+1}</span><div>${gname(x.n)}<small>${x.runs} ${x.runs>2&&x.runs<11?'محاولات':'محاولة'}</small></div><span class="wn"><b>${x.best}</b> من 30</span></div>`).join(''):'<p>ما فيه محاولات للحين.</p>'}</div></div>${RM.on()?'':'<div class="end"><button class="go" data-a="mode" data-v="axin">واجه Ashz</button></div>'}`},
log(){const L=stand(),k=lead(),R=[...LGs().values()].sort((a,b)=>b.at-a.at),can=!RM.on()||RM.host();return `<div class="row sp"><h1 class="pt_">${RM.on()?'سجل الجلسة':'سجل الشلة'}</h1>${S.ret==='final'&&S.G?'<button data-a="leave">رجوع</button>':''}</div>${!R.length?`<div class="mid"><h2>ما فيه ولا قيم للحين</h2><p>أول ما تخلصون قيم فيه لاعبين أو أكثر، ينكتب هنا مين فاز.</p></div>`:`<div class="goldb"><span style="font-size:16px">${k?'المتصدر':'ما فيه متصدر'}</span>${k?`<div class="big" style="font-size:46px">${esc(k.n)}</div>${winT(k.c)}`:''}</div>
<div class="hg two"><div class="card"><h3>الترتيب</h3>${L.map((x,i)=>`<div class="lr"><span class="n">${i+1}</span><div><b>${esc(x.n)}</b>${badge(x.n)}<small>${x.g} ${x.g>2&&x.g<11?'قيمات':'قيم'} · صح بالضبط ${x.x}${x.s>1?' · فايز '+x.s+' ورا بعض':''}</small></div><span class="wn"><b>${x.w}</b> فوز</span></div>`).join('')}</div>
<div class="card"><h3>القيمات</h3>${R.slice(0,20).map(x=>`<div class="lr"><div style="grid-column:1/3"><b>${x.p.filter(p=>p.w).map(p=>esc(p.n)).join(' و ')}</b><small>${new Date(+x.at||0).toLocaleString('ar-SA-u-ca-gregory-nu-latn',{weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit'})} · ${+x.r||0} جولات${x.tm?' · فرق':''} · ${x.p.map(p=>esc(p.n)+' '+(+p.t||0)).join('، ')}</small></div>${can?`<button class="pm" style="width:44px;height:44px;font-size:20px" data-a="rm" data-v="${esc(x.id)}" aria-label="احذف هذا القيم">×</button>`:''}</div>`).join('')}</div></div>${can?'<div class="end"><button data-a="lzero">صفّر السجل: شلة جديدة أو يوم جديد</button></div>':''}`}<p class="small ft">${RM.on()?'هذا سجل الروم، ويروح إذا انقفل.':'هذا سجل القيمات اللي على جهازك أنت. قيمات الرومات لها سجل داخل الروم نفسه.'}</p>`},
prof(){const n=S.pf||N.me.n,mine=n===N.me.n,x=xget(n),w=x.wins>0,q=x.eq||{};
return `${mine?'':'<div class="row sp"><button data-a="nav" data-v="hall">رجوع</button></div>'}<div class="pcard ${w&&q.banner?'bn':''}"><svg class="pb" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h360v150H0z" fill="${w&&q.banner?'#7a0f18':'#3a2830'}"/>${w&&q.banner?`<path d="M0 0h120L40 150H0zM200 0h70l-80 150h-70z" fill="#9a1622"/><g transform="translate(286 158) scale(.72)">${boss({crown:1})}</g>`:''}</svg><div class="pa ${w&&q.frame?'fr':''}">${w&&q.crown?`<svg viewBox="-24 -34 48 42" class="pc" aria-hidden="true">${crownP}</svg>`:''}<span>${esc([...n][0]||'؟')}</span></div><div class="pi"><div class="row" style="gap:8px"><b class="big" style="font-size:36px">${esc(n)}</b>${badge(n)}</div><p>${w?'قاهر Ashz':x.sw>0?'حامل سيف Ashz':x.best>=25?'وقف بوجه Ashz':x.best>=20?'كاسر الجيش':x.best>=10?'مقتحم البوابة':'متحدي جديد'}</p></div></div>
<div class="pst"><div><b>${x.best}</b><span>أعلى درجة</span></div><div><b>${x.runs}</b><span>محاولات</span></div><div><b>${x.wins}</b><span>هزم Ashz</span></div></div>
<h2>الغنايم</h2><div class="trs">${TR.map(t=>{const has=t.w?w||t.k==='sword'&&x.sw>0:x.best>=t.at;return `<div class="${has?'':'lk'}">${trop(t)}<b>${t.n}</b><span class="small">${has?t.r:t.w?(t.k==='sword'?'وصّل القمة':'اهزم Ashz بدون درع'):'وصّل الدرجة '+t.at}</span>${mine&&has&&t.w?`<button data-a="axeq" data-v="${t.k}" class="${q[t.k]?'on':''}" aria-pressed="${!!q[t.k]}">${q[t.k]?'ملبوس':'البسه'}</button>`:''}</div>`}).join('')}</div>
${mine?`<div class="card"><h3>ستايل اللعبة</h3><div class="styles">${Object.keys(ST).map(k=>`<button data-a="st" data-v="${k}" aria-pressed="${S.st===k}" class="${S.st===k?'sel':''}">${scene(k,'t')}<span>${ST[k].n}</span></button>`).join('')}</div></div>
${N.owner?`<div class="card own"><h3>أنت صاحب الموقع</h3><p>محد يدخل إلا بكود الدعوة. إذا غيّرته، اللي داخلين من قبل يبقون.</p><label class="small" for="inv">كود الدعوة</label><div class="row" style="flex-wrap:nowrap"><input id="inv" class="srch" style="margin:0" maxlength="24" value="${esc(INVC)}" autocomplete="off"><button data-a="invset">احفظ</button></div><h3 style="margin-top:14px">الأعضاء (${Object.keys(USERS).length})</h3>${Object.entries(USERS).map(([id,u])=>who(id,u.n,!!(PRES[id]&&PRES[id].on))).join('')}</div>`:''}
<div class="end"><button data-a="out">تسجيل الخروج</button></div>`:''}`}
});
Object.assign(A,{
nav(v){S.pf='';if(v==='rooms'&&RM.on())return RM.back();if(v==='log')S.ret='';S.G=RM.on()?S.G:null;S.X=null;show(v)},
pf(v){S.pf=v;show('prof')},
rgo:async v=>{const x=await RM.join(v);if(x)toast(x)},
addf(v){const i=S.names.findIndex(n=>!n.trim());if(i>=0)S.names[i]=v;else if(S.names.length<MAX)S.names.push(v);show(S.scr,1)},
lzero(v,b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='أكيد؟ يروح السجل كله. اضغط مرة ثانية';return}if(RM.on())return RM.zero();LG.clear();lsave();N.quiet('set','me/'+N.uid+'/log',null);show('log');toast('تصفّر السجل. بداية جديدة.')},
invset:async()=>{const v=document.getElementById('inv').value.trim();if(v.length<4)return toast('الكود 4 خانات أو أكثر.');try{await N.set('config/invite',v);INVC=v;toast('تغيّر كود الدعوة.')}catch(e){toast('ما انحفظ. جرب مرة ثانية.')}},
out:async()=>{if(RM.on())await RM.leave(true);await N.set('presence/'+N.uid,{on:false,at:N.TS}).catch(()=>{});try{localStorage.removeItem(KEY+'-room')}catch(e){}await N.logout();location.reload()},
invyes:async v=>{INV=null;invDraw();const x=await RM.join(v);if(x)toast(x)},invno(){INV=null;invDraw()},
glogin(v,b){b.disabled=true;N.login().finally(()=>{b.disabled=false})},gretry(){location.reload()}
});
 A.prof=()=>{S.X=null;S.pf='';show('prof')};
let INV=null;const invDraw=()=>{const e=document.getElementById('inv_');e.hidden=!INV;e.innerHTML=INV?`<p><b>${esc(INV.n)}</b> يدعوك لروم <b class="ltr">${esc(INV.c)}</b></p><div class="row"><button class="go2" data-a="invyes" data-v="${esc(INV.c)}">ادخل</button><button data-a="invno">بعدين</button></div>`:''};
// ---------- sign-in, invite code and username
const G_I='<svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true"><path fill="#4285F4" d="M45 24.500c0-1.600-.1-3.100-.4-4.500H24v8.500h11.800a10 10 0 0 1-4.400 6.600v5.500h7.100C42.700 36.700 45 31.100 45 24.500z"/><path fill="#34A853" d="M24 46c5.900 0 10.900-2 14.500-5.300l-7.100-5.500c-2 1.300-4.500 2.100-7.400 2.100-5.700 0-10.500-3.900-12.200-9H4.500v5.700A22 22 0 0 0 24 46z"/><path fill="#FBBC05" d="M11.800 28.300a13 13 0 0 1 0-8.500v-5.700H4.500a22 22 0 0 0 0 19.900z"/><path fill="#EA4335" d="M24 10.800c3.200 0 6.100 1.100 8.400 3.300l6.300-6.300A22 22 0 0 0 4.500 14.100l7.300 5.700c1.700-5.200 6.500-9 12.200-9z"/></svg>';
const frm=(k,h,p,ph,btn,x='')=>`<h2>${h}</h2><p>${p}</p><form id="gf" data-k="${k}"><input id="gi" class="srch" maxlength="${k==='name'?14:24}" placeholder="${ph}" aria-label="${ph}" autocomplete="off" autocapitalize="off" spellcheck="false" required><p class="er" id="ge" role="alert"></p><button class="go" type="submit">${btn}</button></form>${x}`;
const gate=()=>{const s=N.state,ot='<button class="x2" data-a="out">ادخل بحساب ثاني</button>',step={invite:1,owner:1,name:2}[s];
const body={load:'<h2>لحظة…</h2><p>نجهز لك الجلسة.</p>',
 nocfg:'<h2>الموقع جاهز</h2><p>باقي بس نربطه بقاعدة البيانات عشان تشتغل الحسابات والرومات.</p>',
 fail:'<h2>ما قدرنا نوصل للموقع</h2><p>تأكد من النت وجرب مرة ثانية.</p><button class="go" data-a="gretry">جرب مرة ثانية</button>',
 out:`<h2>سجّل دخولك</h2><p>بحساب قوقل، بدون كلمة سر جديدة. ما يطلع للشلة إلا اليوزر اللي تختاره، وإيميلك ما نعرضه لأحد.</p><button class="gg" data-a="glogin">${G_I}<span>الدخول بحساب قوقل</span></button><p class="er" role="alert">${esc(N.err)}</p>`,
 owner:frm('owner','أول واحد يدخل هو صاحب الموقع','اختر كود دعوة ترسله للعيال. محد يدخل الموقع بدونه، وتقدر تغيّره بعدين من حسابك.','كود الدعوة، مثلاً shella-2027','اعتمد الكود',ot),
 invite:frm('invite','معك كود الدعوة؟','الموقع خاص بالشلة. خذ الكود من صاحب الموقع، وتكتبه مرة وحدة بس.','كود الدعوة','ادخل',ot),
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
const soft=()=>{if(['home','rooms','room','hall'].includes(S.scr)&&!(document.activeElement&&document.activeElement.tagName==='INPUT')&&!app.querySelector('[data-ok]')){const y=scrollY;draw();scrollTo(0,y)}else if(LINKED)chrome()};
async function enterSite(){if(LINKED)return;
  let mine=null;try{mine=localStorage.getItem(KEY+'-uid');if(mine!==N.uid){[KEY,LK,TKK,XK,KEY+'-room'].forEach(k=>localStorage.removeItem(k));LG.clear();TK.clear();XP.clear();localStorage.setItem(KEY+'-uid',N.uid)}}catch(e){}
  let old=null;try{old=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  const js=x=>{try{return JSON.parse(x)}catch(e){return null}};
  const [me,us]=await Promise.all([N.get('me/'+N.uid).catch(()=>null),N.get('users').catch(()=>null)]);USERS=us||{};
  if(me){if(me.log){LG.clear();Object.values(me.log).map(js).forEach(x=>x&&x.id&&LG.set(x.id,x));lsave()}Object.values(me.talks||{}).map(js).forEach(x=>x&&Number.isInteger(x.i)&&TK.set(x.i,x))}
  if(old&&(RMSAVED()||/^r(oom|cat|wait|talk|watch|disc)/.test(old.scr))){old.scr='home';old.G=null}
  LINKED=true;RM.wire();S=fresh();S.names=[N.me.n,''];
  load(old&&old.names?old:S);
  if(me&&me.seen){const s=js(me.seen);if(Array.isArray(s))S.used=[...new Set([...S.used,...s])]}
  if(N.owner)N.get('config/invite').then(v=>INVC=v||'').catch(()=>{});
  N.on('users',v=>{USERS=v||{};soft()});N.on('presence',v=>{PRES=v||{};soft()});
  N.on('ashz',v=>{XP.clear();Object.values(v||{}).forEach(x=>x&&x.n&&XP.set(x.n,x));xsave();soft()});
  N.on('invites/'+N.uid,v=>{if(!v)return;const l=Object.entries(v).sort((a,b)=>b[1].at-a[1].at)[0];if(Object.keys(v).length)Object.keys(v).forEach(k=>N.quiet('set','invites/'+N.uid+'/'+k,null));if(Date.now()-l[1].at<6e5&&l[1].c!==RM.code()){INV=l[1];invDraw();sfx('gold')}});
  N.conn(on=>{CONN=on;if(on){N.bye('presence/'+N.uid,{on:false,at:N.TS}).catch(()=>{});N.quiet('set','presence/'+N.uid,{on:true,at:N.TS,rm:RM.code()||null})}RM.conn(on);chrome()});
  RM.resume()}
const RMSAVED=()=>{try{return localStorage.getItem(KEY+'-room')||/^#room-/.test(location.hash)}catch(e){return false}};
let READY=false;N.onstate=()=>{if(N.state==='ok'&&READY)enterSite();else if(!LINKED)gate();else if(N.state==='out')location.reload()};
gate();
Promise.all(['data/games.json','data/talk.json'].map(f=>fetch(f).then(r=>{if(!r.ok)throw 0;return r.json()}))).then(([j,k])=>{TALK=k;DATA=j.map(([a,y,p,s,c,pl,m,d,w,c$],i)=>({i,a,y,p,s,c,pl,m,d,w,c$}));READY=true;N.start()}).catch(()=>{app.innerHTML='<div class="mid"><h2>ما قدرنا نحمّل الألعاب</h2><p>تأكد من النت وافتح الصفحة من جديد.</p></div>'});

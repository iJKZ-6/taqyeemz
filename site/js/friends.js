// friends: who sees whom. the owner is everybody's friend until one of the two takes the other off
let FR={},REQ={},SENT={},BAN={};
const isF=id=>id===N.uid||FR[id]===true||!!N.own&&(id===N.own||N.uid===N.own)&&FR[id]!==false;
const isFn=n=>isF(UID.get(n));
// a photo and the analysis are for friends, and for whoever sits in the same room
const seeP=id=>!id||isF(id)||RM.on()&&!!((RM.data()||{}).mem||{})[id];
const frL=()=>Object.entries(USERS).filter(([id])=>id!==N.uid&&isF(id)).map(([id,u])=>({id,n:u.n,on:!!(PRES[id]&&PRES[id].on),rm:(PRES[id]||{}).rm})).sort((a,b)=>b.on-a.on||troN(b.n)-troN(a.n)||a.n.localeCompare(b.n,'ar'));
const reqL=()=>Object.entries(REQ).filter(([id])=>USERS[id]&&!isF(id)).map(([id])=>({id,n:USERS[id].n}));
const FRD=(()=>{let had=null;
  const wire=()=>{N.on('fr/'+N.uid,v=>{FR=v||{};soft();if(['prof','cmp','room','frnd'].includes(S.scr)&&!busyIn())redraw()});
    N.on('frq/'+N.uid,v=>{REQ=v||{};const L=reqL(),n=had&&L.find(x=>!had.has(x.id));had=new Set(L.map(x=>x.id));if(n&&!PLAY.includes(S.scr)){toast(`${n.n} يبي يضيفك. تلقاه في القائمة، الأصدقاء.`);sfx('gold')}chrome();if(['prof','frnd'].includes(S.scr)&&!busyIn())redraw();if(MNU.on)MNU.redraw()});
    N.get('me/'+N.uid+'/sent').then(async v=>{SENT=v||{};for(const id in SENT)if(isF(id)||!(await N.get('frq/'+id+'/'+N.uid).catch(()=>1))){delete SENT[id];N.quiet('set','me/'+N.uid+'/sent/'+id,null)}}).catch(()=>{});
    N.on('ban/'+N.uid,v=>{if(v)location.reload()},()=>{});if(N.owner)N.on('ban',v=>{BAN=v||{};if(S.scr==='sets'&&!busyIn())redraw()},()=>{})};
  const busyIn=()=>!!(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)),redraw=()=>{const y=scrollY;draw();scrollTo(0,y)};
  const ask=async id=>{if(REQ[id])return yes(id);await N.set('frq/'+id+'/'+N.uid,Date.now());SENT[id]=1;N.quiet('set','me/'+N.uid+'/sent/'+id,1);toast('وصله طلبك.')};
  const yes=async id=>{await N.set('fr/'+N.uid+'/'+id,true);await N.set('fr/'+id+'/'+N.uid,true);await N.set('frq/'+N.uid+'/'+id,null);FR[id]=true;delete REQ[id];toast(`صرت أنت و${USERS[id].n} أصدقاء.`);sfx('gain')};
  const no=async id=>{await N.set('frq/'+N.uid+'/'+id,null);delete REQ[id]};
  const off=async id=>{const v=id===N.own||N.uid===N.own?false:null;await N.set('fr/'+N.uid+'/'+id,v);await N.set('fr/'+id+'/'+N.uid,v);if(v==null)delete FR[id];else FR[id]=v};
  const run=f=>async(id,b)=>{b.disabled=true;try{await f(id);redraw()}catch(e){toast('ما ضبط. جرب مرة ثانية.');if(b.isConnected)b.disabled=false}};
  return{wire,ask:run(ask),yes:run(yes),no:run(no),off:run(off),redraw}})();
const frB=(id,c='x2')=>id===N.uid||isF(id)?'':REQ[id]?`<button class="${c}" data-a="fyes" data-v="${id}">اقبل طلبه</button>`:SENT[id]?`<button class="${c}" disabled>انرسل الطلب</button>`:`<button class="${c}" data-a="fadd" data-v="${id}">أضفه</button>`;
// people from games already played together come first when somebody looks for whom to add
const metL=()=>{const c={};LG.forEach(x=>(x.p||[]).forEach(p=>{const id=UID.get(p.n);if(id&&!isF(id)&&!REQ[id])plus(c,id)}));return Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([id])=>({id,n:USERS[id].n}))};
const frow=(x,b)=>`<div class="frw"><button class="fro" data-a="pf" data-v="${esc(x.n)}">${ava(x.n,'',x.on)}<span><b>${esc(x.n)}</b><small>${x.on?(x.rm?'في روم':'متصل'):tit(x.n)}</small></span></button>${b}</div>`;
const frV=()=>{const L=frL(),R=reqL(),M=metL();return`${R.length?`<div class="card"><h3>طلبات الصداقة (${R.length})</h3>${R.map(x=>frow(x,`<span class="fbs"><button class="x2 on" data-a="fyes" data-v="${x.id}">اقبل</button><button class="x2" data-a="fno" data-v="${x.id}">ارفض</button></span>`)).join('')}</div>`:''}
<div class="card"><h3>ابحث عن لاعب وأضفه</h3><input id="frs" class="srch" placeholder="اكتب أول حرف من اسمه" aria-label="ابحث باليوزر" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="14"><div id="frr">${M.length?`<p class="small">لعبت معهم قبل:</p>${M.map(x=>frow(x,frB(x.id))).join('')}`:''}</div></div>
<div class="card"><h3>أصدقائي (${L.length})</h3>${L.map(x=>frow(x,`<span class="ftr"><svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="${NI.tro}"/></svg>${troN(x.n)}</span>`)).join('')||'<p>ما عندك أصدقاء للحين. ابحث عنهم فوق وأضفهم.</p>'}</div>`};
// typing finds every member whose name has those letters, wherever they are in it. names that begin with them come first
app.addEventListener('input',e=>{if(e.target.id!=='frs')return;const q=N.key(e.target.value),r=document.getElementById('frr');if(!q){r.innerHTML='';return}const at=u=>N.key(u.n).indexOf(q),L=Object.entries(USERS).filter(([id,u])=>id!==N.uid&&at(u)>=0).sort((a,b)=>at(a[1])-at(b[1])||a[1].n.localeCompare(b[1].n,'ar')).slice(0,12).map(([id,u])=>({id,n:u.n}));r.innerHTML=L.map(x=>frow(x,isF(x.id)?'<span class="small">صديقك</span>':frB(x.id))).join('')||'<p class="small">ما فيه يوزر بهالاسم.</p>'});
Object.assign(A,{frgo(){S.pf='';show('frnd');const e=document.getElementById('frs');if(e)e.focus()},fadd:FRD.ask,fyes:FRD.yes,fno:FRD.no,foff(id,b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='أكيد؟ اضغط مرة ثانية';return}FRD.off(id,b)},
mban(id,b){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='أكيد؟';return}b.disabled=true;const was=!!BAN[id];N.set('ban/'+id,was?null:true).then(()=>toast(!was?'انمنع من الموقع. سجله باقي.':'رجع يقدر يدخل.')).catch(()=>toast('ما ضبط. جرب مرة ثانية.'))}});

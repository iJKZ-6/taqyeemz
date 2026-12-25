// تقييمز: what a player wears. Photo, name plate, photo frame and small badges, seen by everyone next to the name.
const PRO=new Map(),AV=new Map(),UID=new Map();
const pro=n=>({nr:0,nb:0,sr:0,sb:0,g:0,w:0,x:0,...(PRO.get(UID.get(n))||{})});
const all_=n=>{const a=xget(n),p=pro(n);return{...p,best:Math.max(a.best,p.nb,p.sb),runs:a.runs,wins:a.wins,sw:a.sw||0}};
// every reward: how to earn it, and how far along the player is. The database rules check the same conditions.
const RQ={nb:'وصّل الدرجة @ بدون درع',best:'وصّل الدرجة @ ضد Ashz',wins:'اهزم Ashz بدون درع',sw:'اهزم Ashz بالدرع',w:'افز بـ @ قيمات في الرومات',x:'جب @ أرقام بالضبط في الرومات',g:'العب @ قيمات في الرومات',any:'اهزم Ashz'};
const need=(k,v)=>k==='wins'&&v>1?`اهزم Ashz بدون درع ${v} مرات`:k==='w'&&v===1?'افز بقيم في الرومات':RQ[k].replace('@',v);
const got=(o,t)=>(t.q==='any'?o.wins+o.sw:o[t.q])>=t.v;
const mt=(s,y,h)=>`<path d="M0 ${y}L30 ${y-h}l26 ${h*.5} 34-${h*.8} 40 ${h}V90H0z" fill="${s}"/>`;
const stars=(n,c,k=1)=>Array.from({length:n},(_,i)=>`<circle cx="${(i*67+13)%400}" cy="${(i*29+7)%84}" r="${(.7+i%3*.6)*k}" fill="${c}"/>`).join('');
const spear=(x,h,c)=>`<path d="M${x} 90V${90-h}M${x-4} ${92-h}l4-14 4 14z" stroke="${c}" stroke-width="2.500" fill="${c}"/>`;
const PLATE=[
{k:'ember',n:'جمر البوابة',q:'nb',v:10,c:'#4a1508',a:`<path d="M0 0h400v90H0z" fill="#4a1508"/><path d="M0 0h190l-50 90H0z" fill="#7a240c"/><path d="M18 90V42a40 40 0 0 1 80 0v48H80V44a22 22 0 0 0-44 0v46z" fill="#1c0703"/><path d="M36 90V44a22 22 0 0 1 44 0v46z" fill="#ff8a2a"/><path d="M46 90V52a12 12 0 0 1 24 0v38z" fill="#ffd257"/>${[120,150,176,205,240,280,330].map((x,i)=>`<circle class="spk" style="animation-delay:-${i*.7}s" cx="${x}" cy="${70-i*7%40}" r="${2+i%3}" fill="#ffb04a"/>`).join('')}`},
{k:'army',n:'مشاعل الجيش',q:'nb',v:15,c:'#1d2740',a:`<path d="M0 0h400v90H0z" fill="#1d2740"/><path d="M0 34h400v56H0z" fill="#16203a"/><path d="M0 60h210l-20 30H0z" fill="#0b1122"/>${[14,34,54,74,94,114,134,154,174].map((x,i)=>spear(x,48+i%2*10,'#90a3c4')).join('')}${[24,84,144].map(x=>torch(x,46)).join('')}`},
{k:'night',n:'ليل القلعة',q:'nb',v:20,c:'#2a1650',a:`<path d="M0 0h400v90H0z" fill="#2a1650"/>${stars(26,'#cbb8ff')}<circle cx="72" cy="38" r="30" fill="#f0e4ff"/><circle cx="82" cy="33" r="6" fill="#cdbbe8"/><path d="M0 90V62h24V36h8v-8h8v8h8v-8h8v8h8v26h30V48h8v-7h8v7h8v-7h8v7h8v42h60v0H0z" fill="#0f0722"/><path d="M42 48h7v12h-7zM110 60h6v11h-6z" fill="#ffcb45"/>`},
{k:'eyes',n:'عيون Ashz',q:'nb',v:25,c:'#120305',a:`<path d="M0 0h400v90H0z" fill="#120305"/><path d="M0 0h230l-60 90H0z" fill="#26060b"/><path d="M40 90C20 40 40 0 20-20L70 24h60l50-44c-20 20 0 60-20 110z" fill="#070102"/><g class="eyg"><path d="M58 40l36 14-34 9zM142 40l-36 14 34 9z" fill="#ff2a2a"/><path d="M66 46l22 8-20 5zM134 46l-22 8 20 5z" fill="#ffd0a0"/></g>`},
{k:'steel',n:'فولاذ الدرع',q:'sw',v:1,c:'#4a5668',a:`<path d="M0 0h400v90H0z" fill="#4a5668"/><path d="M0 0h70L20 90H0zM120 0h44l-50 90H70zM220 0h20l-50 90h-20z" fill="#64738a"/><g transform="translate(74 46)"><path d="M0-40l32 12v24c0 24-14 34-32 42-18-8-32-18-32-42v-24z" fill="#1d2430"/><path d="M0-33l26 10v19c0 20-11 28-26 35z" fill="#a9b7ca"/><path d="M0-33v64c-15-7-26-15-26-35v-19z" fill="#d8e1ec"/></g>`},
{k:'ashz',n:'بنر Ashz',q:'wins',v:1,ep:1,c:'#8a0f1b',a:`<path d="M0 0h400v90H0z" fill="#8a0f1b"/><path d="M80 60L-10-20h50zM80 60L90-20h50zM80 60l120-80h60zM80 60l200-30v40zM80 60l130 40h-60z" fill="#b81a28"/><g transform="translate(80 134) scale(.67)">${'@B1'}</g>`},
{k:'legend',n:'أسطورة Ashz',q:'wins',v:3,ep:1,c:'#17110a',a:`<path d="M0 0h400v90H0z" fill="#17110a"/><path d="M80 50L-10-20h50zM80 50L90-20h50zM80 50l120-70h60zM80 50l220-20v36zM80 50l130 50h-60z" fill="#5a4210"/><g transform="translate(80 134) scale(.67)">${'@B0'}</g>${stars(16,'#ffcb45',1.4)}`},
{k:'neon',n:'نيون الرومات',q:'w',v:3,c:'#1a0f3d',a:`<path d="M0 0h400v90H0z" fill="#1a0f3d"/><circle cx="82" cy="50" r="34" fill="#ff4fa0"/><path d="M40 52h84v5H40zM40 62h84v6H40zM44 73h76v8H44z" fill="#1a0f3d"/><path d="M0 66h400M0 78h400M80 66L-40 90M80 66L40 90M80 66l40 24M80 66l130 24M80 66l260 24" stroke="#2fe0ff" stroke-width="1.800" fill="none"/>`},
{k:'gold',n:'ذهب الملوك',q:'w',v:10,ep:1,c:'#a86a08',a:`<path d="M0 0h400v90H0z" fill="#a86a08"/><path d="M78 46L-10-20h50zM78 46L90-20h50zM78 46l120-66h60zM78 46l240-20v40zM78 46l140 54h-70zM78 46L70 110H20z" fill="#d6920f"/><g transform="translate(78 62) scale(2.300)">${crownP.replace('#ffc83a','#fff0b0').replace('#e0912a','#ffd24a')}</g>`},
{k:'aim',n:'عين القناص',q:'x',v:15,c:'#0c4f4a',a:`<path d="M0 0h400v90H0z" fill="#0c4f4a"/><path d="M0 0h200l-60 90H0z" fill="#0f6a62"/><g fill="none" stroke-width="9"><circle cx="78" cy="45" r="36" stroke="#fffaf0"/><circle cx="78" cy="45" r="19" stroke="#ff5a43"/></g><circle cx="78" cy="45" r="6" fill="#ffcb2e"/><path d="M78-4v28M78 66v28M28 45h26M102 45h26" stroke="#ffcb2e" stroke-width="3"/>`},
{k:'space',n:'مجرّة المخضرم',q:'g',v:30,c:'#0b1a4a',a:`<path d="M0 0h400v90H0z" fill="#0b1a4a"/>${stars(40,'#bfe0ff')}<circle cx="76" cy="46" r="27" fill="#ff9d5a"/><path d="M50 38c18 8 36 8 52 0M50 52c18 8 34 8 50 2" stroke="#d96a3a" stroke-width="5" fill="none"/><ellipse cx="76" cy="46" rx="48" ry="10" transform="rotate(-16 76 46)" fill="none" stroke="#ffe0b0" stroke-width="5"/><path d="M50 40a27 27 0 0 1 52 0z" fill="#ff9d5a"/>`}];
PLATE.forEach(p=>p.a=p.a.replace('@B1',boss()).replace('@B0',boss({crown:1})));
const FRAME=[{k:'bronze',n:'إطار برونزي',q:'nb',v:5},{k:'silver',n:'إطار فضي',q:'nb',v:15},{k:'fire',n:'إطار النار',q:'nb',v:25},{k:'king',n:'إطار الملك',q:'w',v:5},{k:'ashz',n:'إطار Ashz',q:'wins',v:1}];
const TRk=k=>TR.find(t=>t.k===k);
const BADGE=[{k:'gate',n:'وسام البوابة',q:'best',v:10,t:TRk('gate')},{k:'army',n:'درع كاسر الجيش',q:'best',v:20,t:TRk('army')},{k:'eye',n:'نظرة Ashz',q:'best',v:25,t:TRk('eye')},{k:'sword',n:'سيف Ashz',q:'any',v:1,t:TRk('sword')},{k:'crown',n:'تاج Ashz',q:'wins',v:1,t:TR.find(t=>t.k==='crown')||TRk('sword')},
{k:'win',n:'أول فوز',q:'w',v:1,t:{a:'#7ad36a',b:'#2c7a35',c:'#0f3a17',i:'<path d="M-34 0l14-14 14 14 30-32 14 14L-6 32z"/>'}},{k:'king',n:'ملك الرومات',q:'w',v:10,t:{a:'#b48bff',b:'#5a35b0',c:'#fff1b8',i:'<path d="M-36 26l-8-52 24 22L0-38 20-4l24-22-8 52z"/>'}},
{k:'aim',n:'القناص',q:'x',v:10,t:{a:'#46d3c4',b:'#10756b',c:'#06332f',i:'<path d="M0-44a44 44 0 1 0 0 88 44 44 0 0 0 0-88zm0 16a28 28 0 1 1 0 56 28 28 0 0 1 0-56zm0 14a14 14 0 1 0 0 28 14 14 0 0 0 0-28z" fill-rule="evenodd"/>'}},{k:'vet',n:'المخضرم',q:'g',v:20,t:{a:'#6fb4ff',b:'#2456a8',c:'#0a2350',i:'<path d="M0-44l12 28 31 3-24 20 8 31L0 21l-27 17 8-31-24-20 31-3z"/>'}}];
const GEAR={bg:PLATE,fr:FRAME,b1:BADGE,b2:BADGE,b3:BADGE};
const worn=(n,s)=>{const o=all_(n),t=GEAR[s].find(x=>x.k===o[s]);return t&&got(o,t)?t:null};
// small medal: the trophy's shield alone
const medal=t=>`<svg viewBox="-60 -62 120 128" class="md_" aria-hidden="true"><path d="M0-58l50 17v40c0 34-22 50-50 63-28-13-50-29-50-63v-40z" fill="${t.t.b}"/><path d="M0-48l41 14v33c0 28-18 41-41 52z" fill="${t.t.a}" opacity=".75"/><path d="M0-48l-41 14v33c0 28 18 41 41 52z" fill="${t.t.a}"/><g transform="scale(.62)" fill="${t.t.c}">${t.t.i}</g></svg>`;
const wornB=n=>{const s=new Set();return['b1','b2','b3'].map(k=>worn(n,k)).filter(t=>t&&!s.has(t.k)&&s.add(t.k))};
const badge=n=>{const l=wornB(n);return l.length?`<span class="bdg" role="img" aria-label="${l.map(t=>t.n).join('، ')}">${l.map(medal).join('')}</span>`:''};
const plt=n=>{const t=worn(n,'bg');return t?plArt(t):''};
const plArt=t=>`<svg class="pla" viewBox="0 0 400 90" preserveAspectRatio="xMinYMid slice" aria-hidden="true">${t.a}</svg>${t.ep?'<span class="shn" aria-hidden="true"></span>':''}`;
const pc=n=>{const t=worn(n,'bg');return t?` pl_${t.ep?' ep':''}" style="background-color:${t.c}`:''};
const okImg=s=>typeof s==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s);
const hue=n=>COL[[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%10];
const ava=(n,cls='',on)=>{const i=AV.get(UID.get(n)),f=worn(n,'fr');return `<span class="av ${cls} ${f?'f-'+f.k:''} ${on==null?'':on?'on_':'of_'}"><span class="avi" style="background-color:${hue(n)}">${okImg(i)?`<img src="${i}" alt="">`:esc([...n][0]||'?')}</span></span>`};
// ---- earning
const unl=n=>{const o=all_(n);return new Set([...PLATE.map(t=>['خلفية',t]),...FRAME.map(t=>['',t]),...BADGE.map(t=>['',t])].filter(([,t])=>got(o,t)).map(([p,t])=>(p+' '+t.n).trim()))};
const earn=(f)=>{const n=N.me.n,a=unl(n),p=f(pro(n))||{};PRO.set(N.uid,{...(PRO.get(N.uid)||{}),...p});if(Object.keys(p).length)N.quiet('upd','pro/'+N.uid,p);return a};
const fresh_=a=>[...unl(N.me.n)].filter(x=>!a.has(x));
const wear=(s,k)=>{const p={[s]:k||null};PRO.set(N.uid,{...(PRO.get(N.uid)||{}),...p});if(!k)delete PRO.get(N.uid)[s];N.quiet('upd','pro/'+N.uid,p);show('prof',1)};
Object.assign(A,{
wbg(k){wear('bg',pro(N.me.n).bg===k?'':k)},wfr(k){wear('fr',pro(N.me.n).fr===k?'':k)},
wbd(k){const o=pro(N.me.n),s=['b1','b2','b3'],h=s.find(x=>o[x]===k);if(h)return wear(h,'');const e=s.find(x=>!o[x]);if(!e)return toast('تقدر تلبس 3 شعارات بس. شيل واحد أول.');wear(e,k)},
gtab(v){S.gt=v;show('prof',1)},
avrm(){AV.delete(N.uid);N.quiet('set','avatars/'+N.uid,null);show('prof',1)}});
app.addEventListener('change',async e=>{if(e.target.id!=='avf')return;const f=e.target.files[0];if(!f)return;toast('نجهز الصورة…');
  try{const u=URL.createObjectURL(f),im=new Image();im.src=u;await im.decode();const s=Math.min(im.naturalWidth,im.naturalHeight),c=document.createElement('canvas');c.width=c.height=192;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,192,192);
    x.drawImage(im,(im.naturalWidth-s)/2,(im.naturalHeight-s)/2.6,s,s,0,0,192,192);URL.revokeObjectURL(u);let q=.85,d=c.toDataURL('image/jpeg',q);while(d.length>38000&&q>.3)d=c.toDataURL('image/jpeg',q-=.1);
    await N.set('avatars/'+N.uid,d);AV.set(N.uid,d);show('prof',1);toast('تغيّرت صورتك.')}catch(q){toast('ما قدرنا نحفظ الصورة. جرب صورة ثانية.')}});
// ---- the profile
const pbar=(o,t)=>{const h=t.q==='any'?o.wins+o.sw:o[t.q];return t.v>1?`<span class="pgb"><i style="width:${Math.min(100,h/t.v*100)}%"></i></span><small class="ltr">${Math.min(h,t.v)} / ${t.v}</small>`:''};
const card_=(o,t,a,on,art,mine)=>{const g=got(o,t);return `<button class="gr ${g?'':'lk'} ${on?'on':''}" ${mine&&g?`data-a="${a}" data-v="${t.k}" aria-pressed="${!!on}"`:'disabled'}>${art}<b>${t.n}</b><small>${g?(mine?(on?'ملبوس':'البسه'):'عنده'):need(t.q,t.v)}</small>${g?'':pbar(o,t)}</button>`};
const cnt=n=>n===1?'محاولة':n===2?'محاولتين':n+(n>2&&n<11?' محاولات':' محاولة');
V.prof=()=>{const n=S.pf||N.me.n,mine=n===N.me.n,o=all_(n),T=S.gt||'bg',w=worn(n,'bg'),bs=new Set(wornB(n).map(t=>t.k)),old=Math.max(0,o.runs-o.nr-o.sr);
const L={bg:PLATE.map(t=>card_(o,t,'wbg',w===t,`<span class="gp" style="background-color:${t.c}">${plArt(t)}</span>`,mine)),fr:FRAME.map(t=>card_(o,t,'wfr',worn(n,'fr')===t,`<span class="av big f-${t.k}"><span class="avi" style="background-color:${hue(n)}">${okImg(AV.get(UID.get(n)))?`<img src="${AV.get(UID.get(n))}" alt="">`:esc([...n][0])}</span></span>`,mine)),bd:BADGE.map(t=>card_(o,t,'wbd',bs.has(t.k),medal(t),mine))}[T];
return `${mine?'':'<div class="row sp"><button data-a="nav" data-v="hall">رجوع</button></div>'}<div class="pc2${pc(n)||'" style="'}">${plt(n)}<div class="pc3">${ava(n,'huge')}<div><h1>${esc(n)}</h1>${badge(n)}<p>${o.wins?'قاهر Ashz':o.sw?'حامل سيف Ashz':o.best>=25?'وقف بوجه Ashz':o.best>=20?'كاسر الجيش':o.best>=10?'مقتحم البوابة':'متحدي جديد'}</p></div></div></div>
${mine?`<div class="row phb"><label class="fbtn" for="avf">${AV.has(N.uid)?'غيّر صورتك':'أضف صورتك'}</label><input type="file" id="avf" accept="image/*" class="vh">${AV.has(N.uid)?'<button data-a="avrm">شيل الصورة</button>':''}<span class="small">صورتك يشوفها كل أعضاء الموقع.</span></div>`:''}
<div class="pst"><div><b>${o.nb}</b><span>أعلى درجة بدون درع</span></div><div><b>${o.wins}</b><span>هزم Ashz</span></div><div><b>${o.w}</b><span>فوز في الرومات</span></div></div>
<p class="small">ضد Ashz: بدون درع ${cnt(o.nr)}، وبالدرع ${cnt(o.sr)}${old?`، و${old} قبل ما نفرّق بينهم`:''}. الرومات: ${o.g} قيم، و${o.x} رقم بالضبط.</p>
<div class="gt_b"><h2>${mine?'وش تلبس؟':'وش عنده؟'}</h2><div class="seg" role="group" aria-label="نوع الجائزة">${[['bg','خلفية الاسم'],['fr','إطار الصورة'],['bd','الشعارات']].map(([k,t])=>`<button data-a="gtab" data-v="${k}" class="${T===k?'on':''}" aria-pressed="${T===k}">${t}</button>`).join('')}</div>${mine?`<p class="small">${T==='bd'?'تلبس لين 3 شعارات، وتطلع صغيرة تحت اسمك.':T==='bg'?'تطلع ورا اسمك في كل مكان: الرومات والنتايج والسجلات.':'يطلع حول صورتك في كل مكان.'} ما تنفتح إلا إذا ربحتها.</p>`:''}</div>
<div class="grs ${T}">${L.join('')}</div>
${mine?`<div class="card"><h3>ستايل اللعبة</h3><div class="styles">${Object.keys(ST).map(k=>`<button data-a="st" data-v="${k}" aria-pressed="${S.st===k}" class="${S.st===k?'sel':''}">${scene(k,'t')}<span>${ST[k].n}</span></button>`).join('')}</div></div>
${N.owner?`<div class="card own"><h3>أنت صاحب الموقع</h3><p>محد يدخل إلا بكود الدعوة. إذا غيّرته، اللي داخلين من قبل يبقون.</p><label class="small" for="inv">كود الدعوة</label><div class="row" style="flex-wrap:nowrap"><input id="inv" class="srch" style="margin:0" maxlength="24" value="${esc(INVC)}" autocomplete="off"><button data-a="invset">احفظ</button></div><h3 style="margin-top:14px">الأعضاء (${Object.keys(USERS).length})</h3>${Object.entries(USERS).map(([id,u])=>who(id,u.n,!!(PRES[id]&&PRES[id].on))).join('')}</div>`:''}
<div class="end"><button data-a="out">تسجيل الخروج</button></div>`:''}`};

// تقييمز: accounts and live data. One small interface (N) over Firebase, or over the local test server.
const N=(()=>{
  const n={state:'load',me:null,uid:null,owner:false,on_:false,err:''};
  let D=null,au=null;
  const clean=p=>p.replace(/^\/|\/$/g,'');
  // ---- test server
  const dev=()=>{let id=0,ws,up;const w=new Map(),q=[];const o={};
    const uid=()=>new URLSearchParams(location.search).get('as')||sessionStorage.getItem('as');
    const raw=m=>ws&&ws.readyState===1?ws.send(JSON.stringify(m)):q.push(m);
    const ask=m=>new Promise((r,j)=>{m.id=++id;w.set(m.id,x=>x.ok?r(x.v):j(new Error('PERMISSION_DENIED')));raw(m)});
    const subs=new Map();const go=()=>{ws=new WebSocket('ws://'+location.host);ws.onopen=()=>{if(o.u)raw({t:'auth',id:++id,uid:o.u});q.splice(0).forEach(raw);subs.forEach((s,k)=>raw({t:'on',id:k,p:s.p}));up&&up(true)};
      ws.onmessage=e=>{const x=JSON.parse(e.data);if(x.ev){const s=subs.get(x.ev);if(s)x.err?s.e&&s.e():s.f(x.v);return}const f=w.get(x.id);if(f){w.delete(x.id);f(x)}};ws.onclose=()=>{up&&up(false);if(!o.dead)setTimeout(go,300)}};
    o.drop=ms=>{o.dead=true;ws.close();setTimeout(()=>{o.dead=false;go()},ms)};
    o.auth=f=>{const u=uid();if(u)sessionStorage.setItem('as',u);o.u=u;go();f(u?{uid:u}:null);o.cb=f};
    o.login=async()=>{o.u=sessionStorage.getItem('next')||'u1';sessionStorage.setItem('as',o.u);raw({t:'auth',id:++id,uid:o.u});o.cb({uid:o.u})};
    o.logout=async()=>{sessionStorage.removeItem('as');location.href='/'};
    o.get=p=>ask({t:'get',p});o.set=(p,v)=>ask({t:'set',p,v});o.upd=(p,v)=>ask({t:'upd',p,v});
    o.bye=(p,v)=>ask({t:'bye',p,v});o.nobye=p=>ask({t:'bye',p,cancel:1});
    o.on=(p,f,e)=>{const k=++id;subs.set(k,{p,f,e});w.set(k,x=>{if(!x.ok&&e)e()});if(ws&&ws.readyState===1)raw({t:'on',id:k,p});return()=>{subs.delete(k);raw({t:'off',k})}};
    o.conn=f=>{up=f;if(ws&&ws.readyState===1)f(true)};return o};
  // ---- Firebase
  const fb=()=>{const a=firebase.initializeApp(FB),A=a.auth(),B=a.database(),o={};
    o.auth=f=>A.onAuthStateChanged(f);
    o.login=()=>{const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return A.signInWithPopup(p)};
    // the google window only opens if the tap itself opens it, so everything it needs is fetched before the button wakes up
    o.warm=()=>{const d=A._delegate;return Promise.resolve(d&&d._popupRedirectResolver&&d._popupRedirectResolver._initialize(d))};
    o.logout=()=>A.signOut();
    o.get=p=>B.ref(p).get().then(s=>s.val());o.set=(p,v)=>B.ref(p).set(v);o.upd=(p,v)=>B.ref(p).update(v);
    o.bye=(p,v)=>B.ref(p).onDisconnect().set(v);o.nobye=p=>B.ref(p).onDisconnect().cancel();
    o.on=(p,f,e)=>{const r=B.ref(p),h=r.on('value',s=>f(s.val()),()=>e&&e());return()=>r.off('value',h)};
    o.conn=f=>B.ref('.info/connected').on('value',s=>f(!!s.val()));return o};
  n.TS={'.sv':'timestamp'};
  ['get','set','upd','bye','nobye'].forEach(k=>n[k]=(p,v)=>D[k](clean(p),v));
  n.on=(p,f,e)=>D.on(clean(p),f,e);n.conn=f=>D.conn(f);n.dev=()=>D;
  n.quiet=(k,p,v)=>n[k](p,v).catch(()=>{});
  // letters that look alike count as the same name
  n.key=s=>s.trim().toLowerCase().normalize('NFKC').replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632);
  n.bad=s=>{s=s.trim();if([...s].length<3)return'اليوزر قصير. أقل شي 3 حروف.';if([...s].length>14)return'اليوزر طويل. أكثر شي 14 حرف.';if(!/^[\u0621-\u064aA-Za-z0-9_\u0660-\u0669]+$/.test(s))return'استخدم حروف عربية أو إنجليزية وأرقام و _ بس، بدون مسافات.';return''};
  const set=(s,e)=>{n.state=s;n.err=e||'';n.onstate&&n.onstate()};
  const next=async()=>{try{
    const own=await n.get('config/owner');n.own=own;n.owner=own===n.uid;if(await n.get('ban/'+n.uid).catch(()=>null))return set('ban');
    if(!own)return set('owner');
    if(n.owner&&!(await n.get('config/invite')))return set('owner');
    if(!(await n.get('members/'+n.uid)))return set('invite');
    const u=await n.get('users/'+n.uid);if(!u)return set('name');
    n.me=u;set('ok')}catch(e){set('fail',String(e.message||e))}};
  n.warm=false;const warm=()=>{if(n.warm)return;const ok=()=>{if(n.warm)return;n.warm=true;if(n.state==='out')n.onstate&&n.onstate()};if(!D.warm)return ok();setTimeout(ok,7000);D.warm().then(ok,ok)};
  n.start=()=>{if(typeof FB==='undefined'||(!FB&&!(typeof DEV!=='undefined'&&DEV)))return set('nocfg');D=FB?fb():dev();
    D.auth(u=>{if(!u){n.uid=null;n.me=null;set('out');return warm()}n.uid=u.uid;set('load');next()})};
  n.login=async()=>{const t0=Date.now();try{await D.login()}catch(e){const c=e.code||'';set('out',/cancelled/.test(c)?'':/popup-closed/.test(c)?(Date.now()-t0<9000?'نافذة قوقل انقفلت قبل ما يكمل الدخول. جرب مرة ثانية، وإذا تكررت افتح الموقع من كروم، أو من سفاري بدون التصفح الخاص.':''):/popup-blocked/.test(c)?(n.blk=(n.blk||0)+1)<2?'نافذة قوقل ما فتحت. اضغط الزر مرة ثانية.':'المتصفح يمنع نافذة قوقل. في الآيفون والآيباد: الإعدادات، ثم التطبيقات، ثم سفاري، واطفِ «حظر النوافذ المنبثقة». أو جرب من كروم.':/unauthorized-domain/.test(c)?'رابط الموقع مو مضاف في إعدادات Firebase (Authorized domains).':/network/.test(c)?'فيه مشكلة بالاتصال. جرب مرة ثانية.':'ما ضبط الدخول. إذا فاتح الرابط من داخل تطبيق مثل واتساب، افتحه في سفاري أو كروم.'+(c?` (${c.replace('auth/','')})`:''))}};
  n.logout=()=>D.logout();
  n.claim=async code=>{code=code.trim();try{await n.set('config/owner',n.uid)}catch(e){}if((await n.get('config/owner'))!==n.uid)return next();await n.set('config/invite',code);await n.set('members/'+n.uid,code).catch(()=>{});await next()};
  n.join=async code=>{try{await n.set('members/'+n.uid,code.trim())}catch(e){return'كود الدعوة غلط. تأكد منه من صاحب الموقع.'}await next();return''};
  n.take=async s=>{s=s.trim();const b=n.bad(s);if(b)return b;const k=n.key(s);
    const o=await n.get('names/'+k);if(o&&o!==n.uid)return'اليوزر هذا مأخوذ، أو قريب جداً من يوزر موجود. جرب غيره.';
    try{if(!o)await n.set('names/'+k,n.uid)}catch(e){return'سبقك عليه أحد قبل ثواني. جرب غيره.'}
    try{await n.set('users/'+n.uid,{n:s,k,at:n.TS})}catch(e){return'ما انحفظ اليوزر. جرب مرة ثانية.'}await next();return''};
  return n;
})();

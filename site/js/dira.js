// ليلة الديرة: the rules. Pure logic with no screen and no network, so it can be tested on its own (dev/dira.js).
const DR=(()=>{
  // فزعة has a value only when راعي النخوة lays it down as a شاهد
  // name, colour (r red, g green, b blue, k black), how many in the deck, accusation value
  const K={acc:['اتهام','r',35,1],ev:['دليل','r',3,3],wit:['شاهد','r',1,7],ali:['فزعة','g',3,7],skip:['ريّح شوي','g',3],camel:['الناقة','g',1],rob:['سرقة','g',1],fire:['حريق','g',1],pard:['إعفاء','g',2],fort:['حصن','b',1],gun:['سلاح','b',1],link:['ارتباط','b',2],cat:['القطة السوداء','b',1],cons:['المؤامرة','k',1],night:['الليل','k',1],storm:['إعصار','g',1]}; // storm is dealt only when the room turns it on
  const CARD=[];Object.entries(K).forEach(([k,x])=>{for(let i=0;i<x[2];i++)CARD.push(k)});
  const CH={help:'راعي النخوة',slip:'أبو حجّة',heir:'الورّاث',scrap:'أبو خردة',quick:'المستعجلة',free:'المحصّنة',tough:'الراسي',sharp:'المحقق',guard:'راعية الخزنة',echo:'الظل',clean:'أبو صفحة بيضا',gossip:'أم الأخبار',luck:'المحظوظ',seer:'الراصد'};
  // the four trial cards with a power. whoever holds one is still مسالم as far as the card says
  const SP=['p','x','h','r'];
  const TB={4:[1,5],5:[1,5],6:[2,5],7:[2,5],8:[2,4],9:[2,4],10:[2,3],11:[2,3],12:[2,3]};
  const DUR={char:30,ready:90,d0:5,dawn:60,d1:6,play:60,pick:30,heal:30,swap:24,n0:7,n1:60,n1z:8,nc:40,ncz:5,n2:40,res:18,over:0},AUTO=new Set(['d0','d1','n0','n1z','ncz']); // AUTO: the leader is talking, everybody waits
  let rnd=()=>{const c=globalThis.crypto;return c&&c.getRandomValues?c.getRandomValues(new Uint32Array(1))[0]/4294967296:Math.random()};
  const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},any=a=>a[rnd()*a.length|0];
  const col=id=>K[CARD[id]][1],kd=id=>CARD[id],has=(p,k)=>p.blue.some(c=>CARD[c]===k);
  // ---- these read either the host's full state or the public one
  const live=v=>v.ord.filter(u=>v.pl[u].al);
  const step=(v,u,d)=>{const n=v.ord.length;let i=v.ord.indexOf(u);for(let c=0;c<n;c++){i=(i+d+n)%n;if(v.pl[v.ord[i]].al)return v.ord[i]}return u};
  const eff=(v,u)=>{const c=v.pl[u].ch;if(c!=='echo')return c;const r=step(v,u,-1);return r===u?'echo':v.pl[r].ch};
  const val=(v,id,u)=>CARD[id]==='ev'&&eff(v,u)==='slip'?1:K[CARD[id]][3]||0;
  const tot=(v,u)=>v.pl[u].red.reduce((a,c)=>a+val(v,c,u),0);
  const need=(v,by,u)=>{const t=eff(v,u)==='tough',s=by&&eff(v,by)==='sharp';return t?(s?7:8):s?6:7};
  const hc=p=>p.hc!=null?p.hc:p.hand.length,front=p=>p.red.length+p.blue.length+p.skip.length;
  // who this card may be played on. first: the target already chosen for a two-target card. as: فزعة used as شاهد
  const elig=(v,me,k,first,as)=>{const two=k==='camel'||k==='rob',red=K[k][1]==='r'||k==='ali'&&as;
    return live(v).filter(u=>{const p=v.pl[u];if(u===me||u===first)return false;if(two&&first)return true;
      if(red)return !has(p,'fort');if(k==='ali')return p.red.some(c=>val(v,c,u)<=3);if(k==='camel')return front(p)>0;
      if(k==='rob'||k==='fire')return hc(p)>0&&eff(v,u)!=='guard';if(k==='pard')return p.blue.length>0;
      if(k==='link'||k==='cat')return eff(v,u)!=='free'&&!has(p,k);return true})
      .filter((u,i,a)=>!two||first||live(v).length>2)};
  // ---- the host's side
  const nm=(F,u)=>F.pl[u].n;
  const say=(F,t,i)=>{F.lg.push({i:++F.li,t,k:i||''});F.lg=F.lg.slice(-40)};
  const big=(F,k,t,s,x)=>{F.bg=[...F.bg.slice(-9),{i:++F.bi,k,t,s:s||'',...x}]};
  // small movements the phones animate: a card going from one place to another. dk the deck, dc the burned pile
  const fx=(F,a,b,o)=>{F.fx=[...(F.fx||[]).slice(-23),{i:++F.bi,a,b,...o}]};
  const go=(F,ph)=>{F.ph=ph;F.s++;F.in={}};
  const burn=(F,a)=>{F.disc.push(...a)};
  // الشايب protects only while his card is still face down
  const isC=(F,u)=>F.pl[u].al&&live(F).length>2&&F.pl[u].tr.some(t=>t.t==='c'&&!t.r);
  const hid=p=>p.tr.map((t,i)=>t.r?-1:i).filter(i=>i>=0);
  // hidden cards change places, so nobody can remember where one was
  const mixUp=p=>{const h=hid(p),c=shuf(h.map(i=>p.tr[i]));h.forEach((i,j)=>p.tr[i]=c[j])};
  // the black cat never goes into the deck or a hand: traitors put it down at dawn and move it every night
  const CAT=CARD.indexOf('cat'),drop=F=>{F.ord.forEach(u=>{const p=F.pl[u];p.blue=p.blue.filter(c=>c!==CAT)});F.disc=F.disc.filter(c=>c!==CAT)};
  const take=(F,u,n)=>{let g=0;while(g<n&&F.deck.length&&col(F.deck.at(-1))!=='k'){F.pl[u].hand.push(F.deck.pop());g++;fx(F,'dk',u)}return g}; // side draws stop before a black card
  // characters are dealt at random every game, and nobody gets the one he had last time
  const chars=(ord,last)=>{let c;for(let i=0;i<60;i++){c=shuf(Object.keys(CH));if(!ord.some((x,j)=>last[x.id]===c[j]))break}return c};
  const start=(list,o={})=>{const n=list.length,[k0,per]=TB[n],kn=k0+(o.more?1:0),ord=shuf(list),F={gid:Date.now().toString(36)+(rnd()*1e6|0).toString(36),o,ord:ord.map(x=>x.id),pl:{},deck:[],disc:[],turn:null,did:0,left:0,got:[],lk:0,ph:'',s:0,in:{},lg:[],li:0,bg:[],fx:[],bi:0,ak:{},kn:{},sw:{},nt:0,sh:null,vic:null,win:'',nar:o.nar||null,cat0:null,q:[],nx:null};
    const sp=SP.filter(x=>o.sp&&o.sp.includes(x));let tr=shuf([...Array(kn).fill('k'),'c',...sp,...Array(n*per-kn-1-sp.length).fill('s')]),cs=chars(ord,o.last||{}),D=shuf(CARD.map((_,i)=>i).filter(i=>!['cat','cons','night',...(o.storm?[]:['storm'])].includes(CARD[i])));
    if(o.force){const i=ord.findIndex(x=>x.id===o.force.id)*per,R=o.force.r,mine=j=>j>=i&&j<i+per,sw=(t,want)=>{const h=tr.findIndex((x,j)=>mine(j)===!want&&x===t),g=tr.findIndex((x,j)=>mine(j)===want&&x!=='k'&&x!=='c');if(h>=0&&g>=0)[tr[h],tr[g]]=[tr[g],tr[h]]},cnt=t=>tr.filter((x,j)=>mine(j)&&x===t).length;
      if(R==='k'){if(!cnt('k'))sw('k',true)}else if(i>=0){while(cnt('k'))sw('k',false);if(R==='c'&&!cnt('c'))sw('c',true);if(R==='s'&&cnt('c'))sw('c',false)}}
    ord.forEach((x,i)=>{const t=tr.slice(i*per,i*per+per);F.pl[x.id]={n:x.n,ch:cs[i],al:1,tr:t.map(t=>({t,r:0})),ex:t.includes('k')?1:0,hand:D.splice(0,3),red:[],blue:[],skip:[],u:0}});
    F.deck=[CARD.indexOf('night'),...shuf([...D,CARD.indexOf('cons')])];
    say(F,`بدت الليلة: ${kn===1?'خائن واحد':kn===2?'ورقتين خائن':'3 أوراق خائن'} بين ${n} من أهل الديرة.`);
    if(o.pick&&n<8){F.opt={};F.ord.forEach((u,i)=>F.opt[u]=[cs[i],cs[n+i]]);go(F,'char')}else go(F,'ready');return F};
  const know=F=>{const k=live(F).filter(u=>F.pl[u].ex);F.kn=Object.fromEntries(k.map(u=>[u,k.filter(x=>x!==u)]))};
  const dawn=F=>{know(F);go(F,'d0')};
  const vote=(F,k)=>{const c={};live(F).filter(u=>F.pl[u].ex&&F.in[u]&&F.in[u][k]).forEach(u=>{const t=F.in[u][k];c[t]=(c[t]||0)+1});const m=Math.max(0,...Object.values(c));return m?any(Object.keys(c).filter(t=>c[t]===m)):null};
  const turn=(F,u)=>{for(let i=0;i<60;i++){const p=F.pl[u];if(p.al&&!p.skip.length)break;if(p.al){fx(F,u,'dc',{c:p.skip[0]});burn(F,p.skip.splice(0,1));say(F,`${p.n} مريّح هالدور.`,'skip')}u=step(F,u,1)}F.turn=u;F.did=0;F.left=0;F.got=[];F.pl[u].got=[];F.lk=0;F.see=null;go(F,'play')};
  const over=(F,w)=>{F.win=w;F.ord.forEach(u=>F.pl[u].tr.forEach(t=>t.r=t.r||2));go(F,'over');big(F,w==='t'?'wint':'wink',w==='t'?'فازوا المسالمين':'فازوا الخونة',w==='t'?'انكشفت كل أوراق الخائن':'ما بقى في الديرة مسالم')};
  const won=F=>{if(F.win)return true;const L=live(F);if(!F.ord.some(u=>F.pl[u].tr.some(t=>t.t==='k'&&!t.r))){over(F,'t');return true}if(L.every(u=>F.pl[u].ex)){over(F,'k');return true}return false};
  const TN={s:'مسالم',k:'خائن',c:'الشايب',p:'قوة خارقة',x:'فخ',h:'علاج',r:'رجع الشيخ'};
  // turns one card over and starts what it does. by: who accused him, null when nobody did. night: quiet, everyone sees it in the morning
  const open=(F,u,i,by,night)=>{const p=F.pl[u],t=p.tr[i];t.r=1;if(night)F.res.cf.push([u,t.t]);say(F,`انكشفت من عند ${p.n}: ${TN[t.t]}`,'r'+t.t);
    const back=t.t==='r'&&live(F).find(x=>F.pl[x].tr.some(y=>y.t==='c'&&y.r)&&(x!==u||hid(p).length)),hit=t.t==='p'&&by&&by!==u&&F.pl[by].al,more=t.t==='x'&&hid(p).length,cure=t.t==='h'&&heals(F,u).length;
    if(!night)big(F,'card',p.n,TN[t.t],{c:t.t,u,d:{p:hit?`يكشف ورقة من عند ${nm(F,by)}!`:'محد اتهمه، فما صار شي',x:more?'تنفتح له ورقة ثانية!':'ما بقى له ورقة ثانية',h:cure?'يرجع ورقة مسالم لواحد من الديرة':'ما فيه أحد يتعالج',r:back?'ورقة الشايب ترجع تتقفل!':'الشايب مو مكشوف، فما لها فايدة'}[t.t]||''});
    if(!night)live(F).filter(x=>x!==u&&eff(F,x)==='gossip').forEach(x=>{if(take(F,x,1))say(F,`${nm(F,x)} سحبت ورقة من الأخبار.`)});
    if(won(F))return;
    if(back){const q=F.pl[back];q.tr.find(y=>y.t==='c').r=0;mixUp(q);say(F,`رجع الشيخ! ورقة الشايب عند ${q.n} تقفلت، ورجع يحمي.`,'rc');big(F,'back',q.n,'رجع الشيخ! ورقته تقفلت ورجع يحمي',{u:back})}
    if(hit)F.q.push({e:'p',u,by});if(t.t==='h')F.q.push({e:'h',u});
    if(more){say(F,`فخ! تنفتح ورقة ثانية من عند ${p.n}.`,'rx');open(F,u,any(hid(p)),by,night)}};
  const heals=(F,u)=>live(F).filter(x=>x!==u&&F.pl[x].tr.some(t=>t.t==='s'&&t.r));
  // a power still works when it was the holder's last card: he leaves right after it
  const show=(F,u,i,by,night)=>{open(F,u,i,by||null,night);if(F.win||hid(F.pl[u]).length)return;if(F.q.some(x=>x.u===u))F.q.push({e:'d',u});else die(F,u,'خلصت أوراقه')};
  // works through the waiting powers one at a time, then goes back to where the game stopped
  const next=F=>{while(F.q.length&&!F.win){const x=F.q.shift(),p=F.pl[x.u];if(!p.al)continue;
      if(x.e==='d'){if(!hid(p).length)die(F,x.u,'خلصت أوراقه');continue}
      if(x.e==='p'){const t=F.pl[x.by];if(!t.al||!hid(t).length)continue;mixUp(t);F.pk={by:x.u,tg:x.by,w:'pow'};say(F,`قوة خارقة! ${p.n} يكشف ورقة من عند ${t.n}.`,'rp');return go(F,'pick')}
      if(!heals(F,x.u).length){say(F,`علاج ${p.n} راح: ما فيه أحد يتعالج.`,'rh');continue}F.hl=x.u;return go(F,'heal')}
    if(F.win)return;const n=F.nx||{};F.nx=null;if(n.k==='swap')return swap(F);if(n.k==='day')return dayAgain(F);if(F.pl[n.by].al)go(F,'play');else turn(F,step(F,n.by,1))};
  const cure=(F,v)=>{const p=F.pl[v];p.tr.find(t=>t.t==='s'&&t.r).r=0;mixUp(p);say(F,`${nm(F,F.hl)} عالج ${p.n}: رجعت له ورقة مسالم مقلوبة.`,'rh');big(F,'heal',p.n,'تعالج! رجعت له ورقة مسالم',{u:v});next(F)};
  const die=(F,u,why)=>{const p=F.pl[u];if(!p.al||F.win)return;const L=live(F),pair=has(p,'link')&&L.find(x=>x!==u&&has(F.pl[x],'link')),H=L.filter(x=>x!==u&&eff(F,x)==='heir').sort((a,b)=>(F.pl[a].ch==='heir'?0:1)-(F.pl[b].ch==='heir'?0:1));
    p.al=0;p.tr.forEach(t=>{if(!t.r)t.n=1;t.r=1});say(F,`${p.n} طلع من الديرة: ${why}`,'die');big(F,'die',p.n,why,{u,tr:p.tr.map(t=>t.t+(t.n?'':'0'))});{const k=p.tr.some(t=>t.t==='k'),c=p.tr.some(t=>t.t==='c');say(F,k&&c?`${p.n} كان عنده خائن والشايب!`:k?`${p.n} كان خائن!`:c?`${p.n} كان الشايب!`:`أوراق ${p.n} كلها مسالم.`,k?'rk':c?'rc':'rs')}
    if(p.blue.includes(CAT)){p.blue=p.blue.filter(c=>c!==CAT);burn(F,[CAT]);fx(F,u,'dc',{c:CAT});say(F,`انحرقت القطة مع ${p.n}.`,'cat')}
    const g=[...p.hand,...p.blue];if(H.length&&!F.pur){g.forEach((c,i)=>{F.pl[H[i%H.length]].hand.push(c);if(i<6)fx(F,u,H[i%H.length])});if(g.length)say(F,`${H.map(x=>nm(F,x)).join(' و ')} ورث أوراق ${p.n}.`)}else burn(F,g);burn(F,[...p.red,...p.skip]);p.hand=[];p.blue=[];p.red=[];p.skip=[];
    if(won(F))return;if(pair&&eff(F,pair)!=='free')die(F,pair,'مربوط مع '+p.n);
    if(!F.win&&live(F).length===2&&!F.pur){F.pur=1;const ok=c=>!(col(c)==='b'||['camel','rob','pard'].includes(CARD[c]));F.deck=F.deck.filter(ok);F.disc=F.disc.filter(ok);live(F).forEach(x=>{const q=F.pl[x];q.hand=q.hand.filter(ok);q.blue=[]});say(F,'بقى اثنين: انحرقت الأوراق الزرقاء والناقة والسرقة والإعفاء، ووقفت حماية الشايب.');big(F,'two','بقى اثنين','المواجهة الأخيرة')}};
  const draw=F=>{while(!F.win){const u=F.turn;if(!F.pl[u].al)return turn(F,step(F,u,1));
      if(F.left<1){if(eff(F,u)==='luck'&&!F.lk&&F.got.length===2&&F.got.every(c=>CARD[c]==='acc')){F.lk=1;F.left=1;say(F,`حظ ${nm(F,u)}: ورقتين اتهام، وياخذ ثالثة.`)}else return turn(F,step(F,u,1))}
      F.left--;const c=F.deck.pop();if(c==null||CARD[c]==='night')return night(F);if(CARD[c]==='cons'){burn(F,[c]);return cons(F)}F.pl[u].hand.push(c);F.got.push(c);fx(F,'dk',u,F.lk?{t:'luck'}:{});F.pl[u].got=[...F.got]}};
  const cons=F=>{const h=live(F).find(u=>has(F.pl[u],'cat'));say(F,`${nm(F,F.turn)} سحب المؤامرة!`,'cons');big(F,'cons','المؤامرة',h?'القطة عند '+nm(F,h):'محد عنده القطة');
    if(h&&eff(F,h)!=='free'){mixUp(F.pl[h]);F.pk={by:F.turn,tg:h,w:'cons'};return go(F,'pick')}swap(F)};
  const swap=F=>{const L=live(F),g={};F.sw={};if(L.length<2)return won(F);
    if(F.o.mix){const pool=shuf(L.map(u=>{const p=F.pl[u];return p.tr.splice(any(hid(p)),1)[0]}));L.forEach((u,i)=>g[u]=[pool[i],''])}
    else{const out=Object.fromEntries(L.map(u=>{const p=F.pl[u];return[u,p.tr.splice(any(hid(p)),1)[0]]}));L.forEach(u=>{const l=step(F,u,1);g[u]=[out[l],l]})}
    L.forEach(u=>fx(F,g[u][1]||'dk',u,{t:'sw'}));L.forEach(u=>{const p=F.pl[u],[c,f]=g[u],was=p.ex;p.tr=[...p.tr.filter(t=>t.r),...shuf([...p.tr.filter(t=>!t.r),c])];if(c.t==='k')p.ex=1;F.sw[u]={t:c.t,f,nw:!was&&p.ex?1:0}});go(F,'swap')};
  const night=F=>{F.nt++;F.sh=null;F.vic=null;F.res=null;know(F);say(F,'نزل الليل على الديرة.','night');go(F,'n0')};
  const dayAgain=F=>{const g=F.cat1;F.cat1=null;if(!F.pur){if(g&&F.pl[g].al){drop(F);F.pl[g].blue.push(CAT);fx(F,'dk',g,{c:CAT,t:'cat'});say(F,`الخونة نقلوا القطة السوداء إلى ${nm(F,g)}.`,'cat');big(F,'cat',nm(F,g),'صارت عنده القطة السوداء')}}
    const n=CARD.indexOf('night'),k=[...F.deck,...F.disc].filter(c=>c!==n&&c!==CAT);F.deck=[n,...shuf(k)];F.disc=[];F.sh=null;draw(F)};
  // who still has to answer in a phase where everybody answers
  const wait=F=>{const L=live(F),ph=F.ph;if(ph==='dawn')return L.filter(u=>F.pl[u].ex&&!F.in[u]);if(ph==='n1')return L.filter(u=>F.pl[u].ex&&!(F.in[u]&&F.in[u].v&&(F.pur||F.in[u].g)));if(ph==='nc')return L.filter(u=>isC(F,u)&&!F.in[u]);if(ph==='char'||ph==='ready'||ph==='swap'||ph==='res')return L.filter(u=>!F.in[u]);if(ph==='n2')return L.filter(u=>!safe(F,u)&&!F.in[u]);if(ph==='play')return[F.turn];if(ph==='pick')return[F.pk.by];if(ph==='heal')return[F.hl];return[]};
  const safe=(F,u)=>F.sh===u||has(F.pl[u],'gun');
  // closes the phase with whatever answers arrived; used when all are in, or the time is up
  const end=F=>{const ph=F.ph,L=live(F);
    if(ph==='char'){F.ord.forEach(u=>F.pl[u].ch=F.opt[u][F.in[u]?F.in[u].v:0]);F.opt=null;return go(F,'ready')}
    if(ph==='ready')return dawn(F);
    if(ph==='d0')return go(F,'dawn');
    if(ph==='dawn'){F.cat0=vote(F,'v')||any(L);return go(F,'d1')}
    if(ph==='d1'){const u=F.cat0;F.pl[u].blue.push(CARD.indexOf('cat'));fx(F,'dk',u,{c:CARD.indexOf('cat'),t:'cat'});say(F,`القطة السوداء عند ${nm(F,u)}، ويبدأ الدور منه.`,'cat');big(F,'cat',nm(F,u),'عنده القطة، ويبدأ');return turn(F,u)}
    if(ph==='play'){if(F.did)return turn(F,step(F,F.turn,1));F.left=2;F.did=1;say(F,`${nm(F,F.turn)} سحب ورقتين.`);return draw(F)}
    if(ph==='pick'){return pick(F,any(hid(F.pl[F.pk.tg])))}
    if(ph==='swap'){if(!won(F))draw(F);return}
    if(ph==='n0')return go(F,'n1');
    if(ph==='n1'){F.vic=vote(F,'v');F.cat1=F.pur?null:vote(F,'g');return go(F,'n1z')}
    if(ph==='n1z'){if(L.some(u=>isC(F,u)))return go(F,'nc');L.forEach(u=>mixUp(F.pl[u]));return go(F,'n2')}
    if(ph==='nc'){const c=L.find(u=>isC(F,u)&&F.in[u]);F.sh=c?F.in[c].v:null;return go(F,'ncz')}
    if(ph==='ncz'){if(F.sh)say(F,`الشايب حط درعه عند ${nm(F,F.sh)}.`,'fort');L.forEach(u=>mixUp(F.pl[u]));return go(F,'n2')}
    if(ph==='n2'){const cf=L.filter(u=>!safe(F,u)&&F.in[u]&&F.in[u].c>=0&&hid(F.pl[u]).length>1&&hid(F.pl[u]).includes(F.in[u].c)).map(u=>[u,F.in[u].c]),v=F.vic,s=!v?'none':F.sh===v?'sh':has(F.pl[v],'gun')?'gun':cf.some(x=>x[0]===v)?'cf':'';
      F.res={cf:[],v:s==='none'?null:v,s};for(const [u,i] of cf){if(F.win)break;if(F.pl[u].al&&!F.pl[u].tr[i].r)show(F,u,i,null,1)}
      if(!F.win){if(!s)die(F,v,'اغتالوه الخونة بالليل');else{say(F,s==='none'?'مرّت الليلة بسلام.':'الخونة حاولوا يغتالون، وما قدروا.','fort')}}if(!F.win)go(F,'res');return}
    if(ph==='heal')return cure(F,any(heals(F,F.hl)));
    if(ph==='res'){F.nx={k:'day'};return next(F)}};
  const pick=(F,i)=>{const{by,tg,w}=F.pk;if(w==='acc')F.nx={k:'play',by};if(w==='cons')F.nx={k:'swap'};show(F,tg,i,w==='acc'?by:null);if(!F.win)next(F)};
  const hitT=(F,by,u)=>{if(tot(F,u)<need(F,by,u))return;const p=F.pl[u],b=F.pl[by];p.red.slice(0,7).forEach(c=>fx(F,u,'dc',{c}));burn(F,p.red.splice(0));if(eff(F,by)==='clean'&&b.red.length){b.red.forEach(c=>fx(F,by,'dc',{c}));burn(F,b.red.splice(0));say(F,`${b.n} نظّف صفحته من الاتهامات.`)}if(eff(F,by)==='quick'){const g=take(F,by,2);if(g)say(F,`${b.n} سحبت ${g===2?'ورقتين':'ورقة'} قبل الكشف.`)}F.pk={by,tg:u,w:'acc'};say(F,`اكتملت الاتهامات على ${p.n}، و${b.n} يكشف له ورقة.`);go(F,'pick')};
  const dup=F=>live(F).forEach(u=>{const p=F.pl[u],l=p.blue.filter(c=>CARD[c]==='link');if(l.length>1){p.blue=p.blue.filter(c=>CARD[c]!=='link');burn(F,l);say(F,`ورقتين الارتباط صارت عند ${p.n} وانحرقت.`)}});
  const play=(F,u,a)=>{const p=F.pl[u],id=a.c,k=CARD[id];if(!p.hand.includes(id))return'الورقة مو معك.';if(K[k][1]==='k')return'ما تنلعب.';
    if(k==='storm'){p.hand.splice(p.hand.indexOf(id),1);F.did=1;fx(F,u,'dc',{c:id});burn(F,[id]);const L=live(F),was=Object.fromEntries(L.map(x=>[x,F.pl[x].ch])),c=chars(L.map(x=>({id:x})),was);L.forEach((x,i)=>{F.pl[x].ch=c[i];F.pl[x].u=0});F.see=null;say(F,`${p.n} لعب الإعصار، وتبدلت كل الشخصيات!`,'storm');big(F,'storm','الإعصار','تبدلت شخصيات الكل');return''}const as=k==='ali'&&a.as&&eff(F,u)==='help',two=k==='camel'||k==='rob';
    if(!elig(F,u,k,null,as).includes(a.t))return'ما تقدر تلعبها على هاللاعب.';if(two&&!elig(F,u,k,a.t).includes(a.t2))return'اختر لاعب ثاني.';const q=F.pl[a.t],z=two&&F.pl[a.t2];
    if(k==='pard'&&!q.blue.includes(a.b))return'اختر الورقة الزرقاء.';
    p.hand.splice(p.hand.indexOf(id),1);F.did=1;const N=K[k][0];fx(F,u,a.t,{c:id,t:K[k][1]==='r'||as?'hit':k});
    if(K[k][1]==='r'){q.red.push(id);say(F,`${p.n} حط ${N} على ${q.n}.`,'acc');hitT(F,u,a.t)}
    else if(as){q.red.push(id);say(F,`${p.n} لعب فزعته كأنها شاهد على ${q.n}.`,'acc');hitT(F,u,a.t)}
    else if(k==='ali'){burn(F,[id]);const o=q.red.filter(c=>val(F,c,a.t)===1).slice(0,3),h=q.red.find(c=>val(F,c,a.t)===3),r=o.length===3||h==null?o:[h];q.red=q.red.filter(c=>!r.includes(c));r.forEach(c=>fx(F,a.t,'dc',{c}));burn(F,r);say(F,`${p.n} فزع لـ${q.n} وخفف عنه الاتهامات.`,'ali')}
    else if(k==='skip'){q.skip.push(id);say(F,`${p.n} ريّح ${q.n} دور كامل.`,'skip')}
    else if(k==='camel'){burn(F,[id]);[...q.red,...q.blue,...q.skip].slice(0,8).forEach(c=>fx(F,a.t,a.t2,{c,t:K[CARD[c]][1]==='r'?'hit':''}));['red','blue','skip'].forEach(x=>{z[x].push(...q[x]);q[x]=[]});say(F,`${p.n} نقل كل اللي قدام ${q.n} إلى ${z.n}.`,'camel');dup(F);hitT(F,u,a.t2)}
    else if(k==='rob'){burn(F,[id]);q.hand.slice(0,6).forEach(()=>fx(F,a.t,a.t2));z.hand.push(...q.hand.splice(0));say(F,`${p.n} سرق أوراق ${q.n} وعطاها ${z.n}.`,'rob')}
    else if(k==='fire'){burn(F,[id]);q.hand.slice(0,6).forEach(()=>fx(F,a.t,'dc',{t:'burn'}));burn(F,q.hand.splice(0));say(F,`${p.n} حرق أوراق ${q.n}.`,'fire')}
    else if(k==='pard'){fx(F,a.t,'dc',{c:a.b});burn(F,[id,a.b]);q.blue=q.blue.filter(c=>c!==a.b);say(F,`${p.n} شال ${K[CARD[a.b]][0]} من عند ${q.n}.`,'pard')}
    else{q.blue.push(id);say(F,`${p.n} حط ${N} عند ${q.n}.`,k);dup(F)}return''};
  // one player's move. returns '' when it counted, or the reason it did not
  const act=(F,u,a)=>{const p=F.pl[u],ph=F.ph;if(a&&u===F.nar&&a.k==='nx'){if(a.s===F.s&&AUTO.has(ph))end(F);return''}if(!p||!a||F.win)return'ما تقدر الحين.';if(!p.al)return'أنت برا الجولة.';if(a.s!==F.s)return'تأخرت، تغيّر الدور.';const L=live(F),all=()=>{if(!wait(F).length)end(F);return''};
    if(ph==='char'){if(![0,1].includes(a.v))return'اختر وحدة.';F.in[u]={v:a.v};return all()}
    if(ph==='ready'||ph==='swap'||ph==='res'){F.in[u]={v:1};return all()}
    if(ph==='dawn'||ph==='n1'){if(!p.ex)return'غمّض عيونك.';if(a.v!=null&&!L.includes(a.v)||a.g!=null&&(ph!=='n1'||!L.includes(a.g))||a.v==null&&a.g==null)return'اختر لاعب.';if(ph==='n1'&&a.v!=null&&F.pl[a.v].ex)return'هذا منكم! اختر واحد ثاني.';F.in[u]={...F.in[u],...(a.v!=null?{v:a.v}:{}),...(a.g!=null?{g:a.g}:{})};return all()}
    if(ph==='nc'){if(!isC(F,u))return'غمّض عيونك.';if(!L.includes(a.v)||a.v===u)return'اختر واحد غير نفسك.';F.in[u]={v:a.v};return all()}
    if(ph==='n2'){if(safe(F,u))return'أنت محمي.';if(F.in[u])return'قررت خلاص.';if(a.c>=0&&hid(p).length<2)return'ما تقدر تكشف آخر ورقة.';F.in[u]={c:a.c>=0?any(hid(p)):-1};return''} // the host closes this phase a moment later, so the last player also sees his card. // which card turns over is chance, never a choice
    if(ph==='heal'){if(F.hl!==u)return'مو أنت اللي تعالج.';if(!heals(F,u).includes(a.v))return'اختر واحد عنده ورقة مسالم مكشوفة.';cure(F,a.v);return''}
    if(ph==='pick'){if(F.pk.by!==u)return'مو دورك.';if(!hid(F.pl[F.pk.tg]).includes(a.i))return'اختر ورقة مقلوبة.';pick(F,a.i);return''}
    if(ph==='play'){if(F.turn!==u)return'مو دورك.';const e=eff(F,u);
      if(a.k==='play')return play(F,u,a);
      if(a.k==='draw'){if(F.did)return'لعبت من يدك، فما تسحب هالدور.';end(F);return''}
      if(a.k==='end'){if(!F.did)return'لازم تسحب أو تلعب.';end(F);return''}
      if(a.k==='scrap'){const g=[...new Set(a.g||[])];if(e!=='scrap'||F.did||p.u>1)return'ما تقدر الحين.';if(!g.length||g.length>2||g.some(c=>!F.disc.includes(c)||col(c)==='k'||c===CAT))return'اختر ورقة أو ورقتين.';p.u++;F.disc=F.disc.filter(c=>!g.includes(c));p.hand.push(...g);g.forEach(()=>fx(F,'dc',u));say(F,`${p.n} طلّع ${g.length===2?'ورقتين':'ورقة'} من المحروق.`);turn(F,step(F,u,1));return''}
      if(a.k==='see'){if(e!=='seer'||p.u||F.see)return'استخدمتها.';p.u=1;F.see=F.deck.slice(-5).reverse();say(F,`${p.n} يطالع أول الأوراق ويرتبها.`);return''}
      if(a.k==='ord'){if(!F.see||F.see.length!==(a.g||[]).length||F.see.some(c=>!a.g.includes(c)))return'رتبها كلها.';F.deck.splice(-F.see.length,F.see.length,...[...a.g].reverse());F.see=null;return''}}
    return'ما تقدر الحين.'};
  // ---- what leaves the host's device: the public table, and one private slice per player
  const pub=F=>({gid:F.gid,ph:F.ph,s:F.s,ord:F.ord,turn:F.turn,did:F.did,dk:F.deck.length,dc:F.disc.length,nt:F.nt,sh:F.ph==='n2'?F.sh:null,pk:F.ph==='pick'?F.pk:null,hl:F.ph==='heal'?{u:F.hl,l:heals(F,F.hl)}:null,sp:SP.filter(x=>(F.o.sp||[]).includes(x)),res:F.ph==='res'?F.res:null,win:F.win,pur:F.pur||0,nar:F.nar,bots:F.o.bots||0,lg:F.lg.slice(-14),bg:F.bg,fx:F.fx,dn:['char','ready','swap','n2','res'].includes(F.ph)?live(F).length-wait(F).length:0,
    pl:Object.fromEntries(F.ord.map(u=>{const p=F.pl[u];return[u,{n:p.n,ch:p.ch,al:p.al,red:p.red,blue:p.blue,skip:p.skip,hc:p.hand.length,u:p.u,tr:p.tr.map(t=>t.r?t.t:0),...(F.win?{ex:p.ex}:{})}]}))});
  const mine=(F,u)=>{const p=F.pl[u],e=p.al?eff(F,u):'',n=['dawn','n1'].includes(F.ph);return{s:F.s,hand:p.hand,tr:p.tr.map(t=>t.t),ex:p.ex,c:isC(F,u)?1:0,...(p.ex&&F.kn[u]?{kn:F.kn[u]}:{}),...(n&&p.ex?{mt:Object.fromEntries((F.kn[u]||[]).filter(x=>F.in[x]).map(x=>[x,F.in[x]]))}:{}),...(F.in[u]?{in:F.in[u]}:{}),...(p.got&&p.got.length?{got:p.got}:{}),...(F.ph==='swap'?{sw:F.sw[u]}:{}),...(F.see&&F.turn===u?{see:F.see}:{}),...(e==='scrap'&&F.turn===u&&p.u<2?{dis:F.disc.filter(c=>col(c)!=='k'&&c!==CAT)}:{}),...(F.opt?{opt:F.opt[u]}:{})}};
  const all=F=>({...Object.fromEntries(F.ord.map(u=>[u,{h:F.pl[u].hand,t:F.pl[u].tr.map(t=>t.t),e:F.pl[u].ex}])),_:{in:F.in,vic:F.vic}});
  // a test player. it only uses what a person in its seat would know
  const bot=(F,u)=>{const p=F.pl[u],s=F.s,L=live(F),me=p.ex,mates=me?(F.kn[u]||[]):[],foe=L.filter(x=>x!==u&&!mates.includes(x)),out=x=>F.pl[x].tr.some(t=>t.t==='k'&&t.r),hot=(l,f)=>{let b=null,m=-1e9;l.forEach(x=>{const v=f(x)+rnd()*3;if(v>m){m=v;b=x}});return b},want=x=>(me?mates.includes(x)?-9:1:out(x)?6:0)+tot(F,x)*.8;
    switch(F.ph){case'char':return{s,v:rnd()*2|0};case'ready':case'swap':case'res':return{s};
      case'dawn':return{s,v:any(L)};case'n1':{const v=any(foe.filter(x=>!F.pl[x].ex)),q=L.filter(x=>x!==v);return{s,v,...(F.pur?{}:{g:any(q)})}}case'nc':return{s,v:any(L.filter(x=>x!==u))};
      case'n2':{const h=hid(p);return{s,c:!me&&h.length>2&&rnd()<.55?1:-1}}
      case'pick':return{s,i:any(hid(F.pl[F.pk.tg]))};case'heal':{const l=heals(F,u),m=l.filter(x=>me?mates.includes(x):!out(x));return{s,v:any(m.length?m:l)}}
      case'play':{const e=eff(F,u);if(F.see)return{s,k:'ord',g:[...F.see]};if(e==='seer'&&!p.u&&rnd()<.3)return{s,k:'see'};
        if(e==='scrap'&&!F.did&&p.u<2&&rnd()<.4){const g=F.disc.filter(c=>col(c)!=='k'&&c!==CAT).sort((a,b)=>(K[CARD[b]][3]||0)-(K[CARD[a]][3]||0)).slice(0,2);if(g.length)return{s,k:'scrap',g}}
        const go_=F.did||p.hand.length>3||rnd()<.35;if(go_)for(const c of shuf(p.hand)){const k=CARD[c];if(k==='storm'){if(rnd()<.4)return{s,k:'play',c};continue}const red=K[k][1]==='r',as=k==='ali'&&e==='help'&&rnd()<.6,l=elig(F,u,k,null,as);if(!l.length)continue;
          if(red||as){const t=hot(l,want);if(want(t)<-5)continue;return{s,k:'play',c,t,as}}if(!red&&rnd()<.45)continue;
          const good=['ali','fort','gun'].includes(k),pool=good?l.filter(x=>me?mates.includes(x):!out(x)):l.filter(x=>!mates.includes(x));if(!pool.length)continue;const t=good?any(pool):hot(pool,want);
          if(k==='camel'||k==='rob'){const m=elig(F,u,k,t).filter(x=>!mates.includes(x)||k==='rob');if(!m.length)continue;return{s,k:'play',c,t,t2:any(m)}}return{s,k:'play',c,t,b:k==='pard'?any(F.pl[t].blue):null}}
        return{s,k:F.did?'end':'draw'}}}return null};
  return{K,CARD,CH,TB,DUR,AUTO,SP,bot,TN,start,act,end,wait,pub,mine,all,live,step,eff,val,tot,need,elig,has,hid,col,kd,isC,safe,set rnd(f){rnd=f}};
})();
if(typeof module!=='undefined')module.exports=DR;

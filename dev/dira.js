// plays thousands of random games of ليلة الديرة and checks that no card is lost, nothing leaks and every game ends
const D=require('../site/js/dira.js');let seed=1;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/2**32};D.rnd=rnd;const any=a=>a[rnd()*a.length|0];
const st={},bad=m=>{throw new Error(m)};let seenAs=0,scr=0,fk=0,fr=0,ord=0,cam=0,errs={};
function check(F){const c=[...F.deck,...F.disc];F.ord.forEach(u=>{const p=F.pl[u];c.push(...p.hand,...p.red,...p.blue,...p.skip);if(!p.al&&(p.hand.length||p.red.length||p.blue.length))bad('dead holds')
    if(p.al&&!F.win&&!D.hid(p).length)bad('alive without cards');if(p.tr.some(t=>t.t==='k')&&!p.ex)bad('ex')});
  if(new Set(c).size!==c.length)bad('dup');const night=['n0','n1','n1z','nc','ncz','n2','res'].includes(F.ph)||F.win;if(!F.pur&&!night&&c.length!==(['char','ready','d0','dawn','d1'].includes(F.ph)?56:57))bad('count '+c.length+F.ph);
  const [k,per]=D.TB[F.ord.length];const T=F.ord.flatMap(u=>F.pl[u].tr);if(T.length!==per*F.ord.length||T.filter(t=>t.t==='k').length!==k+(F.o.more?1:0)||T.filter(t=>t.t==='c').length!==1)bad('trials');
  const pb=JSON.stringify({...D.pub(F),fx:0,bg:0,lg:0});if(!F.win&&/"(ex|t|hand)":/.test(pb.replace(/"t":"[^"]*","s":/g,'').replace(/"t":"[^"]*","k":/g,'')))bad('leak '+pb.slice(0,300));
  if(!F.win){const L=D.live(F);if(L.every(u=>F.pl[u].ex)&&F.ph!=='swap')bad('missed win k');if(L.length===2&&L.some(u=>F.pl[u].blue.length))bad('blue at two')}}
function bot(F,u){const p=F.pl[u],s=F.s,L=D.live(F);
  switch(F.ph){case'char':return{s,v:rnd()*2|0};case'ready':case'swap':case'res':return{s};case'dawn':return{s,v:any(L)};
   case'n1':return{s,v:any(L)};case'nc':return{s,v:any(L.filter(x=>x!==u))};case'n2':{const h=D.hid(p);return{s,c:h.length>1&&rnd()<.5?any(h):-1}}
   case'pick':return{s,i:any(D.hid(F.pl[F.pk.tg]))};
   case'play':{const e=D.eff(F,u);if(F.see)return ord++,{s,k:'ord',g:F.see.slice().reverse()};if(e==='seer'&&!p.u&&rnd()<.5)return{s,k:'see'};
     if(e==='scrap'&&!F.did&&p.u<2){const g=F.disc.filter(c=>D.col(c)!=='k').slice(0,2);if(g.length)return scr++,{s,k:'scrap',g}}
     if(rnd()<.75)for(const c of p.hand){const k=D.kd(c),as=k==='ali'&&e==='help'&&rnd()<.7,l=D.elig(F,u,k,null,as);if(!l.length)continue;const t=any(l);if(k==='camel'||k==='rob'){const m=D.elig(F,u,k,t);if(!m.length)continue;cam++;return{s,k:'play',c,t,t2:any(m)}}if(as)seenAs++;return{s,k:'play',c,t,as,b:k==='pard'?any(F.pl[t].blue):null}}
     return{s,k:F.did?'end':'draw'}}}}
const N=+process.argv[2]||6000,SM=process.argv[3]==='smart';for(let g=0;g<N;g++){const n=4+g%9,o={pick:rnd()<.5&&n<8,mix:rnd()<.3,more:!SM&&rnd()<.3,nar:rnd()<.3?'nar':null,...(rnd()<.4?{force:{id:'u0',r:any(['k','c','s'])}}:{})};let F=D.start(Array.from({length:n},(_,i)=>({id:'u'+i,n:'لاعب'+i})),o),c=0;
  while(!F.win){if(++c>6000)bad('endless '+n+F.ph);if(c%7===0)F=JSON.parse(JSON.stringify(F));check(F);const w=D.wait(F);if(D.AUTO.has(F.ph)){if(w.length)bad('auto');if(F.o.nar){if(D.act(F,'nar',{k:'nx',s:F.s}))bad('nar')}else D.end(F);continue}if(!w.length){if(D.fake(F)){fk++;D.end(F);continue}bad('stuck '+F.ph)}if(F.o.force&&F.ph==='ready'){const p=F.pl.u0,h=t=>p.tr.some(x=>x.t===t),R=F.o.force.r;if(R==='k'?!h('k'):h('k')||(R==='c')!==h('c'))bad('force '+R);fr++}
    F.ord.forEach(u=>D.pub(F).pl[u].tr.forEach((t,i)=>{if(t==='c'&&!F.pl[u].tr[i].k&&!F.win)bad('شايب shown')}));if(D.pub(F).fx.some(x=>x.c!=null&&x.a==='dk'&&D.kd(x.c)!=='cat'))bad('fx leak');if(rnd()<.05){D.end(F);continue}const u=any(w),e=D.act(F,u,SM?D.bot(F,u):bot(F,u));if(e){errs[e]=(errs[e]||0)+1}F.ord.forEach(x=>D.mine(F,x))}
  check(F);const k=n;st[k]=st[k]||{g:0,t:0,c:0,nt:0};st[k].g++;st[k].t+=F.win==='t';st[k].c+=c;st[k].nt+=F.nt}
console.log(Object.entries(st).map(([k,x])=>`${k}p: ${x.g} games, town ${Math.round(x.t/x.g*100)}%, moves ${Math.round(x.c/x.g)}, nights ${(x.nt/x.g).toFixed(2)}`).join('\n'));{const last={},n=12;for(let i=0;i<200;i++){const F=D.start(Array.from({length:n},(_,i)=>({id:'u'+i,n:'x'})),{last:{...last}});F.ord.forEach(u=>{if(last[u]===F.pl[u].ch)bad('same character twice');last[u]=F.pl[u].ch})}}
console.log({fk,fr,seenAs,scr,ord,cam,errs});

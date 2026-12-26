// thousands of rounds of الأرشيف, and every card checked
const fs=require('fs'),vm=require('vm'),A=require('assert');const x={Math,Date,console};vm.createContext(x);
const src=fs.readFileSync(__dirname+'/../site/js/arch.js','utf8');vm.runInContext(src.slice(0,src.indexOf('// AU:'))+';this.ARC=ARC',x);const AR=x.ARC,D=JSON.parse(fs.readFileSync(__dirname+'/../site/data/cards.json'));AR.load(D);
D.K.forEach((k,i)=>{const g=k[8];A.equal(g.filter(e=>!e[0]).length,k[4],'home '+i);A.equal(g.filter(e=>e[0]).length,k[5],'away '+i);A(D.T[k[2]]&&D.T[k[3]]&&D.C[k[0]]&&/^\d{4}(-\d{4})?$/.test(k[1]),i+'');g.forEach(e=>{A(D.P[e[2]]);if(e.length>3){A(D.P[e[3]]);A.notEqual(e[2],e[3])}});A(g.every((e,j)=>!j||e[1]>=g[j-1][1]),'order '+i)});
const N=+process.argv[2]||4000,st={win:{0:0,1:0,2:0},t:{},why:{},cards:0,turns:0,pts:0,hid:0};
for(let n=0;n<N;n++){const l=n%3,F=AR.start([{id:'a',n:'أ',bot:2},{id:'b',n:'ب',bot:l+1}],{n:n%5?5:0,w:n%5&&n%2?0:15,m:[1,0,3,99][n%4],st:n%7===0?1:null,t:20,g:n%2?AR.GK:['ksa']},[]);if(n%7===0)A.equal(F.turn,'b');let c=0;
  while(!F.win){if(++c>4000)throw Error('stuck');const p=AR.pub(F),v=AR.val(D.K[F.k],F.sl[F.tg]);
    if(F.ph==='wait'){A.equal(p.sl.length+p.gs.length,0);A(!('hs'in p));A.equal(F.sl.filter(q=>q.o).length,0);const j=JSON.stringify(p);A(!j.includes('"k"'));A.notEqual(AR.act(F,F.turn==='a'?'b':'a',{s:F.s,k:'go'}),'');A.equal(AR.act(F,F.turn,{s:F.s,k:'go'}),'');continue}
    if(F.ph==='ask'){A(p.pts<=10);A(['g','p'].includes(F.sl[F.tg].t));{const o=F.sl.filter((q,i)=>!q.o&&i!==F.tg);if(F.sl[1].o)A.equal(o.length,0);else if(o.length>1){const s0=F.s;A.notEqual(AR.act(F,F.turn,{s:F.s,k:'open',i:1}),'');A.equal(F.s,s0)}}A(!('v'in p.sl[p.tg]),'target leaked');p.sl.forEach((q,i)=>{if(!q.o)A(!('v'in q))});if(F.x[F.turn]>1)throw Error('out player asked');if(!F.tr.length&&F.sl.filter(q=>q.o).length===0){st.hid+=AR.hid(F);st.cards++;st.t[F.sl[F.tg].t]=(st.t[F.sl[F.tg].t]||0)+1}
      st.turns++;if(Math.random()<.03){AR.late(F);continue}const u=F.turn;A.notEqual(AR.act(F,u==='a'?'b':'a',{s:F.s,k:'pass'}),'');const e=AR.act(F,u,{...AR.bot(F,u),...(F.db[u]&&Math.random()<.02?{d:1}:{})});A.equal(e,'')}
    else{const r=F.res;st.why[r.why]=(st.why[r.why]||0)+1;st.pts+=r.p;AR.late(F)}}
  if(F.o.w&&!F.o.n)A(F.sc[F.win]>=F.o.w);
  A(F.sc[F.win]>F.sc[F.ps.find(p=>p.id!==F.win).id]);A.equal(new Set(F.used).size,F.used.length);if(F.win==='b')st.win[l]++}
console.log('cards ok',D.K.length,'players',D.P.length);console.log(N,'games; middle bot against easy/middle/hard, the other wins',Object.values(st.win).map(w=>Math.round(w/(N/3)*100)+'%').join(' '));console.log(st)

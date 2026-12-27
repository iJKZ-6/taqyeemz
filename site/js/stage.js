// تقييمز: how each game looks and moves when it opens and when something is won. nothing here touches a rule.
Object.assign(FX,{
lights(){[0,.18,.36].forEach((t,i)=>{note(110+i*20,t,.1,.3,'square',60);hiss(t,.05,2600,.3)});hiss(.4,1.4,700,.12,1300)},
flap(){[0,.05,.1,.15].forEach((t,i)=>{note(900+i*60,t,.025,.1,'square');hiss(t,.03,3200,.22)});note(523,.2,.16,.13,'triangle')},
whis(){[0,.3].forEach((t,i)=>{note(2350,t,i?.5:.16,.12,'square',2300);note(2420,t,i?.5:.16,.09,'sine',2380)})},
goal(){hiss(0,.12,500,.5,200);hiss(.28,1.9,900,.42,1500);hiss(.3,1.6,1900,.22,1200);[523,659,784,1047].forEach((f,i)=>note(f,.34+i*.1,i===3?.7:.16,.17,'triangle'))},
aww(){hiss(0,1,900,.3,380);[392,330,262].forEach((f,i)=>note(f,i*.16,i===2?.5:.15,.13,'triangle',i===2?220:0))},
paddles(){hiss(0,.2,700,.25,3000);[392,494,587].forEach((f,i)=>note(f,.1+i*.05,.16,.14,'triangle'))},
drum(){for(let i=0;i<14;i++)note(130+i*4,i*.055,.05,.16+i*.01,'triangle',90);hiss(.8,.7,5200,.16);[392,523,659].forEach(f=>note(f,.82,.6,.13,'triangle'))},
lamps(){[330,392,494,587].forEach((f,i)=>note(f,.25+i*.22,.7,.09,'sine'))},
air(){note(880,0,.09,.12,'sine');note(1175,.12,.2,.12,'sine')}});
// a short opening when a match begins. a tap skips it, and it never comes back in the same match
const INT=(()=>{let el=null,tm=0;const K=KEY+'-int';
  const off=()=>{if(!el)return;const e=el;el=null;clearTimeout(tm);e.classList.add('out');setTimeout(()=>e.remove(),260)};
  const lamp=(x,h,i)=>`<div class="ilp" style="left:${x}%;--h:${h}px;--i:${i}"><svg viewBox="0 0 60 92" aria-hidden="true"><path d="M22 0h16v10H22z" fill="#8a5a22"/><path d="M12 14l8-8h20l8 8z" fill="#c98a35"/><path class="igl" d="M12 16h36l6 46H6z" fill="#3a2a50"/><path d="M12 16h36l6 46H6zM30 16v46M20 16l-3 46M40 16l3 46" fill="none" stroke="#c98a35" stroke-width="4"/><path d="M4 62h52l-8 14H12z" fill="#c98a35"/></svg></div>`;
  const ART={
    rate:()=>`<i class="icu l"></i><i class="icu r"></i><div class="iti"><div class="ipd">${[['8',0],['?',1],['10',2]].map(([t,i])=>`<b style="--i:${i};--c:${['#38c2b4','#e6372a','#7e9bff'][i]}">${t==='?'?'؟':t}</b>`).join('')}</div><strong>كم التقييم؟</strong></div>`,
    dira:()=>`<div class="isk"></div>${lamp(8,120,0)}${lamp(36,64,1)}${lamp(62,96,2)}${lamp(86,40,3)}<svg class="ihs" viewBox="0 0 390 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 120V62h44V44h14v18h32V30h52v32h26V52h20v10h40V24l22-14 22 14v38h36V48h48v14h54v58z" fill="#0a0616"/><path d="M58 74h10v14H58zM106 48h10v14h-10zM246 40h10v14h-10zM316 66h10v14h-10z" fill="#ffb63d"/></svg><div class="iti"><strong>ليلة الديرة</strong><span>جهّزوا نفسكم…</span></div>`};
  const go=(k,id)=>{try{if(sessionStorage.getItem(K+k)===String(id))return;sessionStorage.setItem(K+k,id)}catch(e){}if(still()||document.hidden)return;off();el=document.createElement('div');el.id='int';el.className='i_'+k;el.setAttribute('aria-hidden','true');el.innerHTML=ART[k]();el.onpointerdown=off;document.body.append(el);sfx({rate:'drum',dira:'lamps'}[k]);tm=setTimeout(off,{rate:1750,dira:2100}[k])};
  return{go,off}})();
// كم التقييم؟: everybody stands behind his desk, and the cards go up together
let RVA=0;
const desk=(o,cls='',x='')=>`<div class="jd ${cls}" style="--c:${COL[o.i%10]}"><div class="jc">${x}</div><div class="jp"><b>${esc(o.n)}</b>${o.s||''}</div></div>`;
const desks=l=>`<div class="jds n${Math.min(l.length,9)}">${l.join('')}</div>`;
const podium=r=>{const pl=r.map(x=>r.findIndex(y=>y.t===x.t&&y.d===x.d)),L=r.slice(0,3),o=L.length===3?[1,0,2]:[1,0];return`<div class="pod k${L.length}">${o.map(i=>`<div class="p${pl[i]+1}" style="--c:${COL[r[i].i%10]}"><span>${S.G.team?`<i class="pdt">${esc([...r[i].n][0])}</i>`:ava(r[i].n,pl[i]?'big':'huge')}</span><b>${esc(r[i].n)}</b><div><strong>${pl[i]+1}</strong><small>${r[i].t} نقطة</small></div></div>`).join('')}</div>`};
// النقاشات: a microphone and a lamp that says who is on
const airB=(t='على الهواء')=>`<div class="air"><i class="alm"></i><b>${t}</b><span class="awv" aria-hidden="true">${Array.from({length:18},(_,i)=>`<i style="--i:${i};--h:${[30,60,90,50,75,40,100,65,35,80,55,95,45,70,30,85,50,60][i]}%"></i>`).join('')}</span><svg viewBox="0 0 40 60" aria-hidden="true"><rect x="11" y="2" width="18" height="32" rx="9" fill="#f3ede2"/><path d="M11 12h18M11 19h18M11 26h18" stroke="#8d8798" stroke-width="2.500"/><path d="M5 22v5a15 15 0 0 0 30 0v-5M20 42v12M10 56h20" fill="none" stroke="#ffcb2e" stroke-width="4" stroke-linecap="round"/></svg></div>`;

// تقييمز: the game itself. Scores, posters, mods, styles, sound, مواجهة Ashz and the discussions.
let DATA=[];
const CATS={h:['رعب','M6 28V14a10 10 0 0 1 20 0v14l-4-3-3 3-3-3-3 3-3-3zM12 14v1M20 14v1'],a:['مغامرات','M16 4a12 12 0 1 0 0 24 12 12 0 0 0 0-24zM21 11l-3 7-7 3 3-7z'],k:['أكشن','M6 26L25 5l2 0 0 2L8 28M5 19l8 8M5 28l3-3'],s:['تصويب','M16 7a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM16 2v8M16 22v8M2 16h8M22 16h8'],o:['عالم مفتوح','M3 26L12 9l6 10 3-5 8 12zM23 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4'],g:['تقمص أدوار','M16 3l11 4v9c0 7-6 11-11 13C11 27 5 23 5 16V7zM16 10v12M11 15h10'],r:['سيارات','M4 21v-5l4-1 3-6h10l4 6 3 1v5zM10 24a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM23 24a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],f:['رياضة وقتال','M9 4h14v8a7 7 0 0 1-14 0zM9 6H4c0 5 2 7 5 7M23 6h5c0 5-2 7-5 7M16 19v6M10 28h12'],i:['مستقلة','M16 3l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z']};
const PF={PC:'نسخة PC',PS5:'نسخة PS5',PS4:'نسخة PS4',PS3:'PS3',PS2:'PS2',PS1:'PS1'};
const PL={T:['Steam','#1b3a57','M3 5h18v11H3zM9 20h6M12 16v4'],C:['PC','#4a4a55','M3 5h18v11H3zM9 20h6M12 16v4'],P:['PlayStation','#0a4fb3','M7 8h10a5 5 0 0 1 4 8c-2 2-4-2-6-2H9c-2 0-4 4-6 2a5 5 0 0 1 4-8zM8 10v3M6.500 11.500h3'],X:['Xbox','#0f7a0f','M7 8h10a5 5 0 0 1 4 8c-2 2-4-2-6-2H9c-2 0-4 4-6 2a5 5 0 0 1 4-8zM8 10v3M6.500 11.500h3'],N:['Nintendo','#d0101f','M2 7h20v10H2zM7 7v10M17 7v10'],M:['جوال','#5a3d8a','M7 2h10v20H7zM11 19h2']};
// original silhouettes in a 100x100 box, one per game theme
const MO={sword:'M50 4l8 12v48h14v8H56v18l-6 6-6-6V72H28v-8h14V16z',car:'M6 66V54l14-6 14-18h34l14 18 12 6v12h-8a11 11 0 0 1-22 0H36a11 11 0 0 1-22 0z',helmet:'M50 10c26 0 36 18 36 38v24l-20 18H34L14 72V48c0-20 10-38 36-38zM26 46v14l20 6h8l20-6V46z',mask:'M16 16c22 8 46 8 68 0 4 36-6 62-34 76C22 78 12 52 16 16zM28 42c4 10 14 10 18 2-6-6-12-6-18-2zM72 42c-4 10-14 10-18 2 6-6 12-6 18-2z',fist:'M22 40c0-8 10-10 13-4 0-9 14-10 15-2 1-7 14-6 14 3 3-5 14-4 14 5v24c0 14-10 24-26 24-20 0-30-12-30-28zM36 58h28v5H36z',eye:'M4 50c22-34 70-34 92 0-22 34-70 34-92 0zM50 30a20 20 0 1 0 0 40 20 20 0 0 0 0-40zM50 41a9 9 0 1 1 0 18 9 9 0 0 1 0-18z',aim:'M46 4h8v14a33 33 0 0 1 28 28h14v8H82a33 33 0 0 1-28 28v14h-8V82a33 33 0 0 1-28-28H4v-8h14a33 33 0 0 1 28-28zM50 27a23 23 0 1 0 0 46 23 23 0 0 0 0-46zM50 44a6 6 0 1 1 0 12 6 6 0 0 1 0-12z',planet:'M50 20c18 0 29 11 31 25 14-8 18-16 14-20s-14-2-24 3C60 21 40 20 29 32c-10 8-11 17-9 26C6 68 2 78 6 82s18 0 28-6c18 10 46-2 47-26C62 66 40 74 27 68c22-2 44-14 54-24-3-14-14-24-31-24z',ball:'M50 8a42 42 0 1 0 0 84 42 42 0 0 0 0-84zM50 32l18 13-7 21H39l-7-21zM47 14h6v14h-6zM14 48l14-4 2 6-14 4zM86 48l-14-4-2 6 14 4zM30 82l7-13 5 3-7 13zM70 82l-7-13-5 3 7 13z',leaf:'M84 10c6 44-12 70-46 68L24 92l-6-6 14-14C22 36 44 14 84 10zM74 22L40 64l4 4z',bolt:'M58 4L20 56h24l-8 40 44-56H54z',star:'M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z',bird:'M50 40c4-10 10-14 14-14 14-6 26 0 34 14-14-4-20 0-22 8-8-4-14 0-14 8-6 0-10 6-12 20-2-14-6-20-12-20 0-8-6-12-14-8-2-8-8-12-22-8 8-14 20-20 34-14 4 0 10 4 14 14z',hand:'M30 96V66L16 44c-4-8 6-12 10-6l8 12-4-36c0-8 10-8 11 0l4 28 1-34c1-8 11-8 11 0l1 34 6-28c2-8 11-6 10 2l-5 34 8-10c5-6 13 0 9 7L70 72v24z',robot:'M46 6h8v12h26v36H20V18h26zM32 28v12h12V28zM56 28v12h12V28zM26 60h48v28H26zM8 60h12v24H8zM80 60h12v24H80z',hat:'M4 64c14 6 20 4 24-2l8-34c4-10 10-2 14-2s10-8 14 2l8 34c4 6 10 8 24 2-6 16-26 22-46 22S10 80 4 64z',paw:'M50 46c16 0 28 18 28 30 0 16-16 12-28 12s-28 4-28-12c0-12 12-30 28-30zM36 10c8 0 11 26 2 28s-14-26-2-28zM64 10c-8 0-11 26-2 28s14-26 2-28zM12 32c9-3 19 20 10 24S4 36 12 32zM88 32c-9-3-19 20-10 24s18-20 10-24z',cube:'M50 6l40 22v44L50 94 10 72V28zM50 14L20 30l30 16 30-16zM16 36v32l30 17V52z',flame:'M52 4c6 22 30 28 30 56 0 20-14 34-32 34S18 80 18 62c0-14 8-20 12-30 4 6 6 10 8 16C48 38 50 22 52 4zM50 58c-8 8-12 12-12 20a12 12 0 0 0 24 0c0-8-6-12-12-20z',gun:'M4 28h88v18H62l-4 12H40l-6 32H12l8-40H4zM42 46l-1 6h12l2-6z',lamp:'M40 4h20v8h-6v6h-8v-6h-6zM30 20h40l6 12H24zM28 36h44v44H28zM24 84h52v10H24zM50 42c8 8 10 14 10 20a10 10 0 0 1-20 0c0-6 2-12 10-20z',skull:'M50 8c26 0 38 16 38 36 0 14-6 20-14 26v18H60V78h-6v10h-8V78h-6v10H26V70c-8-6-14-12-14-26C12 24 24 8 50 8zM32 38a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM68 38a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM50 58l-6 10h12z',city:'M4 96V44h16V24h18v20h6V6h16v30h8V20h16v34h12v42zM48 14v6h8v-6zM48 28v6h8v-6zM26 32v6h6v-6zM74 28v6h6v-6zM74 44v6h6v-6zM10 54v6h6v-6z',tree:'M50 4l24 28H62l20 24H66l22 26H56v14H44V82H12l22-26H18l20-24H26z',bow:'M24 6c46 8 62 44 54 82l-8-2c2-14 0-26-4-36L20 92l-8-8 46-44C48 26 36 18 22 14zM8 72l20 20-22 2z',house:'M50 6l44 40H82v48H60V66H40v28H18V46H6zM28 50v12h12V50zM60 50v12h12V50z',heart:'M50 92C20 68 6 52 6 34 6 10 38 4 50 26 62 4 94 10 94 34c0 18-14 34-44 58z',wave:'M2 62C10 24 42 10 70 22c16 8 18 24 6 28-8 2-14-4-12-10-16-2-24 16-10 28 14 10 32 4 44-6v32H2z',gear:'M42 4h16l3 12 9 4 11-6 11 11-6 11 4 9 8 3v12l-8 3-4 9 6 11-11 11-11-6-9 4-3 8H42l-3-8-9-4-11 6L8 83l6-11-4-9-8-3V48l8-3 4-9-6-11 11-11 11 6 9-4zM50 34a18 18 0 1 0 0 36 18 18 0 0 0 0-36z',drop:'M50 4c14 26 30 40 30 60a30 30 0 0 1-60 0C20 44 36 30 50 4zM32 62c0 12 8 20 18 20v-6c-8 0-12-6-12-14z',castle:'M6 94V34h6V20h8v8h8v-8h8v14h8V16l6-12 6 12v18h8V20h8v8h8v-8h8v14h6v60H60V74a10 10 0 0 0-20 0v20z',book:'M6 18c18-6 32-4 42 4v68c-10-8-24-10-42-4zM94 18c-18-6-32-4-42 4v68c10-8 24-10 42-4zM14 34v6c10-2 18-2 26 2v-6c-8-4-16-4-26-2zM86 34v6c-10-2-18-2-26 2v-6c8-4 16-4 26-2z',door:'M18 94V6h64v88zM28 16v68h44V16zM34 22h32v62L34 78zM56 48v8h6v-8z',peak:'M2 90L36 24l14 24L64 12l34 78zM64 30l-9 24 9-5 9 7z',bike:'M22 50a20 20 0 1 0 0 40 20 20 0 0 0 0-40zM78 50a20 20 0 1 0 0 40 20 20 0 0 0 0-40zM22 61a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM78 61a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM26 40h24l12-14H54v-8h16l14 34-8 2-6-12-16 26H36z',crown:'M8 24l22 24L50 12l20 36 22-24-8 52H16zM16 82h68v10H16z',hoop:'M10 6h80v50H70v-8h12V14H18v34h12v8H10zM36 28h28v16H36zM24 50h52v8h-6l-8 36h-6l2-14H42l2 14h-6l-8-36h-6zM38 58l2 14h20l2-14z',plane:'M46 6h8l4 30 38 22v10l-38-10-3 22 11 8v6l-16-4-16 4v-6l11-8-3-22L4 68V58l38-22z',truck:'M4 24h54v46H50a11 11 0 0 0-22 0H4zM62 36h18l16 18v16h-6a11 11 0 0 0-22 0h-6zM39 62a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM79 62a9 9 0 1 1 0 18 9 9 0 0 1 0-18z',rocket:'M50 2c18 14 22 36 18 58l14 14v14l-20-8H38l-20 8V74l14-14C28 38 32 16 50 2zM50 28a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM42 84h16l-8 14z',card:'M20 14l40-8 14 74-40 8zM66 20l14 4-12 66-18 4 26-6zM44 28c12 12 14 18 6 24l4 10H42l2-10c-10 0-12-10 0-24z',ghost:'M50 6c24 0 34 16 34 38v50l-11-10-12 10-11-10-11 10-12-10-11 10V44C16 22 26 6 50 6zM38 34a7 9 0 1 0 0 18 7 9 0 0 0 0-18zM62 34a7 9 0 1 0 0 18 7 9 0 0 0 0-18z',ring:'M50 10a40 40 0 1 0 0 80 40 40 0 0 0 0-80zM50 24a26 26 0 1 1 0 52 26 26 0 0 1 0-52z',key:'M30 24a24 24 0 1 0 22 32h10v12h12V56h6v12h12V44H52a24 24 0 0 0-22-20zM30 38a10 10 0 1 1 0 20 10 10 0 0 1 0-20z'};
const PAL=[['#17324d','#e8734a','#ffd9a0','#0c1c2c'],['#3a1330','#d9364f','#ffc38a','#1f0a1a'],['#0f4a4a','#5fc7a5','#f6f0c4','#082a2a'],['#2b2360','#8f7bea','#ffd1e8','#15103a'],['#5a2b12','#f0a030','#fff0c0','#2f1507'],['#14202b','#6e93a8','#eef4f2','#0a1118'],['#5c1010','#ee5a2a','#ffe3a8','#2c0606'],['#143b1e','#8fbf4a','#fbf3b8','#0a2110'],['#0f3f73','#4fb3e8','#fff6cf','#07223f'],['#40204a','#ef8fa8','#fff0d8','#220f29']];
const LAND={h:'M0 210l18-20 10 14 24-34 14 22 26-14 20 24 22-30 26 26v102H0z',a:'M0 214c30-34 54-30 80-8 26-34 54-26 80-2v96H0z',k:'M0 200l34-10 10 16 40-22 26 20 50-18v114H0z',s:'M0 206h16v-22h20v14h14v-34h18v26h22v-16h20v30h16v-20h20v22h14v94H0z',o:'M0 214l40-58 26 34 30-50 64 78v82H0z',g:'M0 214h14v-26h6v-10l8-14 8 14v10h20v26c30-10 60-8 104-20v106H0z',r:'M0 204h160v96H0z',f:'M0 196c50-16 110-16 160 0v104H0z',i:'M0 210c20-20 40-20 56-4 16-22 44-20 56 2 14-12 32-12 48 0v92H0z'};
const wrap=s=>{const w=s.toUpperCase().replace(/\s*\(.*\)/,'').split(' '),o=[];let l='';for(const x of w){if(l&&(l+' '+x).length>13){o.push(l);l=x}else l=l?l+' '+x:x}o.push(l);return o.slice(0,4)};
const poster=(g,w=112)=>{let h=7;for(const c of g.a+g.y)h=h*31+c.charCodeAt(0)>>>0;const[a,b,c,d]=PAL[h%10],v=h>>4&3,L=wrap(g.a),fs=Math.min(30,...L.map(x=>286/Math.max(6,x.length)*.98)),lh=fs*1.14,id='p'+g.i+'_'+w,cx=[80,58,104,80][v],cy=[92,86,98,80][v],y0=286-(L.length-1)*lh,k=[1.06,1,1,1.16][v],road=g.c[0]==='r'?`<path d="M62 204h36l52 96H10z" fill="${a}"/><path d="M78 210h4l3 20h-10zM74 240h12l3 26H71z" fill="${c}"/>`:'';
return `<svg class="poster" style="width:${w}px" viewBox="0 0 160 300" role="img" aria-label="بوستر ${esc(g.a)}"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".8" stop-color="${b}"/></linearGradient><clipPath id="${id}c"><path d="M50 0h50v100H50z"/></clipPath></defs><path d="M0 0h160v300H0z" fill="url(#${id})"/>${v===3?`<path d="M80 96L-10 20v40zM80 96L10-10h40zM80 96L110-10h40zM80 96l90-76v40zM80 96l-90 20v40zM80 96l90 20v40z" fill="${b}" opacity=".45"/>`:''}<circle cx="${cx}" cy="${cy}" r="${v===1?66:58}" fill="${c}"/><path d="${LAND[g.c[0]]}" transform="translate(0 -22)" fill="${a}" opacity=".55"/><g transform="translate(${80-50*k} ${100-50*k}) scale(${k})"><path fill-rule="evenodd" d="${MO[g.m]}" fill="${d}" transform="translate(3 4)" opacity=".35"/><path fill-rule="evenodd" d="${MO[g.m]}" fill="${d}"/><path fill-rule="evenodd" d="${MO[g.m]}" fill="${b}" opacity=".45" clip-path="url(#${id}c)"/></g><path d="${LAND[g.c[0]]}" fill="${d}"/>${road}<path d="M0 ${y0-lh-6}h160v300H0z" fill="${d}"/><path d="M12 ${y0-lh-6}h136v3H12z" fill="${b}"/>${L.map((x,i)=>`<text x="80" y="${y0+i*lh}" text-anchor="middle" font-size="${fs}" fill="${c}"${x.length*fs*.5>142?' textLength="142" lengthAdjust="spacingAndGlyphs"':''}>${esc(x)}</text>`).join('')}</svg>`};
const plats=g=>`<div class="pf">${[...g.pl].map(k=>`<span style="background:${PL[k][1]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PL[k][2]}"/></svg>${PL[k][0]}</span>`).join('')}</div>`;
const det=(g,link)=>`<details><summary>تفاصيل<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></summary><div class="det"><p>${esc(g.d)}</p>${g.w?`<p class="aw">الجوائز: ${esc(g.w)}</p>`:'<p class="small">ما عندنا لها جائزة كبيرة مسجلة.</p>'}${link?`<a href="https://www.youtube.com/results?search_query=${encodeURIComponent(g.a.replace(/\(.*\)/,'remake')+' official trailer')}" target="_blank" rel="noopener">شوف الإعلان الرسمي في يوتيوب</a>`:''}</div></details>`;
const COL=['#ff7a5c','#38c2b4','#7e9bff','#ff97c9','#9bd644','#ffa73a','#bf95f7','#5fcbf7','#e6c194','#c9d2da'];
const MAX=10,KEY='taqyeemz-1',app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=c=>`<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="${CATS[c][1]}"/></svg>`;
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pickT=(a,k)=>a[k%a.length];
const TT={a:['الزعيم','ناقد ميتاكريتك','بروفيشنال','عين الصقر','خبير الألعاب','الأسطورة','أبو التقييمات','ملك التقييمات','العقل المدبّر'],
b:['الوحش','على بُعد نقطة','المنافس الشرس','وصيف المجد','ظل الزعيم','نائب الناقد','خطير وساكت','يتنفس على رقبة الأول','قريب من العرش'],
c:['المقاتل','برونزي بس فخم','الحصان الأسود','يعرف ويستحي','صاحب المفاجآت','ماسك المنصة بأطراف أصابعه','لا تستهينون فيه'],
m:['والله باقي صامل','موهبة صاعدة','ماشي حاله','المكافح','يخمّن بالبركة','راجع بقوة','ناقد متدرب','يسخّن للجولة الجاية','لا فوق ولا تحت','الهادي قبل العاصفة'],
z:['حبيبي على شغلك','يارب إنك مو المطور','عدو النقاد','شكله يقيّم لعبة ثانية','يقيّم وهو مغمّض','أرقامه من رقم جواله','يحتاج تحديث عاجل','جاي عشان القهوة'],
f:['وين رايح؟','ضيّع الخريطة','GPS خربان','بينه وبين التقييم سفر']};
const title=(p,n,r)=>n>1&&p===n-1?pickT(TT.z,r):p===0?pickT(TT.a,r):p===1?pickT(TT.b,r):p===2?pickT(TT.c,r):pickT(TT.m,p+r);
// ---------- mods ----------
const MODS={
dbl:{n:'الدبل',t:'game',d:'تختار لعبة وحدة واثق منها، ونقاطها تنضرب في 2.',i:'M5 22L13 8M5 8l8 14M18 12c0-6 9-6 9 0 0 4-9 6-9 10h10'},
spy:{n:'التجسس',t:'played',multi:1,d:'تشوف أرقام لاعب خلّص قبلك، وتقرر تصدقه أو لا.',i:'M3 16c6-10 20-10 26 0-6 10-20 10-26 0zM16 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'},
sab:{n:'التخريب',t:'other',multi:1,d:'تختار ضحية. كل لعبة يبعد فيها أكثر من 10 يخسر عليها نقطة. محد يدري إلا وقت النتايج.',i:'M13 13a8 8 0 1 0 6 6M19 13l4-4M23 9c2-3 4-1 5-4M10 20h.1'},
hilo:{n:'أعلى أو أقل',t:'game',d:'تختار لعبة، ونقول لك تقييمها 80 وفوق أو أقل. بالمقابل نقاط هذي اللعبة تصير النص.',i:'M10 26V7M4 13l6-6 6 6M22 6v19M16 19l6 6 6-6'},
bet:{n:'الرهان',multi:1,d:'تراهن إنك الأقرب في الجولة. إذا صدقت تتضاعف نقاط جولتك (وأقل ربح نقطتين)، وإذا لا تروح كلها.',i:'M5 5h22v22H5zM11 11h.1M21 11h.1M16 16h.1M11 21h.1M21 21h.1'},
shield:{n:'الدرع',multi:1,d:'يحميك من أي تخريب في هذي الجولة.',i:'M16 3l11 4v9c0 7-6 11-11 13C11 27 5 23 5 16V7zM11 16l4 4 7-8'}};
const MK=Object.keys(MODS),mic=k=>`<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="${MODS[k].i}"/></svg>`;
const LIM=[[0,'مطفي'],[1,'مرة'],[3,'3 مرات'],[99,'لا نهائي']];
// ---------- styles: original scenes, each inspired by a genre ----------
const palm=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-3 0C-2-30 2-50 10-70l5 2C8-48 5-28 5 0z"/><path d="M12-70c-14-16-32-14-42 0 14-6 26-6 42 4zM12-70c-4-20-20-28-34-24 14 4 24 12 30 26zM12-70c6-20 24-26 36-18-14 2-24 8-32 20zM12-70c16-12 34-6 40 10-12-8-24-8-40-4zM12-70c10 4 18 16 16 30-4-12-10-20-18-26zM12-70c-12 4-20 16-18 30 4-12 12-20 20-26z"/></g>`;
const cactus=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M-5 0v-22h-9c-5 0-7-3-7-7v-14h7v13h9v-24c0-8 12-8 12 0v32h8v-14h7v16c0 4-2 7-7 7H7V0z"/>`;
const bare=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none" d="M0 0c2-24-2-40 0-60M0-30l-18-20M-10-40l-2-14M0-42l18-18M10-52l12 2M0-58l-8-16M0-58l8-18"/>`;
const sky=(id,...c)=>`<defs><linearGradient id="${id}" x2="0" y2="1">${c.map((x,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${x}"/>`).join('')}</linearGradient></defs><path d="M0 0h320v196H0z" fill="url(#${id})"/>`;
const ST={
classic:{n:'كلاسيك',wave:'triangle',sc:[0,4,7,12,16],root:392,art:()=>`<path d="M0 0h320v196H0z" fill="#ffcb2e"/><path d="M24 176a136 136 0 0 1 272 0z" fill="#1c1426"/><g fill="none" stroke-width="30"><path d="M55 160a105 105 0 0 1 52-91" stroke="#e6372a"/><path d="M107 69a105 105 0 0 1 106 0" stroke="#ff9d1e"/><path d="M213 69a105 105 0 0 1 52 91" stroke="#2fb562"/></g><circle cx="122" cy="122" r="17" fill="#fffaf0"/><circle cx="198" cy="122" r="17" fill="#fffaf0"/><circle cx="126" cy="126" r="7" fill="#1c1426"/><circle cx="202" cy="126" r="7" fill="#1c1426"/><g class="needle"><path d="M153 160L160 48l7 112z" fill="#fffaf0" stroke="#1c1426" stroke-width="3"/></g><circle cx="160" cy="160" r="13" fill="#e6372a" stroke="#1c1426" stroke-width="3"/><path d="M10 176h300v14H10z" fill="#e6372a" stroke="#1c1426" stroke-width="3"/>`,deco:()=>''},
island:{n:'جزيرة الجنون',wave:'triangle',sc:[0,3,5,7,10],root:330,art:u=>sky('i'+u,'#3a1266','#e8327c','#ff8a3a','#ffd166')+`<circle cx="176" cy="112" r="44" fill="#fff0b0"/><path d="M0 128h320v68H0z" fill="#0e8d92"/><path d="M132 134h88v4h-88zM144 145h64v3h-64zM154 155h44v3h-44z" fill="#ffe08a"/><path d="M196 128c18-18 34-30 50-24 20-22 44-14 74 4v20z" fill="#5b1a63"/><path d="M0 168c40-14 84-14 128 2 40 10 120 12 192-6v32H0z" fill="#0b2f3a"/><path d="M212 158h54l-9 13h-38zM236 122h3v36h-3zM240 124l18 28h-18z" fill="#0b2f3a"/>${palm(48,176,1.75,'#0b2f3a')}${palm(104,178,1.15,'#123f49')}${palm(292,182,1.35,'#0b2f3a')}<path d="M112 44c5-6 9-5 12 0 3-5 7-6 12 0M140 62c4-5 7-4 9 0 2-4 5-5 9 0" stroke="#3a1266" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M160 182c-8-8-2-14 1-22 7 7 11 14 4 22z" fill="#ffb02e"/><path d="M150 184h26v4h-26z" fill="#e8327c"/>`,deco:()=>`<path d="M0 150c60-22 120-20 180-4 50 12 100 6 140-8v58H0z" fill="#063a42"/>${palm(34,176,1.5,'#063a42')}${palm(284,172,1.7,'#063a42')}${palm(246,182,1,'#063a42')}`},
west:{n:'الغرب المتوحش',wave:'sine',sc:[0,5,7,12,17],root:440,art:u=>sky('w'+u,'#4a0d10','#c33a1e','#ffb04f')+`<circle cx="214" cy="92" r="52" fill="#ffe2a0"/><path d="M0 146l18-46h52l8 22h26l14 30zM238 148l12-34h16V84h38l6 22h10v44z" fill="#8a2416"/><path d="M0 146c90-12 220-10 320 2v48H0z" fill="#5a1410"/><path d="M0 170c110-16 210-8 320 0v26H0z" fill="#200706"/>${cactus(54,176,1.25,'#200706')}${cactus(294,176,.9,'#200706')}<path d="M196 176l4-44-10 22-6-3 12-32c3-5 8-7 14-7h8c6 0 11 2 14 7l12 32-6 3-10-22 4 44h-10l-5-28-5 28z" fill="#200706"/><circle cx="214" cy="103" r="9" fill="#200706"/><path d="M192 98c6 3 9 2 11-1l3-11c2-3 14-3 16 0l3 11c2 3 5 4 11 1-3 7-12 9-22 9s-19-2-22-9z" fill="#200706"/><path d="M100 40c6-7 11-5 14 0 3-5 8-7 14 0M60 58c5-5 8-4 10 0 2-4 5-5 10 0" stroke="#200706" stroke-width="3" fill="none" stroke-linecap="round"/>`,deco:()=>`<path d="M0 150l24-54h60l10 30h34l16 26 60 2 14-40h18V84h44l8 30h32v82H0z" fill="#54100d"/>${cactus(150,190,1.4,'#54100d')}`},
neon:{n:'مدينة النيون',wave:'square',sc:[0,3,7,10,14],root:294,art:u=>sky('n'+u,'#10062a','#3a0f6b','#ff2f92')+`<circle cx="96" cy="84" r="38" fill="#ff5fae"/><path d="M0 150V80h30V52h34v98h14V94h30v56h20V30h12V14h6v16h22v120h16V66h36v84h14V98h26V60h30v90z" fill="#170a38"/><path d="M36 60h22v5H36zM36 72h22v5H36zM36 84h22v5H36zM134 40h8v96h-8zM206 76h20v5h-20zM206 90h20v5h-20zM206 104h20v5h-20zM296 70h16v5h-16zM296 84h16v5h-16z" fill="#29e3f2"/><path d="M84 104h18v5H84zM84 118h18v5H84zM150 48h10v5h-10zM150 62h10v5h-10zM150 76h10v5h-10zM6 92h16v5H6zM6 106h16v5H6zM256 108h16v5h-16z" fill="#f8f03a"/><path d="M0 148h320v48H0z" fill="#0c0520"/><path d="M160 148L20 196M160 148l-60 48M160 148v48M160 148l60 48M160 148l140 48M0 158h320M0 172h320" stroke="#ff2f92" stroke-width="2"/><path d="M222 132l14-14h32l16 14 12 4v10h-84v-10z" fill="#f8f03a"/><path d="M238 122h12v10h-18zM254 122h12l10 10h-22z" fill="#10062a"/><path d="M220 149h70v4h-70z" fill="#29e3f2"/>`,deco:()=>`<path d="M0 196V110h30V70h34v70h20V90h30v50h20V50h34v100h18V84h36v60h18V100h26V66h54v130z" fill="#1e0d47"/><path d="M36 82h22v4H36zM36 96h22v4H36zM140 62h22v4h-22zM140 76h22v4h-22zM276 80h30v4h-30zM276 94h30v4h-30z" fill="#ff2f92"/>`},
horror:{n:'بيت الرعب',wave:'sine',sc:[0,1,6,7,13],root:220,art:u=>sky('h'+u,'#0b1113','#1f3a39','#6f8f78')+`<circle cx="232" cy="58" r="34" fill="#eef0cf"/><path d="M0 164c60-18 100-26 160-26s110 12 160 24v34H0z" fill="#0a1112"/><path d="M112 146V92l-8 2 34-40 10 12V44h10v32l18 18h-6v52zM166 146v-40l22-22 26 24h-6v38z" fill="#0a1112"/><path d="M128 84h12v16h-12zM150 84h10v16h-10zM180 112h12v14h-12z" fill="#ffb23a"/><path d="M134 146v-24h14v24z" fill="#c4161c"/>${bare(48,168,1.45,'#0a1112')}${bare(272,170,1.2,'#0a1112')}<path d="M70 176v-16c0-8 14-8 14 0v16zM236 178v-14c0-8 14-8 14 0v14z" fill="#33504c"/><path d="M0 176c50-10 90 6 150 0s110-8 170 2v18H0z" fill="#8fae98" opacity=".35"/><path d="M196 34c6-7 10-5 12 0 2-5 6-7 12 0-6-1-9 1-12 6-3-5-6-7-12-6z" fill="#0a1112"/>`,deco:()=>`<path d="M0 160c80-20 220-22 320 0v36H0z" fill="#060b0c"/>${bare(40,176,1.7,'#060b0c')}${bare(286,176,1.4,'#060b0c')}<path d="M130 170v-22c0-10 18-10 18 0v22zM180 172v-16c0-8 14-8 14 0v16z" fill="#1d302f"/>`},
samurai:{n:'خريف الساموراي',wave:'triangle',sc:[0,2,7,9,14],root:349,art:u=>sky('s'+u,'#f6d9b0','#fbeedb')+`<circle cx="160" cy="84" r="54" fill="#d0202e"/><path d="M0 150l70-52 34 24 44-40 60 50 34-20 78 40v44H0z" fill="#c9a07a"/><path d="M0 164c80-16 240-16 320 0v32H0z" fill="#241a22"/><path d="M96 74c40 8 88 8 128 0l4 12c-20 4-40 6-52 6h-32c-14 0-32-2-52-6zM108 102h104v9H108zM120 90h11v80h-11zM189 90h11v80h-11z" fill="#241a22"/><path d="M252 166l4-34-12-6 14-16c0-8 14-8 14 0l12 16-10 6 6 34z" fill="#241a22"/><path d="M246 108l18-10 20 10z" fill="#241a22"/><path d="M282 146l32-38 2 2-30 40z" fill="#241a22"/><g fill="#e0701f"><path d="M40 40l5 9 10-1-6 8 6 8-10-1-5 9-5-9-10 1 6-8-6-8 10 1zM78 82l3 6 7-1-4 5 4 5-7-1-3 6-3-6-7 1 4-5-4-5 7 1zM256 34l4 7 8-1-5 6 5 6-8-1-4 7-4-7-8 1 5-6-5-6 8 1zM296 74l3 6 7-1-4 5 4 5-7-1-3 6-3-6-7 1 4-5-4-5 7 1z"/></g>`,deco:()=>`<path d="M0 150l80-46 50 32 60-44 130 60v44H0z" fill="#e9cfae"/><path d="M118 100c28 6 56 6 84 0l3 9c-30 6-60 6-90 0zM132 110h8v76h-8zM180 110h8v76h-8zM126 122h68v6h-68z" fill="#e0b98f"/>`}};
const scene=(k,u)=>`<svg viewBox="0 0 320 196" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ST[k].art(u)}</svg>`;
// ---------- sound, all synthesised ----------
let AC=null;
const ctx=()=>{if(!S.snd)return null;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume();return AC}catch(e){return null}};
const note=(f,at,d,v=.2,type,to)=>{const c=ctx();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+at;o.type=type||ST[S.st].wave;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);const q=o.type==='square'||o.type==='sawtooth'?v*.45:v;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(q,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.03)};
const hiss=(at,d,f,v=.2,to)=>{const c=ctx();if(!c)return;const n=c.sampleRate*d|0,b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;const s=c.createBufferSource(),l=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+at;s.buffer=b;l.type='bandpass';l.frequency.setValueAtTime(f,t);if(to)l.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(l).connect(g).connect(c.destination);s.start(t)};
const deg=(i,o=0)=>{const s=ST[S.st];return s.root*2**((s.sc[i%5]+12*o)/12)};
const FX={
tap(){note(deg(1),0,.07,.12)},
next(){note(deg(0),0,.1,.18);note(deg(2),.07,.16,.18)},
pass(){hiss(0,.32,500,.35,2600);note(deg(3),.2,.2,.14)},
mod(){note(deg(0),0,.1,.2);note(deg(2),.08,.1,.2);note(deg(3),.16,.1,.2);note(deg(4),.24,.3,.2)},
roll(q){note(deg(0)*(1+q*1.2),0,.05,.1)},
hit(){[0,1,2,3,4].forEach((i,k)=>note(deg(i),k*.08,.35,.22));hiss(.36,.5,5200,.12)},
ok(){note(deg(1),0,.15,.2);note(deg(3),.12,.35,.2)},
bad(){[311,294,277,233].forEach((f,i)=>note(f,i*.17,i===3?.6:.16,.2,'sawtooth',i===3?190:0))},
boom(){hiss(0,.55,900,.7,90);note(150,0,.5,.45,'sine',38);[494,415,330].forEach((f,i)=>note(f,.3+i*.12,.14,.16,'sawtooth'))},
block(){note(1240,0,.5,.18,'sine');note(1860,0,.4,.12,'sine');hiss(0,.08,4000,.4);note(deg(3),.2,.3,.18)},
gain(){[1318,1760].forEach((f,i)=>note(f,i*.09,i?.4:.09,.2,'square'))},
lose(){note(392,0,.18,.2,'sawtooth',340);note(294,.18,.45,.2,'sawtooth',150)},
spy(){note(deg(0,-1),0,.12,.2,'sine');note(deg(1,-1),.16,.12,.2,'sine');note(deg(2,-1),.32,.35,.2,'sine')},
fire(){hiss(0,.45,700,.35,3200);[0,1,2,3].forEach(i=>note(deg(i,1),.06*i,.16,.16))},
tick(){note(980,0,.04,.14,'square')},
gold(){for(let i=0;i<8;i++)note(deg(i%5,1+(i>4)),i*.05,.3,.12,'sine')},
win(){[0,2,3,2,3,4].forEach((d,i)=>note(deg(d),[0,.14,.28,.46,.6,.74][i],i===5?.9:.18,.24));hiss(.74,.8,6000,.14);note(deg(0,-1),.74,.9,.25)}};
const sfx=(k,a)=>{try{FX[k]&&FX[k](a)}catch(e){}};

const pts=d=>d===0?3:d===1?2:d<=3?1:0;
const colr=s=>s>=75?'#178a45':s>=50?'#b86a00':'#c9261b';
const diffT=d=>d===0?'صح عليك!':'فارق '+d;
const fresh=()=>({v:5,team:false,streak:true,names:[''],near:true,rounds:5,mods:Object.fromEntries(MK.map(k=>[k,1])),gold:true,flop:true,timer:0,st:'classic',snd:true,used:[],scr:'home',G:null});
let S=fresh(),armed=false,opn={},tm=0,evT=[];
const load=d=>{if(d&&Array.isArray(d.names)&&d.scr){S=Object.assign(fresh(),d);if(!ST[S.st])S.st='classic';S.mods=Object.assign(fresh().mods,d.mods);
  if(d.v!==5||(S.G&&!S.G.turns)){S.v=5;S.G=null;S.scr='home'}}
  if(['guess','mods','modc'].includes(S.scr)){S.scr='pass';S.G.cur=null}
  if(S.scr==='reveal')S.G.anim=false;if(S.scr==='events')S.G.shown=99;if(S.scr==='card'||S.scr==='log')S.scr=S.G?'final':'home';if(/^ax[sl]?$/.test(S.scr)&&!S.X||!V[S.scr]||S.scr==='tg'&&!DATA[S.tg]||!S.G&&['cat','intro','pass','mods','modc','guess','talk','reveal','events','board','final'].includes(S.scr))S.scr='home';draw()};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const show=(scr,keep)=>{S.scr=scr;armed=false;save();draw();if(!keep)scrollTo(0,0)};
const PI=()=>S.G.order[S.G.turn],P=()=>S.G.turns[PI()].u,PN=()=>S.G.turns[PI()].n;
const TN=['الصقور','الذيابة','النمور','العقارب','الأسود'];
const teams=()=>{const a=S.names.map((n,i)=>n.trim()||'لاعب '+(i+1)),o=[];for(let i=0;i<a.length;i+=2)o.push(a.slice(i,i+2));if(o.length>1&&o.at(-1).length<2)o.at(-2).push(...o.pop());return o};
const teamOn=()=>S.team&&S.names.length>3;
const uv=(u,k)=>{const g=S.G,v=g.turns.map((x,i)=>x.u===u&&g.pans[i]?g.pans[i][k]:null).filter(x=>x!=null);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):null};
const memb=u=>S.G.team?S.G.turns.filter(x=>x.u===u).map(x=>x.n).join(' و '):'';
const games=()=>S.G.games.map(i=>DATA[i]);
const isGold=()=>S.G.gold&&S.G.round===S.G.rounds;
const meta=g=>[g.y,PF[g.p]||g.p].filter(Boolean).join(' · ');
const catN=c=>c==='*'?'منوّع':c==='!'?'فضايح':CATS[c][0];
const snd=()=>`<button class="sq" data-a="snd" aria-pressed="${S.snd}" aria-label="${S.snd?'اكتم الصوت':'شغّل الصوت'}"><svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="M5 12h5l8-7v22l-8-7H5z${S.snd?'M22 11c3 3 3 7 0 10M25 7c6 5 6 13 0 18':'M22 12l7 8M29 12l-7 8'}"/></svg></button>`;
const top_=()=>`<div class="row sp small" style="flex-wrap:nowrap"><b>الجولة ${S.G.round} من ${S.G.rounds}${S.G.cat?' · '+catN(S.G.cat):''}${isGold()?' · ذهبية':''}</b><div class="row" style="flex:none;gap:6px;flex-wrap:nowrap">${snd()}<button class="x2" data-a="quit">${armed?'متأكد؟':'إنهاء'}</button></div></div>`;
const rank=()=>S.G.names.map((n,i)=>({n,i,t:S.G.tot[i],d:S.G.dif[i]})).sort((a,b)=>b.t-a.t||a.d-b.d);
const board=fin=>{const g=S.G,r=rank(),m=Math.max(1,r[0].t);return `<div class="card" style="display:grid;gap:14px">${r.map((x,p)=>{const l=g.last&&g.last[x.i];return `<div class="bar"><div class="row sp"><b>${esc(x.n)}${badge(x.n)}${g.team?`<span class="small"> (${esc(memb(x.i))})</span>`:''}</b><span><b>${x.t}</b> نقطة <span class="small">(مجموع الفوارق ${x.d})</span></span></div><div class="row sp" style="gap:4px 10px"><span class="ttl">${title(p,r.length,g.round+g.seed)}</span>${!fin&&l?`<span class="small">هالجولة <b class="ltr">${l.p>=0?'+':'−'}${Math.abs(l.p)}</b></span>`:''}</div>${!fin&&l&&l.d>=45&&p>0?`<div class="far">${pickT(TT.f,g.round+g.seed+x.i)}</div>`:''}<i style="width:${x.t/m*100}%;background:${COL[x.i]}"></i></div>`}).join('')}</div>`};
const seg=(a,v,opts,lbl)=>`<div class="seg" role="group" aria-label="${lbl}">${opts.map(([k,n])=>`<button data-a="${a}" data-v="${k}" aria-pressed="${String(v)===String(k).split(',').pop()}" class="${String(v)===String(k).split(',').pop()?'on':''}">${n}</button>`).join('')}</div>`;
const fact=(p,k,a)=>{const g=S.G,m=a.m;let x=p;if(m&&m.k==='hilo'&&m.g===k)x=Math.ceil(x/2);if(m&&m.k==='dbl'&&m.g===k)x*=2;return isGold()?x*2:x};
const np=(d,k)=>pts(d)||(S.G.near&&S.G.mn&&S.G.mn[k]>3&&S.G.mn[k]===d?1:0);
const spyT=()=>RM.on()?RM.spyT():S.G.names.map((_,u)=>u).filter(u=>u!==P()&&uv(u,0)!=null);
const usable=k=>{const g=S.G,n=g.names.length,left=g.left[P()][k];return left>0&&(!MODS[k].multi||n>1)&&(k!=='spy'||spyT().length>0)};

function resolve(){
  const g=S.G,gs=games(),n=g.names.length,ev=[];
  const R=g.ans.map((a,i)=>{const ds=gs.map((x,k)=>Math.abs(a.v[k]-x.s)),ps=ds.map((d,k)=>fact(np(d,k),k,a));return{ds,d:ds.reduce((x,y)=>x+y,0),p:ps.reduce((x,y)=>x+y,0)+g.sb[i].reduce((x,y)=>x+y,0),ps}});
  const best=Math.min(...R.map(r=>r.d)),N=i=>`<b>${esc(g.names[i])}</b>`,G=k=>`<span class="ltr">${esc(gs[k].a)}</span>`;
  if(isGold())ev.push({f:'gold',k:'gold',h:'الجولة الذهبية: نقاط الكل انضربت في 2.'});
  g.sb.forEach((b,i)=>{const w=b[0]+b[1]+b[2];if(w)ev.push({f:'fire',k:'up',h:`${N(i)} مولّع! سلسلة تخمينات قريبة، +${w}`})});
  g.ans.forEach((a,i)=>{const m=a.m;if(!m)return;const r=R[i];
    if(m.k==='dbl'){const w=r.ps[m.g]/2;ev.push(w?{f:'gain',k:'up',h:`${N(i)} استخدم الدبل على ${G(m.g)} وزادت نقاطه +${w}`}:{f:'lose',k:'dn',h:`${N(i)} حط الدبل على ${G(m.g)} وطلع بصفر. راحت عليه!`})}
    if(m.k==='hilo')ev.push({f:'spy',k:'',h:`${N(i)} طلب تلميح أعلى أو أقل في ${G(m.g)}${r.ps[m.g]?' واستفاد منه':' وما نفعه'}.`});
    if(m.k==='spy')ev.push({f:'spy',k:'',h:`${N(i)} تجسس على أرقام ${N(m.p)}${r.d<R[m.p].d?' وطلع أقرب منه!':' وما استفاد شي.'}`})});
  g.ans.forEach((a,i)=>{if(a.m&&a.m.k==='bet'){const r=R[i];if(r.d===best){const w=Math.max(2,r.p);r.p+=w;ev.push({f:'gain',k:'up',h:`${N(i)} راهن إنه الأقرب وصدق! +${w}`})}else{const l=r.p;r.p=0;ev.push({f:'lose',k:'dn',h:`${N(i)} خسر الرهان${l?` وراحت عليه ${l} من نقاط الجولة`:'، والحمد لله ما كان عنده نقاط يخسرها'}.`})}}});
  g.ans.forEach((a,i)=>{if(a.m&&a.m.k==='sab'){const t=a.m.p,r=R[t],c=r.ds.filter(d=>d>10).length;
    if(g.ans[t].m&&g.ans[t].m.k==='shield')ev.push({f:'block',k:'up',h:`${N(i)} حاول يخرّب على ${N(t)}، بس الدرع صده!`});
    else if(c){const cut=Math.min(c,Math.max(0,g.tot[t]+r.p));r.p-=cut;ev.push({f:'boom',k:'dn',h:cut?`${N(i)} خرّب على ${N(t)} وخسّره ${cut===1?'نقطة':cut===2?'نقطتين':cut+' نقاط'}!`:`${N(i)} خرّب على ${N(t)}، بس ما عنده نقاط تنخصم أصلاً.`})}
    else ev.push({f:'block',k:'',h:`${N(i)} حاول يخرّب على ${N(t)}، بس تخميناته كانت قريبة وما تأثر.`})}});
  g.ans.forEach((a,i)=>{if(a.m&&a.m.k==='shield'&&!g.ans.some(b=>b.m&&b.m.k==='sab'&&b.m.p===i))ev.push({f:'block',k:'',h:`${N(i)} لبس الدرع ومحد قرّب منه.`})});
  R.forEach((r,i)=>{g.tot[i]+=r.p;g.dif[i]+=r.d});g.last=R.map(r=>({p:r.p,d:r.d}));g.ev=ev;
  g.pans.forEach((v,i)=>gs.forEach((x,k)=>g.hist.push({n:g.turns[i].n,a:x.a,s:x.s,v:v[k],d:Math.abs(v[k]-x.s)})));
  g.ans.forEach(a=>{if(a.m&&a.m.k==='sab')g.sabs[a.m.by]=(g.sabs[a.m.by]||0)+1});
}

const V={
cat(){const w=S.G.turns[ord()[0]].n;const lf=c=>{const n=poolOf(c).filter(g=>!S.used.includes(g.i)).length;return `<small>${n>2?'باقي '+n+' جديدة':'خلصت الجديدة'}</small>`};return top_()+(isGold()?'<div class="goldb">الجولة الذهبية: كل النقاط مضاعفة!</div>':'')+`<h2>${S.G.turns.length>1?esc(w)+'، اختر التصنيف':'اختر التصنيف'}</h2><div class="cats">${Object.keys(CATS).map(c=>`<button data-a="cat" data-v="${c}">${ic(c)}<span>${CATS[c][0]}${lf(c)}</span></button>`).join('')}${S.G.flop?'<button data-a="cat" data-v="!"><svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 7l9 9 5-5 10 12M28 15v8h-8"/></svg><span>فضايح'+lf('!')+'</span></button>':''}<button data-a="cat" data-v="*" class="on"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 5h22v22H5zM11 11v.1M21 11v.1M16 16v.1M11 21v.1M21 21v.1"/></svg><span>منوّع${lf('*')}</span></button></div>`},
intro(){return top_()+`<h2>ألعاب الجولة</h2>${games().map(g=>`<div class="card"><div class="gc">${poster(g)}<div class="in"><div class="gname">${esc(g.a)}</div><div class="small">${esc(meta(g))}</div>${plats(g)}</div></div>${det(g,1)}</div>`).join('')}<div class="end"><p style="text-align:center">شوفوها مع بعض، وبعدها كل واحد يحط أرقامه لحاله.</p><button class="go" data-a="pass">نبدأ التخمين</button><button data-a="swap">غيّر الألعاب</button></div>`},
pass(){const n=PN();return top_()+`<div class="mid"><svg width="150" height="170" viewBox="0 0 150 170" aria-hidden="true"><rect x="42" y="8" width="70" height="124" rx="13" fill="#1c1426"/><rect x="49" y="20" width="56" height="98" rx="4" fill="#fffaf0"/><text x="77" y="86" text-anchor="middle" font-family="Lalezar" font-size="50" fill="#1c1426">؟</text><path d="M24 118c4 40 74 52 102 22M130 158l-2-22-22 4" fill="none" stroke="#1c1426" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg><p style="font-size:22px;font-weight:700">سلّم الجوال إلى</p><div class="big" style="font-size:clamp(48px,16vw,80px);overflow-wrap:anywhere">${esc(n)}</div>${S.G.team?`<p style="font-size:19px;font-weight:700">فريق ${esc(S.G.names[P()])}</p>`:''}<p>والباقين لا يطالعون الشاشة.</p></div><div class="end"><button class="go" data-a="open">أنا ${esc(n)}، جاهز</button></div>`},
mods(){const g=S.G,i=P();return top_()+`<h2>${esc(PN())}، تبي تستخدم مود؟</h2><p>مود واحد بس ${g.team?'لفريقك ':''}في الجولة، واللي ما تستخدمه يبقى لك.</p><div class="mods">${MK.filter(k=>g.lim[k]&&(!MODS[k].multi||g.names.length>1)).map(k=>{const l=g.left[i][k];return `<button data-a="mod" data-v="${k}" ${usable(k)?'':'disabled'}>${mic(k)}<span><b>${MODS[k].n}</b><small>${l>50?'لا نهائي':l<1?'خلص رصيدك':k==='spy'&&!spyT().length?'ما فيه أحد حط أرقامه قبلك':'باقي لك '+l}</small></span></button>`}).join('')}</div><div class="end"><button class="go" data-a="nomod">كمّل بدون مود</button></div>`},
modc(){const g=S.G,i=P(),k=g.pick.k,m=MODS[k];const opts=m.t==='game'?games().map((x,j)=>[j,x.a]):m.t==='played'?spyT().map(p=>[p,g.names[p]]):m.t==='other'?g.names.map((n,p)=>[p,n]).filter(([p])=>p!==i):null;
return top_()+`<div class="mid" style="flex:none;padding-top:10px"><div class="mbig">${mic(k)}</div><p style="font-size:19px;font-weight:700">أنت تستخدم المود</p><div class="big" style="font-size:52px">${m.n}</div><p style="font-size:18px;max-width:30em">${m.d}</p></div>${opts?`<div class="card"><h3>${m.t==='game'?'على أي لعبة؟':k==='spy'?'تتجسس على مين؟':'مين الضحية؟'}</h3><div class="opts">${opts.map(([v,n])=>`<button data-a="tgt" data-v="${v}" class="${g.pick.x===v?'on':''}" aria-pressed="${g.pick.x===v}" dir="auto">${esc(n)}</button>`).join('')}</div></div>`:''}<div class="end"><button class="go" data-a="use" ${opts&&g.pick.x==null?'disabled':''}>استخدمه الحين</button><button data-a="back">رجوع</button></div>`},
guess(){const g=S.G,c=g.cur,pi=P(),m=c.m;let note_='';
if(m){const a={dbl:()=>'النقاط مضاعفة على اللعبة اللي اخترتها.',spy:()=>`أرقام ${esc(g.names[m.p])} مكتوبة تحت كل لعبة.`,sab:()=>`الضحية: ${esc(g.names[m.p])}. لا تضحك وتفضح نفسك.`,hilo:()=>'التلميح مكتوب تحت اللعبة.',bet:()=>'لازم تكون الأقرب في الجولة.',shield:()=>'محد يقدر يخرّب عليك.'}[m.k]();note_=`<div class="act">${mic(m.k)}<div><b>${MODS[m.k].n} شغال</b><div class="small">${a}</div></div></div>`}
const tag=k=>!m?'':m.k==='dbl'&&m.g===k?'<span class="hint">دبل ×2</span>':m.k==='hilo'&&m.g===k?`<span class="hint">${games()[k].s>=80?'80 وفوق':'أقل من 80'}</span>`:m.k==='spy'?`<span class="hint">${esc(g.names[m.p])} ${g.team?'متوسطهم':'حط'} ${uv(m.p,k)}</span>`:'';
return top_()+`<div class="row sp" style="flex-wrap:nowrap"><h2>تخمينات ${esc(PN())}</h2>${g.timer?`<div class="clock" id="clk" role="timer">${g.timer}</div>`:''}</div>${note_}${games().map((x,k)=>`<div class="card guess"><div class="row" style="flex-wrap:nowrap">${poster(x,52)}<div><div class="gname">${esc(x.a)}</div><div class="small">${esc(meta(x))}</div>${tag(k)}</div></div><div class="row" style="justify-content:center;gap:16px;direction:ltr"><button class="pm" data-a="step" data-v="${k},-1" aria-label="أنقص 1">−</button><input class="num" id="g${k}" data-g="${k}" inputmode="numeric" maxlength="3" placeholder="؟" value="${c.v[k]??''}" aria-label="تقييمك للعبة ${esc(x.a)}" autocomplete="off"><button class="pm" data-a="step" data-v="${k},1" aria-label="زد 1">+</button></div><input type="range" id="r${k}" data-r="${k}" min="0" max="100" value="${c.v[k]??70}" aria-label="حرّك لتحديد تقييم ${esc(x.a)}">${det(x)}</div>`).join('')}<div class="end"><button class="go" id="next" data-a="next" ${c.v.every(v=>v!=null)?'':'disabled'}>${g.turn<g.turns.length-1?'التالي':'خلصنا'}</button></div>`},
talk(){return top_()+`<div class="mid"><h2 style="font-size:50px">الكل حط أرقامه</h2><p style="font-size:19px">خذوا راحتكم بالنقاش والطقطقة، وإذا خلصتم نكشف النتايج لعبة لعبة.</p></div><div class="end"><button class="go" data-a="reveal">اكشف النتايج</button></div>`},
reveal(){const g=S.G,x=games()[g.k];const r=g.names.map((n,i)=>{const a=g.ans[i],v=a.v[g.k],d=Math.abs(v-x.s),b=a.m&&a.m.g===g.k&&(a.m.k==='dbl'?'دبل':a.m.k==='hilo'?'تلميح':'');return{n,i,v,d,b,z:g.sb[i][g.k],c:g.sn[i][g.k],y:!pts(d)&&np(d,g.k),p:fact(np(d,g.k),g.k,a)+g.sb[i][g.k]}}).sort((a,b)=>a.d-b.d);const far=r.at(-1);
return top_()+`<div class="mid" style="flex:none;padding-top:4px"><p>اللعبة ${g.k+1} من 3</p><div class="big ltr" style="font-size:30px">${esc(x.a)}</div><p class="small">${esc(meta(x))}</p><div class="row" style="justify-content:center;flex-wrap:nowrap;gap:16px">${poster(x,100)}<div class="score" id="sc" style="background:${g.anim?'#1c1426':colr(x.s)}">${g.anim?0:x.s}</div></div></div><div class="card ${g.anim?'hid':''}" id="res">${r.map(o=>`<div class="line"><span class="dot" style="background:${COL[o.i]}"></span><b>${esc(o.n)}${o.b?` (${o.b})`:''}${o.y?'<small class="nr">الأقرب</small>':''}${o.z?`<small class="fire">سلسلة ${o.c}</small>`:''}${g.team?`<small>${g.turns.map((x,j)=>x.u===o.i?esc(x.n)+' '+g.pans[j][g.k]:'').filter(Boolean).join(' · ')}</small>`:''}</b><span class="n">${o.v}</span><span class="small">${diffT(o.d)}</span><span class="pt ${o.p?'':'z'}">+${o.p}</span></div>`).join('')}</div>${r.length>1&&far.d>=10?`<p id="far" class="${g.anim?'hid':''}" style="text-align:center;font-weight:700">أبعد تخمين: ${esc(far.n)}، فارق ${far.d} نقطة!</p>`:''}<div class="end"><button class="go" id="nk" data-a="nextk" ${g.anim?'disabled':''}>${g.k<2?'اللعبة اللي بعدها':g.ans.some(a=>a.m)||isGold()||g.sb.flat().some(Boolean)?'وش سوت المودات؟':'لوحة النتايج'}</button></div>`},
events(){const g=S.G;return top_()+`<h2>أحداث المودات</h2><div class="evs">${g.ev.map((e,i)=>`<div class="card ev ${e.k} ${i<g.shown?'':'hid'}">${e.h}</div>`).join('')}</div><div class="end"><button class="go" id="evn" data-a="toboard" ${g.shown<g.ev.length?'disabled':''}>لوحة النتايج</button></div>`},
board(){return top_()+`<h2>لوحة النتايج</h2>${board()}<div class="end"><button class="go" data-a="round">${S.G.round<S.G.rounds?(S.G.gold&&S.G.round===S.G.rounds-1?'الجولة الذهبية!':'الجولة التالية'):'مين الفايز؟'}</button></div>`},
final(){const r=rank(),w=r.filter(x=>x.t===r[0].t&&x.d===r[0].d);return `<div class="mid" style="flex:none;padding-top:20px"><svg width="150" height="140" viewBox="0 0 150 140" aria-hidden="true"><g stroke="#1c1426" stroke-width="4" stroke-linejoin="round"><path d="M38 24H12c0 30 12 42 34 44M112 24h26c0 30-12 42-34 44" fill="none" stroke-width="9"/><path d="M36 10h78v34c0 30-16 46-39 46S36 74 36 44z" fill="#fffaf0"/><path d="M92 10h22v34c0 28-14 44-33 46 10-12 13-40 11-80z" fill="#ff9d1e"/><path d="M67 90h16v20H67z" fill="#ff9d1e"/><path d="M42 110h66v20H42z" fill="#e6372a"/></g></svg><p style="font-size:20px;font-weight:700">${r.length<2?'نتيجتك':w.length>1?'تعادل بين':'الفايز'}</p><div class="big" style="font-size:clamp(46px,15vw,76px);overflow-wrap:anywhere">${w.map(x=>esc(x.n)).join(' و ')}</div>${r.length>1?`<p style="font-size:21px;font-weight:800">"${title(0,r.length,S.G.round+S.G.seed)}"</p>`:''}${r.length>1&&w.length===1&&r[1].t===r[0].t?'<p>تعادلوا بالنقاط، وفاز لأن مجموع فوارقه أقل.</p>':''}</div>${board(1)}<div class="end"><button class="go" data-a="start">نلعب مرة ثانية</button><button data-a="card">بطاقة اللعبة، أرسلها للقروب</button>${r.length>1?'<button data-a="log">سجل الشلة</button>':''}<button data-a="again">غيّر اللاعبين والإعدادات</button><button data-a="home">القائمة الرئيسية</button></div>`},
card(){return `<div class="row sp"><h2>بطاقة اللعبة</h2></div><div id="cardbox" class="cardbox"><p style="text-align:center">نجهز البطاقة…</p></div><div class="end"><button class="go" id="sv" data-a="savecard" hidden>احفظ الصورة</button><p class="small" id="svn" style="text-align:center">صوّر الشاشة وأرسلها للقروب.</p><button data-a="backfin">رجوع</button></div>`},
};
// ---------- league and seen games: kept in the page database, with a local copy ----------
const LG=new Map();let ut=0;
const LK=KEY+'-log';try{(JSON.parse(localStorage.getItem(LK))||[]).forEach(x=>x&&x.id&&Array.isArray(x.p)&&LG.set(x.id,x))}catch(e){}
const lsave=()=>{try{localStorage.setItem(LK,JSON.stringify([...LG.values()].slice(-300)))}catch(e){}};
const LGs=()=>RM.on()?RM.logs():LG;
const stand=()=>{const m=new Map();[...LGs().values()].sort((a,b)=>a.at-b.at).forEach(x=>x.p.forEach(p=>{const o=m.get(p.n)||{n:p.n,w:0,g:0,x:0,s:0};o.g++;o.x+=+p.x||0;if(p.w){o.w++;o.s++}else o.s=0;m.set(p.n,o)}));return[...m.values()].sort((a,b)=>b.w-a.w||b.x-a.x||a.g-b.g)};
const lead=()=>{const L=stand();return L.length&&L[0].w?{n:L.filter(x=>x.w===L[0].w).map(x=>x.n).join(' و '),c:L[0].w}:null};
const winT=c=>c===1?'فوز واحد':c===2?'فوزين':c+(c<11?' مرات فوز':' مرة فوز');
const usave=()=>{save();if(N.state!=='ok')return;clearTimeout(ut);ut=setTimeout(()=>N.quiet('set','me/'+N.uid+'/seen',JSON.stringify(S.used)),400)};
function record(){
  const g=S.G,rk=rank();if(g.names.length<2||g.saved)return;g.saved=true;
  const win=new Set(rk.filter(x=>x.t===rk[0].t&&x.d===rk[0].d).map(x=>x.i)),id='g'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const x={id,at:Date.now(),r:g.rounds,tm:!!g.team,p:g.turns.map(p=>({n:p.n,t:g.tot[p.u],w:win.has(p.u),x:g.hist.filter(h=>h.n===p.n&&h.d===0).length}))};
  if(RM.on())return RM.log(x);LG.set(id,x);lsave();N.quiet('set','me/'+N.uid+'/log/'+id,JSON.stringify(x));
}
// ---------- end card, drawn on a canvas ----------
let CB=null;
async function makeCard(){
  const g=S.G,rk=rank(),cs=getComputedStyle(document.documentElement),v=k=>cs.getPropertyValue(k).trim();document.body.className='';
  const bg=S.st==='classic'?'#ffcb2e':v('--bg'),on=S.st==='classic'?'#1c1426':v('--on'),ink=v('--ink'),pap=v('--paper'),hf=v('--hf')+', Lalezar, Tajawal, Tahoma, sans-serif';
  try{await Promise.race([Promise.all(['90px '+hf,'700 40px Tajawal','800 40px Tajawal','90px Lalezar'].map(f=>document.fonts.load(f,'كم التقييم'))),new Promise(r=>setTimeout(r,2500))])}catch(e){}
  const wn=rk.filter(x=>x.t===rk[0].t&&x.d===rk[0].d),rows=rk.slice(0,10),h=[...g.hist].sort((a,b)=>a.d-b.d),be=h[0],wo=h.at(-1),sb=Object.entries(g.sabs).sort((a,b)=>b[1]-a[1])[0];
  const facts=[['أفضل تخمين',be&&be.n,be&&`حط ${be.v}`,be&&be.a,be&&(be.d?`والصحيح ${be.s}`:'وجابها بالضبط!')],['أبعد تخمين',wo&&wo.n,wo&&`حط ${wo.v}`,wo&&wo.a,wo&&`والصحيح ${wo.s}`]];if(!g.solo&&sb)facts.push(['ملك التخريب',sb[0],`خرّب ${sb[1]===1?'مرة':sb[1]===2?'مرتين':sb[1]+' مرات'}`,'','']);
  const RH=rk.length>6?66:82,H=600+90+rows.length*RH+40+facts.length*150+110,c=document.createElement('canvas');c.width=1080;c.height=H;const x=c.getContext('2d');
  x.fillStyle=bg;x.fillRect(0,0,1080,H);
  try{const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="662" viewBox="0 0 320 196">${ST[S.st].art('c')}</svg>`);await im.decode();x.save();x.beginPath();x.rect(0,0,1080,400);x.clip();x.drawImage(im,0,-150,1080,662);x.restore()}catch(e){}
  x.fillStyle=ink;x.fillRect(0,400,1080,8);x.direction='rtl';x.textBaseline='middle';
  const T=(s,X,Y,f,col,al='right',mw=1000)=>{x.font=f;x.fillStyle=col;x.textAlign=al;let z=+f.match(/(\d+)px/)[1];while(x.measureText(s).width>mw&&z>18){z-=2;x.font=f.replace(/\d+px/,z+'px')}x.fillText(s,X,Y)};
  const B=(X,Y,w,hh,rr,col)=>{x.beginPath();x.roundRect(X,Y,w,hh,rr);x.fillStyle=col;x.fill();x.lineWidth=5;x.strokeStyle=ink;x.stroke()};
  T(rk.length<2?'نتيجتي في تقييمز':wn.length>1?'تعادل في تقييمز':'الفايز في تقييمز',540,452,'700 38px Tajawal, Tahoma, sans-serif',on,'center');
  T(wn.map(w=>w.n).join(' و '),540,540,'104px '+hf,on,'center');
  T(rk.length>1?title(0,rk.length,g.round+g.seed):rk[0].t+' نقطة',540,632,'800 42px Tajawal, Tahoma, sans-serif',on,'center');
  let y=690;const bh=rows.length*RH+24;B(40,y,1000,bh,34,pap);y+=12;const mx=Math.max(1,rk[0].t);
  rows.forEach((o,i)=>{const cy=y+RH/2;x.fillStyle=COL[o.i];x.globalAlpha=.55;x.beginPath();x.roundRect(1016-Math.max(20,o.t/mx*952),y+5,Math.max(20,o.t/mx*952),RH-10,16);x.fill();x.globalAlpha=1;T((i+1)+'. '+o.n,996,cy+2,'800 36px Tajawal, Tahoma, sans-serif',ink,'right',430);T(rk.length>1?title(i,rk.length,g.round+g.seed):'',540,cy+2,'500 28px Tajawal, Tahoma, sans-serif',ink,'right',290);T(o.t+' نقطة',84,cy+2,'800 34px Tajawal, Tahoma, sans-serif',ink,'left',180);y+=RH});
  y+=12+28;facts.forEach(([a,n,p1,gm,p2],i)=>{B(40,y,1000,130,30,['#d6f5cf','#ffd3c8','#ffe08a'][i]);T(a,1010,y+42,'700 30px Tajawal, Tahoma, sans-serif','#1c1426','right',420);T(n,1010,y+90,'800 42px Tajawal, Tahoma, sans-serif','#1c1426','right',420);T(p1+(p2?'، '+p2:''),70,y+(gm?42:66),'700 32px Tajawal, Tahoma, sans-serif','#1c1426','left',500);if(gm){x.direction='ltr';T(gm.replace(' (الريميك)',' Remake'),70,y+90,'800 34px Tajawal, Arial, sans-serif','#1c1426','left',500);x.direction='rtl'}y+=150});
  T(`${g.rounds} جولات · ${new Date().toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',{day:'numeric',month:'long',year:'numeric'})}`,540,H-54,'700 30px Tajawal, Tahoma, sans-serif',on,'center');
  return c;
}
async function runCard(){
  try{const c=await makeCard(),box=document.getElementById('cardbox');if(!box)return;const im=new Image();im.alt='بطاقة نتيجة اللعبة';im.src=c.toDataURL('image/png');box.replaceChildren(im);
    CB=await new Promise(r=>c.toBlob(r,'image/png'));const b=document.getElementById('sv');if(b){b.hidden=false;const f=new File([CB],'taqyeemz.png',{type:'image/png'});b._s=navigator.canShare&&navigator.canShare({files:[f]})&&/Mobi|Android|iPhone/.test(navigator.userAgent)?f:null;b.textContent=b._s?'أرسلها للقروب':'احفظ الصورة'}}
  catch(e){const box=document.getElementById('cardbox');if(box)box.textContent='ما قدرنا نرسم البطاقة. صوّر شاشة النتايج بدالها.'}
}
let raf=0;const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function draw(){
  app.dataset.scr=S.scr;
  cancelAnimationFrame(raf);clearInterval(tm);evT.forEach(clearTimeout);evT=[];
  const ax=/^(ax|prof)/.test(S.scr),pl=['pass','mods','modc','guess'].includes(S.scr),fin=S.scr==='final',de=document.documentElement,pan=document.querySelector('.styles')?.scrollLeft;
  de.dataset.st=S.st;document.body.className=ax?'ax':pl||fin?'pl':'';document.body.style.background=ax?(S.scr==='ax'?zone(S.X.step).bg:'#1f0a11'):pl?COL[P()]:fin?COL[rank()[0].i]:'';
  document.getElementById('deco').innerHTML=S.scr==='ax'&&S.X.step>9?dread(S.X.step):S.scr==='home'||S.scr==='card'||ax?'':`<svg viewBox="0 0 320 196" preserveAspectRatio="xMidYMax slice">${ST[S.st].deco()}</svg>`;
  app.innerHTML=V[S.scr]();
  if(pan!=null&&document.querySelector('.styles'))document.querySelector('.styles').scrollLeft=pan;
  if(S.scr==='reveal'&&S.G.anim)count();if(S.scr==='card')runCard();if(ax)axDraw();
  if(S.scr==='events'&&S.G.shown<S.G.ev.length)runEv();
  if(S.scr==='guess'&&S.G.timer)clock();
  chrome();
}
function clock(){
  const g=S.G;g.cur.end=g.cur.end||Date.now()+g.timer*1000;let last=-1;
  tm=setInterval(()=>{const l=Math.max(0,Math.ceil((g.cur.end-Date.now())/1000)),e=document.getElementById('clk');if(!e)return clearInterval(tm);
    if(l!==last){last=l;e.textContent=l;e.classList.toggle('hot',l<=5);if(l<=5&&l)sfx('tick')}
    if(!l){clearInterval(tm);g.cur.v=g.cur.v.map(v=>v??50);sfx('lose');A.next()}},150);
}
function runEv(){const g=S.G,cs=app.querySelectorAll('.ev'),gap=still()?0:1500;
  for(let i=g.shown;i<g.ev.length;i++)evT.push(setTimeout(()=>{cs[i].classList.remove('hid');cs[i].classList.add('pop');sfx(g.ev[i].f);g.shown=i+1;cs[i].scrollIntoView({block:'nearest'});if(i===g.ev.length-1){const e=document.getElementById('evn');if(e)e.disabled=false;save()}},300+(i-g.shown)*gap))}
function count(){
  const g=S.G,s=games()[g.k].s,el=document.getElementById('sc'),t0=performance.now(),D=still()?0:1700;let lt=0;
  const f=t=>{const q=D?Math.min(1,(t-t0)/D):1;el.textContent=Math.max(0,Math.round(s*(1-(1-q)**3)));
    if(q<1){if(t-lt>70+q*130){lt=t;sfx('roll',q)}return raf=requestAnimationFrame(f)}
    g.anim=false;save();draw();const m=Math.min(...g.ans.map(a=>Math.abs(a.v[g.k]-s)));sfx(m===0?'hit':m<=3?'ok':'bad');if(g.sb.some(b=>b[g.k]))setTimeout(()=>sfx('fire'),650)};
  raf=requestAnimationFrame(f);
}
const poolOf=c=>DATA.filter(g=>c==='*'||(c==='!'?g.s<=65:g.c.includes(c)));
const ord=()=>{const g=S.G,n=g.turns.length,o=(g.round-1)%n;return g.turns.map((_,i)=>(i+o)%n)};
const three=a=>{const o=[],k=g=>g.a.toLowerCase().replace(/^the /,'').slice(0,6);for(const g of a)if(o.length<3&&!o.some(x=>k(x)===k(g)))o.push(g);for(const g of a)if(o.length<3&&!o.includes(g))o.push(g);return o};
function deal(){
  const pool=poolOf(S.G.cat),at=new Map(S.used.map((i,k)=>[i,k])),nw=shuf(pool.filter(g=>!at.has(g.i)));
  // a game comes back only when its category has no unseen ones left, and then the longest unseen first
  const old=pool.filter(g=>at.has(g.i)).sort((a,b)=>at.get(a.i)-at.get(b.i));
  const pick=nw.length>=3?three(nw):[...nw,...shuf(old.slice(0,Math.max(6,old.length>>1))).slice(0,3-nw.length)];
  S.G.games=pick.map(g=>g.i);S.used=S.used.filter(i=>!S.G.games.includes(i)).concat(S.G.games);usave();
}
function setV(k,v,from){
  const c=S.G.cur;c.v[k]=v==null?null:Math.max(0,Math.min(100,v));
  const n=document.getElementById('g'+k),r=document.getElementById('r'+k);
  if(from!==n||(v!=null&&v>100))n.value=c.v[k]??'';if(from!==r&&c.v[k]!=null)r.value=c.v[k];
  document.getElementById('next').disabled=!c.v.every(x=>x!=null);
}
const OWN={mode:'next',tkopen:'next',tkrand:'next',tknext:'next',axp:'',axcont:'',axloot:'',axdemo:'',axgo:'next',log:'next',card:'gain',next:'next',open:'next',pass:'pass',start:'gain',round:'next',use:'mod',reveal:'',nextk:'',toboard:'next',cat:'next',snd:''};
const A={
add(){if(S.names.length<MAX){S.names.push('');show(S.scr,1);document.getElementById('n'+(S.names.length-1)).focus()}},
del(v){S.names.splice(+v,1);show(S.scr,1)},
rounds(v){S.rounds=+v;show(S.scr,1)},all(v){MK.forEach(k=>S.mods[k]=+v);show(S.scr,1)},
lim(v){const[k,n]=v.split(',');S.mods[k]=+n;show(S.scr,1)},timer(v){S.timer=+v;show(S.scr,1)},
gold(){S.gold=!S.gold;show(S.scr,1)},flop(){S.flop=!S.flop;show(S.scr,1)},near(){S.near=!S.near;show(S.scr,1)},
st(v){S.st=v;show(S.scr,1);sfx('mod')},
snd(v,b){S.snd=!S.snd;save();b.outerHTML=snd();sfx('ok')},
team(){S.team=!teamOn();show(S.scr,1)},streak(){S.streak=!S.streak;show(S.scr,1)},mix(){S.names=shuf(S.names);show(S.scr,1)},
log(){S.ret=S.scr;show('log')},leave(){show(S.ret==='final'&&S.G?'final':RM.on()?'room':'home')},
rm(v,b){if(b.dataset.ok){if(RM.on())return RM.unlog(v);LG.delete(v);lsave();N.quiet('set','me/'+N.uid+'/log/'+v,null);show('log',1)}else{b.dataset.ok=1;b.textContent='احذف؟';b.style.width='auto';b.style.fontSize='15px';b.style.padding='0 10px'}},
card(){show('card')},backfin(){show(S.G?'final':'home')},
async savecard(v,b){if(!CB)return;const n=document.getElementById('svn');try{if(b._s)await navigator.share({files:[b._s]});else{const a=document.createElement('a');a.href=URL.createObjectURL(CB);a.download='taqyeemz.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);n.textContent='انحفظت الصورة.'}}catch(e){if(e.name!=='AbortError')n.textContent='ما ضبطت. صوّر الشاشة بدالها.'}},
start(){const tm=teamOn(),T=tm?teams():null,pl=S.names.map((n,i)=>n.trim()||'لاعب '+(i+1)).map((n,i,a)=>{const k=a.slice(0,i).filter(x=>x===n).length;return k?n+' '+(k+1):n}),turns=[];
  if(tm)for(let s=0;s<3;s++)T.forEach((m,u)=>{if(m[s])turns.push({n:m[s],u})});else pl.forEach((n,u)=>turns.push({n,u}));
  const names=tm?T.map((_,i)=>TN[i]):pl,z=()=>names.map(()=>0),md=tm?Object.fromEntries(MK.map(k=>[k,0])):S.mods;
  S.G={names,turns,team:tm,solo:names.length<2,rounds:S.rounds,lim:{...md},left:names.map(()=>({...md})),gold:!tm&&S.gold,flop:tm||S.flop,streak:!tm&&S.streak,near:S.near,mn:null,timer:tm?0:S.timer,seed:Math.random()*90|0,round:1,cat:'',games:[],tot:z(),dif:z(),st:z(),sb:names.map(()=>[0,0,0]),sn:names.map(()=>[0,0,0]),ans:[],pans:[],um:{},hist:[],sabs:{},turn:0,order:[],cur:null,pick:null,k:0,anim:false,ev:[],shown:0,last:null};show('cat')},
cat(v){S.G.cat=v;deal();show('intro')},
swap(){deal();show('intro')},
pass(){const g=S.G,n=g.turns.length;g.order=ord();g.turn=0;g.ans=[];g.pans=[];g.um={};if(n<2)A.open();else show('pass')},
open(){const g=S.G;if(g.um[P()]||!MK.some(usable))A.nomod();else show('mods')},
mod(v){S.G.pick={k:v,x:null};show('modc')},
tgt(v){S.G.pick.x=+v;show('modc',1)},
back(){S.G.pick=null;show('mods')},
use(){const g=S.G,{k,x}=g.pick,t=MODS[k].t;if(!usable(k)||(t&&x==null))return;g.um[P()]={...(t==='game'?{k,g:x}:t?{k,p:x}:{k}),by:PN()};if(g.left[P()][k]<50)g.left[P()][k]--;g.pick=null;A.nomod()},
nomod(){const g=S.G;g.cur={v:[null,null,null],m:g.um[P()]||null};show('guess')},
step(v){const[k,d]=v.split(',').map(Number),c=S.G.cur.v[k];setV(k,c==null?70:c+d)},
next(){const g=S.G;if(!g.cur.v.every(v=>v!=null))return;g.pans[PI()]=g.cur.v;g.cur=null;if(g.turn<g.turns.length-1){g.turn++;show('pass');setTimeout(()=>sfx('pass'),160)}else show('talk')},
reveal(){const g=S.G,gs=games();g.ans=g.names.map((_,u)=>({v:[0,1,2].map(k=>uv(u,k)),m:g.um[u]||null}));
  g.ans.forEach((a,u)=>{g.sb[u]=[0,0,0];g.sn[u]=[0,0,0];gs.forEach((x,k)=>{g.st[u]=Math.abs(a.v[k]-x.s)<=3?g.st[u]+1:0;g.sn[u][k]=g.st[u];if(g.streak&&g.st[u]>1)g.sb[u][k]=1})});
  g.mn=[0,1,2].map(k=>g.names.length>1?Math.min(...g.ans.map(a=>Math.abs(a.v[k]-gs[k].s))):0);g.k=0;g.anim=true;show('reveal')},
nextk(){const g=S.G;if(g.k<2){g.k++;g.anim=true;return show('reveal')}
  resolve();g.shown=0;if(g.ev.length)show('events');else A.toboard()},
toboard(){show('board')},
round(){const g=S.G;if(g.round<g.rounds){g.round++;g.cat='';show('cat');if(isGold())sfx('gold')}else{record();show('final');sfx('win')}},
home(){S.G=null;S.X=null;show(RM.on()?'room':'home')},again(){const x=S.G&&S.G.team;S.G=null;show(x?'tsetup':'setup')},
quit(e,b){if(armed)return A.home();armed=true;b.textContent='متأكد؟';setTimeout(()=>{armed=false;if(b.isConnected)b.textContent='إنهاء'},3000)}
};
// ================= مواجهة Ashz: climb 30 steps, one mistake ends the run =================
const AX={N:30,zones:[
{to:10,n:'أطراف المملكة',gap:[12,34],bg:'#1b1420',t:['على وين يا بطل؟ الباب مقفل.','الحراس يراهنون إنك ما توصل عشرة.','Ashz ما يدري عنك أصلاً.']},
{to:20,n:'جيش Ashz',gap:[8,12],bg:'#1f0d14',t:['الجيش بدأ يتحرك.','كل درجة وراها ألف جندي.','وصل خبرك لـ Ashz.']},
{to:25,n:'ممر العرش',gap:[6,8],bg:'#22070d',t:['تسمع؟ هذا صوت سيفه.','محد رجع من هذا الممر.','Ashz ينتظرك.']},
{to:30,n:'المواجهة',gap:[4,6],bg:'#2b050b',t:['Ashz قدامك. لا ترمش.','غلطة وحدة وينتهي كل شي.','التاج أقرب من أي وقت.']}]};
const zone=n=>AX.zones[n<10?0:n<20?1:n<25?2:3],zi=n=>n<10?0:n<20?1:n<25?2:3;
const STORY={
s0:{h:'مواجهة Ashz',p:'فوق ذاك الجبل عرش، وعليه خبير ما غلبه أحد. بينك وبينه 30 درجة، وكل درجة لعبتين: اختر الأعلى تقييماً. غلطة وحدة وتطيح من فوق لتحت.',b:'ابدأ الصعود'},
s10:{h:'انفتحت البوابة',p:'عشر درجات بدون ولا غلطة، ونجح هجومك على قلعة Ashz. بس اللي ورا البوابة مو فاضي… اسمع خطوات الجيش.',b:'ادخل القلعة'},
s20:{h:'شقيت صفوف الجيش',p:'ألف درع انكسر وراك، ومن بقي فتح لك الطريق بصمت. في آخر الممر باب أسود، ومن تحته نور أحمر. ما أحد من الجيش يجرؤ يقرب منه.',b:'امش للباب'},
s25:{h:'Ashz قام من عرشه',p:'سنين ما وقف لأحد. اهتزت القاعة، وسُحب السيف، وقال كلمة وحدة: "أخيراً." خمس درجات بينك وبين التاج، وما وراها رجعة.',b:'واجه Ashz'},
s30b:{h:'انحنى Ashz',p:'وصلت القمة، والدرع على ذراعك. ركع Ashz ومد لك سيفه، وما نزل التاج عن راسه. قال: "السيف تستحقه. أما التاج، فلمن يصعد بلا درع."',b:'خذ السيف'},
s30:{h:'سقط Ashz',p:'ثلاثين درجة، ستين لعبة، وولا غلطة. السيف انكسر، والقاعة سكتت، والتاج اختار راس جديد. من اليوم يحكون القصة باسمك.',b:'استلم غنيمتك'},
l0:{h:'ما وصلت حتى البوابة',p:'طحت بأطراف المملكة، والحراس رجعوا يكملون سواليفهم. واحد منهم سأل: "مين كان هذا؟" ومحد عرف يجاوب.'},
l1:{h:'ابتلعك الجيش',p:'دخلت القلعة وحدك، ووقفت بوجه ألف رمح. خطوة وحدة خاطئة، وانغلقت الصفوف. سيفك معلق الآن عند البوابة، مع سيوف من سبقوك.'},
l2:{h:'ضعت في ممر العرش',p:'بينك وبين الباب خطوات. انطفى آخر مشعل، وسكت كل شي، وما بقى في الظلام إلا عينين. اسمك صار على الجدار.'},
l3:{h:'ضربة وحدة من Ashz',p:'وقفت أمامه وجهاً لوجه، وهذا مقام ما يبلغه إلا القليل. ضربة وحدة أنهت كل شي. أغمد سيفه وقال: "كنت قريباً. وهذا أقسى ما في الأمر."'}};
// ---- original characters
const boss=(o={})=>`<path class="cape" d="M-48 0C-62-70-44-142-20-162h40C44-142 62-70 48 0L32-11 16 3 0-8-16 3-32-11z" fill="#6d1019"/><path d="M-26 0l4-72h44l4 72H9L3-50h-6L-9 0z" fill="#12070b"/><path d="M-31-152h62l-9 86h-44z" fill="#241016"/><path d="M0-148l15 27L0-80l-15-41z" fill="#a51623"/><path d="M-24-154c-27-8-37 12-33 35l27-12zM24-154c27-8 37 12 33 35l-27-12z" fill="#34151d"/><path d="M-52-146l-20-24 31 14zM52-146l20-24-31 14z" fill="#a51623"/><path d="M-17-156l-3-30c2-19 38-19 40 0l-3 30L0-145z" fill="#0c0407"/><path d="M-17-188c-18-6-23-24-16-40 4 15 12 23 25 25zM17-188c18-6 23-24 16-40-4 15-12 23-25 25z" fill="#34151d"/><path class="eyes" d="M-14-180l12 7-12 4zM14-180l-12 7 12 4z" fill="#ff3030"/>${o.crown?'':'<path d="M-15-201l-4-21 11 11 8-18 8 18 11-11-4 21z" fill="#ffc83a"/>'}<g class="arm"><path d="M22-146l32 36-9 9-28-28z" fill="#34151d"/><g ${o.ns?'opacity="0"':''} transform="translate(50 -104)"><path d="M-3-16h6V0h-6z" fill="#5a3a20"/><path d="M-15 0h30v6h-30z" fill="#ffc83a"/><path d="M-6 6H6v84L0 106l-6-16z" fill="#d81f2b"/><path d="M0 6h6v84L0 106z" fill="#ff7a6a"/></g></g>`;
const hero_=(c)=>`<path d="M-10 0l3-26H7l3 26H3L1-16h-2L-3 0z" fill="#0f1a2c"/><path d="M-11-50h22l-3 26H-8z" fill="#2b4a78"/><path d="M-8-52C-24-50-30-40-38-42c4 8 14 12 28 2z" fill="#3fc6ff"/><circle cy="-60" r="9.500" fill="#e9d6c0"/><path d="M-10-60c0-14 20-14 20 0l-4-3h-12z" fill="#14233c"/><path d="M8-46l14 8-3 5-13-6z" fill="#2b4a78"/><path d="M20-40l-3-4 26-26 5-2-2 5z" fill="#dff3ff"/>${c||''}`;
const crownP='<path d="M-15 0l-4-21 11 11 8-18 8 18 11-11-4 21z" fill="#ffc83a"/><path d="M-15 0h30v5h-30z" fill="#e0912a"/>';
const sol='<path d="M-8 0l2-22H6L8 0H3L1-14h-2L-3 0zM-9-42H9L6-20H-6z"/><path d="M-7-44c0-14 14-14 14 0zM12-66h3V0h-3zM13.500-80l5 14h-10z"/>';
const torch=(x,y)=>`<path d="M${x-3} ${y}h6l-1 34h-4z" fill="#4a2a18"/><path class="fl" style="transform-origin:${x}px ${y}px" d="M${x} ${y-28}c10 12 10 20 0 28-10-8-10-16 0-28z" fill="#ff9a2e"/>`;
const G_=(x,y,s,c,h)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="${c}">${h}</g></g>`;
const row=(y,s,n,c,cls,x0,dx)=>`<g class="${cls}" fill="${c}">${Array.from({length:n},(_,i)=>`<g transform="translate(${x0+i*dx} ${y}) scale(${s})">${sol}</g>`).join('')}</g>`;
const bgG=(id,a,b)=>`<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path d="M0 0h360v340H0z" fill="url(#${id})"/>`;
const hall=`<path d="M0 0h42v300H0zM318 0h42v300h-42zM76 0h20v262H76zM264 0h20v262h-20z" fill="#1a0a10"/><path d="M112 262h136l70 78H42z" fill="#7a1420"/><path d="M138 262h84l34 78H104z" fill="#9a1c2a"/>`;
const SC={
s0:()=>bgG('a0','#150b1c','#7c2430')+`<circle cx="180" cy="120" r="62" fill="#e2583c"/><path d="M40 340L150 130l14-6V88l8-14 8 14v14h12V72l8-16 8 16v50l16 10 112 208z" fill="#1a0c14"/><path class="eyes slow" d="M170 150l14 8-14 5zM204 150l-14 8 14 5z" fill="#ff3030"/><path d="M0 300c90-26 240-26 360 0v40H0z" fill="#0c0509"/><path d="M168 340l10-40-16-26 20-28-10-26" stroke="#5a2a2c" stroke-width="5" fill="none"/>${G_(120,318,.8,'',hero_())}`,
s10:()=>bgG('a1','#120a18','#3a1a24')+`<path d="M0 60h40V30h30v30h40V30h30v30h80V30h30v30h40V30h30v30h40v280H0z" fill="#241620"/><path d="M96 300V150a84 84 0 0 1 168 0v150z" fill="#ff8a3a"/><path d="M130 300l50-130 50 130z" fill="#ffd27a"/><g class="dl"><path d="M96 300V150c0-46 36-84 84-84v234z" fill="#3b2430"/><path d="M108 120h60v8h-60zM100 200h68v8h-68zM100 260h68v8h-68z" fill="#120a10"/></g><g class="dr"><path d="M264 300V150c0-46-36-84-84-84v234z" fill="#33202a"/><path d="M192 120h60v8h-60zM192 200h68v8h-68zM192 260h68v8h-68z" fill="#120a10"/></g>${torch(60,150)}${torch(300,150)}<path d="M0 300h360v40H0z" fill="#0c0509"/>${G_(180,322,1,'',hero_())}`,
s20:()=>bgG('a2','#1a0b14','#8a2a26')+`<path d="M130 210V120a50 50 0 0 1 100 0v90z" fill="#0c0509"/><path class="glow" d="M136 190h88v16h-88z" fill="#ff3030"/><path d="M0 206h360v134H0z" fill="#1e0c12"/>${row(226,.62,6,'#4a1a22','al',8,24)}${row(226,.62,6,'#4a1a22','ar',232,24)}${row(262,.86,5,'#2e1018','al a2',6,28)}${row(262,.86,5,'#2e1018','ar a2',240,28)}${row(318,1.2,4,'#0c0509','al a3',4,36)}${row(318,1.2,4,'#0c0509','ar a3',246,36)}<g class="arw" stroke="#ffb27a" stroke-width="3" stroke-linecap="round"><path d="M60 60l-34 14M300 40l-34 14M200 74l-34 14"/></g><g class="march">${G_(180,322,1.15,'',hero_())}</g>`,
s25:()=>bgG('a3','#1c060c','#5c0f18')+hall+`<path d="M136 262V120l-14-34 28 16 30-44 30 44 28-16-14 34v142z" fill="#12060a"/><path d="M150 262V150h60v112z" fill="#3a0c14"/>${torch(56,130)}${torch(304,130)}<g class="rise"><g transform="translate(180 296) scale(1.22)">${boss()}</g></g><g class="spk" fill="#ffb02e"><circle cx="250" cy="292" r="3"/><circle cx="262" cy="280" r="2.500"/><circle cx="270" cy="294" r="2"/><circle cx="244" cy="278" r="2"/></g>${G_(70,334,1,'',hero_())}`,
s30:()=>bgG('a4','#2a0a10','#e0702e')+hall+`<g class="beams" fill="#ffe08a" opacity=".4"><path d="M130 200L70-20h40zM130 200L130-20h44zM130 200L220-20h50zM130 200L-20 40v50zM130 200L360 60v60z"/></g><g transform="translate(246 326)"><g class="fall"><g transform="scale(1.1)">${boss({crown:1})}</g></g></g><g transform="translate(130 326)"><g class="leap">${`<g transform="scale(1.6)">${hero_()}</g>`}</g></g><g transform="translate(130 216)"><g class="cfly"><g transform="scale(1.1)">${crownP}</g></g></g><path class="slash" d="M96 300C170 250 240 170 330 60 270 180 200 262 96 300z" fill="#fff"/><path class="flash" d="M0 0h360v340H0z" fill="#fff" opacity="0"/>`,
s30b:()=>bgG('a5','#1c060c','#7a2418')+hall+`<g transform="translate(236 356)"><g class="bow2"><g transform="scale(1.12)">${boss({ns:1})}</g></g></g><path d="M0 322h360v18H0z" fill="#0c0509"/><g transform="translate(112 326) scale(1.5)">${hero_()}<g class="gift" transform="translate(22 -40) rotate(-142)"><path d="M-8 0H8v3H-8zM-2-9h4v9h-4z" fill="#ffc83a"/><path d="M-3.500 3h7v52L0 64l-3.500-9z" fill="#ff3a45"/></g></g>`,
l0:()=>bgG('b0','#120a18','#3a1a24')+`<path d="M60 340V40h240v300z" fill="#241620"/><path d="M106 300V150a74 74 0 0 1 148 0v150z" fill="#33202a"/><path d="M176 78h8v222h-8zM112 180h136v9H112zM112 240h136v9H112z" fill="#120a10"/>${torch(80,150)}${torch(280,150)}<path d="M0 300h360v40H0z" fill="#0c0509"/><g transform="translate(180 312)"><g class="trip">${`<g transform="rotate(-84) scale(1.2)">${hero_()}</g>`}</g></g>`,
l1:()=>bgG('b1','#1a0b14','#6a2020')+`<path d="M0 230h360v110H0z" fill="#1e0c12"/>${row(236,.8,13,'#4a1a22','',6,29)}<g transform="translate(180 312)">${`<g class="kneel"><g transform="scale(1.1)">${hero_()}</g></g>`}</g>${row(330,1.5,4,'#0c0509','cl',-6,38)}${row(330,1.5,4,'#0c0509','cr',250,38)}`,
l2:()=>bgG('b2','#050204','#1c060c')+`<path d="M110 340L150 90h60l40 250z" fill="#2a0a12"/><path class="eyes big" d="M120 130l52 26-52 16zM240 130l-52 26 52 16z" fill="#ff2a2a"/><g transform="translate(180 330)"><g class="kneel">${hero_()}</g></g><path class="dark" d="M0 0h360v340H0z" fill="#050204" opacity=".25"/>`,
l3:()=>bgG('b3','#2a060c','#8a1420')+hall+`<g transform="translate(216 318) scale(1.35)" class="strike">${boss()}</g><g transform="translate(104 316)"><g class="kneel"><g transform="rotate(-70) scale(1.25)">${hero_()}</g></g></g><path class="slash red" d="M20 60C110 130 200 220 344 316 190 262 90 180 20 60z" fill="#ff3030"/><path class="flash" d="M0 0h360v340H0z" fill="#ff3030" opacity="0"/>`};
// ---- trophies
const cup=(a,b,c,in_)=>`<svg viewBox="0 0 200 210" aria-hidden="true"><path d="M58 172h84v14H58zM44 186h112v16H44z" fill="${b}"/><path d="M86 150h28v24H86z" fill="${a}"/><path d="M100 6l78 26v54c0 42-30 62-78 78-48-16-78-36-78-78V32z" fill="${b}"/><path d="M100 18l67 22v46c0 35-25 52-67 66-42-14-67-31-67-66V40z" fill="${a}"/><path d="M100 18v134c-42-14-67-31-67-66V40z" fill="#fff" opacity=".16"/><g transform="translate(100 86)" fill="${c}">${in_}</g></svg>`;
const swordI='<g transform="rotate(38)"><path d="M-7-56L0-68l7 12v78H-7z"/><path d="M-22 22h44v8h-44zM-4 30h8v20h-8zM-7 50H7v8H-7z"/></g>';
const TR=[
{at:10,k:'gate',n:'وسام البوابة',r:'برونزي',a:'#c98652',b:'#7c4a26',c:'#3a1e0c',i:'<path d="M-36 44V-6a36 36 0 0 1 72 0v50H12V2a12 12 0 0 0-24 0v42z"/>'},
{at:20,k:'army',n:'درع كاسر الجيش',r:'فضي',a:'#c8d0da',b:'#707c8c',c:'#28313d',i:'<path d="M0-46l36 14v28c0 26-16 38-36 48-20-10-36-22-36-48v-28zM-4-30v24h-20v10h20v30h8V4h20V-6H4v-24z" fill-rule="evenodd"/>'},
{at:25,k:'eye',n:'نظرة Ashz',r:'ذهبي',a:'#ffcb45',b:'#b27a10',c:'#7a0f18',i:'<path d="M-46-12L-6 6l-40 14zM46-12L6 6l40 14z"/>'},
{at:30,k:'sword',n:'علامة سيف Ashz',r:'أسطوري',w:1,a:'#e8323c',b:'#6d0d16',c:'#fff1d8',i:swordI},
{at:30,k:'banner',n:'بنر Ashz',r:'أسطوري',w:1,a:'#e8323c',b:'#6d0d16',c:'#fff1d8',i:'<path d="M-34-52h68v92L0 20l-34 20z"/><path d="M-22-14l18 9-18 8zM22-14L4-5l18 8z" fill="#c01c2a"/>'},
{at:30,k:'frame',n:'بروفايل خاص لـ Ashz',r:'أسطوري',w:1,a:'#e8323c',b:'#6d0d16',c:'#fff1d8',i:'<path d="M0-50a48 48 0 1 0 0 96 48 48 0 0 0 0-96zm0 12a36 36 0 1 1 0 72 36 36 0 0 1 0-72z" fill-rule="evenodd"/><circle cy="-10" r="12"/><path d="M-22 22c4-22 40-22 44 0z"/>'},
{at:30,k:'crown',n:'تاج Ashz',r:'أسطوري',w:1,a:'#ffcb45',b:'#9a1420',c:'#7a0f18',i:'<path d="M-42 30l-8-58 28 26L0-48 22-2l28-26-8 58zM-42 36h84v10h-84z"/>'}];
const loot_=X=>TR.filter(t=>t.w&&(!X.sc.endsWith('b')||t.k==='sword'));
const trop=x=>cup(x.a,x.b,x.c,x.i);
// ---- profiles, by name
const XP=new Map(),XK=KEY+'-ashz';
const xsave=()=>{try{localStorage.setItem(XK,JSON.stringify([...XP.values()].slice(-60)))}catch(e){}};
const xget=n=>({n,best:0,runs:0,wins:0,sw:0,eq:{sword:true,banner:true,frame:true,crown:true},at:0,...(XP.get(n)||{})});
const xput=x=>{x={...x,at:Date.now()};if(x.wins>0&&!x.first)x.first=Date.now();delete x.uid;XP.set(x.n,x);xsave();if(N.me&&x.n===N.me.n)N.quiet('set','ashz/'+N.uid,x)};
const badge=n=>{const x=XP.get(n);return x&&(x.wins>0||x.sw>0)&&x.eq&&x.eq.sword?'<span class="axb" title="قاهر Ashz"><svg viewBox="-34 -70 68 134" aria-hidden="true"><g fill="currentColor">'+swordI+'</g></svg>Ashz</span>':''};
// ---- the climb
// one big stair at a time: the knight walks, hops, then the camera follows
const SW=46,SH=15,sXY=(n)=>`translate(${n*SW}px,${-n*SH}px)`,cXY=n=>`translate(${118-n*SW}px,${132+n*SH}px)`;
const knight=`<g class="lg l1"><path d="M-8-26h7l1 26h-7z" fill="#0f1a2c"/></g><g class="lg l2"><path d="M1-26h7l1 26H2z" fill="#17263e"/></g>`+hero_().replace(/^<path[^>]*\/>/,'');
const stairs=n=>{let w='';for(let i=Math.max(-4,n-4);i<=Math.min(36,n+8);i++){const j=Math.min(i,30),x=i<=30?i*SW-SW/2:30*SW+SW/2+(i-31)*SW,y=-j*SH;w+=`<path d="M${x} ${y}h${SW+1}v300h-${SW+1}z" fill="${i%2?'#120709':'#170a0d'}"/><path d="M${x} ${y}h${SW}v3h-${SW}z" fill="${i<=n&&i>0?'#ffc83a':'#5a2a30'}"/>${i>0&&i<=30?`<text x="${i*SW}" y="${y+22}" text-anchor="middle" font-size="14" font-family="Lalezar,sans-serif" fill="${i<=n?'#ffc83a':'#8a5a5e'}">${i}</text>`:''}${[10,20,25].includes(i)?`<path d="M${i*SW+14} ${y}v-62" stroke="${i<=n?'#ffc83a':'#7a4a50'}" stroke-width="4"/><path d="M${i*SW+16} ${y-62}l30 10-30 11z" fill="${i<=n?'#ffc83a':'#a01c2a'}"/>`:i%5===2&&i>0?`<g transform="translate(${i*SW+16} ${y-26})">${torch(0,0)}</g>`:''}`}
return `<svg class="stairs" viewBox="0 -14 360 186" role="img" aria-label="أنت في الدرجة ${n} من 30"><g opacity="${.35+n/50}" transform="translate(${286-n*2} 150) scale(${.55+n/45})"><path d="M-70 60L-30-60l10-6v-28l7-12 7 12v14h10v-24l7-14 7 14v52l12 8L70 60z" fill="#0d0507"/><path class="eyes slow" d="M-14-46l13 7-13 5zM18-46L5-39l13 5z" fill="#ff3030"/></g><g id="cam" style="transform:${cXY(n)}">${w}${n>20?`<g transform="translate(${30*SW+26} ${-30*SH}) scale(.44)">${boss()}</g>`:''}<g id="clm" style="transform:${sXY(n)}"><g id="hop">${knight}</g></g></g></svg><div class="axbar" aria-hidden="true">${Array.from({length:30},(_,i)=>`<i class="${i<n?'f':''} ${[9,19,24,29].includes(i)?'k':''}"></i>`).join('')}</div>`};
const climb=(n,ok)=>{const c=document.getElementById('clm'),m=document.getElementById('cam'),h=document.getElementById('hop');if(!c||still()||!c.animate)return;
  if(ok){const T=(x,y)=>`translate(${(n+x)*SW}px,${-(n)*SH-y}px)`;c.classList.add('walk');
    c.animate([{transform:T(0,0)},{transform:T(.42,0),offset:.38},{transform:T(.6,SH+16),offset:.6},{transform:T(.9,SH),offset:.8},{transform:T(1,SH)}],{duration:950,fill:'forwards',easing:'ease-in-out'});
    m.animate([{transform:cXY(n)},{transform:cXY(n+1)}],{duration:650,delay:650,fill:'forwards',easing:'ease-in-out'})}
  else h.animate([{transform:'none'},{transform:'translate(-6px,-10px) rotate(-14deg)',offset:.25},{transform:'translate(-60px,34px) rotate(-150deg)',offset:.7},{transform:'translate(-120px,90px) rotate(-260deg)'}],{duration:1500,delay:250,fill:'forwards',easing:'ease-in'})};
const LINE={10:'خلف هذا الباب، ما عاد فيه مزح.',11:'الجنود ينظرون لك بصمت.',12:'اسمك وصل قبلك.',13:'كل من وقف هنا، ظن إنه مختلف.',14:'الرماح تنخفض صفاً بعد صف.',15:'نص الطريق. ونصفه الأصعب ما بدأ.',16:'الهواء صار أثقل.',17:'قائد الجيش تراجع خطوة.',18:'فيه أحد فوق يعد خطواتك.',19:'خطوة وحدة عن الباب الأسود.',20:'المشاعل انطفت لحالها.',21:'تسمع سيفاً ينسحب من غمده، ببطء.',22:'على الجدران أسماء من سبقوك. كلها مشطوبة.',23:'هو يعرف إنك هنا.',24:'الباب ينفتح بدون ما يلمسه أحد.',25:'Ashz: "سنين وأنا أنتظر أحد يستاهل."',26:'Ashz: "كل خطوة منك، أسمعها."',27:'Ashz: "ترددت. شفتها بعينك."',28:'القاعة كلها تحبس أنفاسها.',29:'Ashz: "وحدة بس. اختر، ولا ترجع."'};
const YES=['صح! اطلع درجة','كفو! كمّل','صح! الحارس طاحت قهوته','ماشي صح، لا تغتر'],YES2=['الدرجة لك.','خطوة ثانية نحو العرش.','ثبتّ.'],YES3=['وقفت بوجهه وما اهتزيت.','ضربتك وصلت.','Ashz تراجع خطوة.'];
function axPair(){
  const X=S.X,[lo,hi]=zone(X.step).gap,bad=new Set([...X.used,...(S.xseen||[])]);
  let pool=shuf(DATA.filter(g=>!bad.has(g.i)));if(pool.length<80){S.xseen=(S.xseen||[]).slice(-150);const b=new Set([...X.used,...S.xseen]);pool=shuf(DATA.filter(g=>!b.has(g.i)))}
  let pr=null;for(const a of pool){const b=pool.find(b=>{const d=Math.abs(a.s-b.s);return b!==a&&d>=lo&&d<=hi});if(b){pr=[a.i,b.i];break}}
  pr=pr||[pool[0].i,pool.find(b=>b.s!==pool[0].s).i];
  X.cur=shuf(pr);X.pick=null;X.used.push(...pr);S.xseen=(S.xseen||[]).concat(pr).slice(-300);
}
const names_=()=>N.me?[N.me.n]:[];
const axScene=(k,btns,sub='')=>`<div class="axs ${k}"><svg viewBox="0 0 360 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SC[k]()}</svg></div><div class="axt ${k}"><h2>${STORY[k].h}</h2><p>${STORY[k].p}</p>${sub}</div><div class="end axe ${k}">${btns}</div>`;
Object.assign(V,{
axin(){const sel=S.xn&&names_().includes(S.xn)?S.xn:names_()[0]||'';const x=xget(sel);
return `<div class="row sp"><button data-a="axhome">رجوع</button>${snd()}</div>`+axScene('s0',`<button class="go" data-a="axgo" ${sel?'':'disabled'}>ابدأ الصعود</button><button data-a="prof">بروفايلي وغنايمي</button><details class="demo"><summary>تجربة: شوف المشاهد بدون لعب<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></summary><div class="opts" style="grid-template-columns:repeat(2,minmax(0,1fr))">${[['s10','الدرجة 10'],['s20','الدرجة 20'],['s25','الدرجة 25'],['s30','الفوز'],['s30b','الفوز بالدرع'],['l0','خسارة تحت 10'],['l1','خسارة تحت 20'],['l2','خسارة تحت 25'],['l3','خسارة المواجهة']].map(([k,n])=>`<button data-a="axdemo" data-v="${k}">${n}</button>`).join('')}</div></details>`,
`<div class="shc" role="group" aria-label="اختر طريقة الصعود"><button data-a="axsh" data-v="" class="${S.xsh?'':'on'}" aria-pressed="${!S.xsh}"><b>بدون درع</b><small>غلطة وحدة وتنتهي. للفايز التاج وكل الغنايم.</small></button><button data-a="axsh" data-v="1" class="${S.xsh?'on':''}" aria-pressed="${!!S.xsh}"><b>بدرع واحد</b><small>يحميك من أول غلطة. للفايز سيف Ashz فقط.</small></button></div><div class="who"><p class="small">${x.wins?'هزمت Ashz '+(x.wins===1?'مرة':x.wins+' مرات')+'. وللحين يتذكرك.':x.runs?`أعلى درجة وصلتها: ${x.best} من 30 · محاولاتك: ${x.runs}`:'أول محاولة لك. حظ موفق، بتحتاجه.'}</p></div>`)},
ax(){const X=S.X,n=X.step,z=zone(n),g=X.cur.map(i=>DATA[i]),done=X.pick!=null,hi=g[0].s>g[1].s?0:1;
return `<div class="row sp" style="flex-wrap:nowrap"><div><b style="font-size:20px">${z.n}</b><div class="small">${esc(X.n)}</div></div><div class="row" style="flex:none;gap:6px;flex-wrap:nowrap">${X.sh?`<span class="shd" title="درعك معك">${mic('shield')}</span>`:''}${snd()}<button class="x2" data-a="axquit">انسحب</button></div></div>
${stairs(n)}<div class="axq"><span class="axn">${n+1}</span><h2>أي وحدة أعلى تقييماً؟</h2></div>
<div class="duo">${g.map((x,i)=>`<button data-a="axp" data-v="${i}" class="${done?(i===hi?'win':'los')+(i===X.pick?' me':''):''}" ${done?'disabled':''}>${poster(x,160)}<span class="gname">${esc(x.a)}</span><span class="small">${esc(meta(x))}</span>${done?`<span class="axsc" style="background:${colr(x.s)}">${x.s}</span>`:''}</button>`).join('')}</div>
<p class="tnt ${n>9?'sr':''}">${done?(X.pick===hi?(n+1===AX.N?'الضربة الأخيرة…':(n<10?YES:n<25?YES2:YES3)[n%3]):X.sh?'انكسر درعك. ما عاد فيه شي يحميك.':n<10?'غلط! يا ساتر…':'غلط…'):n<10?z.t[n%z.t.length]:LINE[n]}</p>`},
axs(){const X=S.X,k=X.sc,d=X.demo,bk='<button data-a="axback">رجوع للبداية</button>';
if(k[0]==='s')return axScene(k,`<button class="go" data-a="axcont">${STORY[k].b}</button>${d?bk:''}`,!k.startsWith('s30')?`<p class="axw">ربحت "${TR.find(t=>'s'+t.at===k).n}"</p>`:'');
const left=AX.N-X.step;return axScene(k,d?bk:`<button class="go" data-a="axgo">حاول مرة ثانية</button><button data-a="prof">بروفايلي وغنايمي</button><button data-a="axhome">الرئيسية</button>`,`<div class="axr"><span class="axn">${X.step}</span><span>${X.step?'آخر درجة وصلتها':'ولا درجة، أول لعبة طيحتك'}<br><b>باقي لك ${left===1?'درجة وحدة!':left===2?'درجتين!':left+' درجة'}</b></span></div>${X.nb&&!d?'<p class="axw">أعلى درجة وصلتها للحين!</p>':''}${X.cur&&!d?`<p class="small">${X.cur.map(i=>DATA[i]).sort((a,b)=>b.s-a.s).map(g=>`<span style="display:block"><bdi>${esc(g.a)}</bdi>: ${g.s}</span>`).join('')}</p>`:''}`)},
axl(){const X=S.X,L=loot_(X),t=L[X.li];return `<div class="mid loot"><p style="font-size:19px">${L.length>1?`غنيمة ${X.li+1} من ${L.length}`:'جائزة من صعد بدرع'}</p><div class="shine"><i></i>${trop(t)}</div><p style="font-size:24px;font-weight:700">لقد ربحت</p><h2 style="font-size:40px">"${t.n}"</h2><p class="axw">${t.r}</p></div><div class="end"><button class="go" data-a="axloot">${X.li<L.length-1?'الغنيمة اللي بعدها':'شوف بروفايلك'}</button></div>`},
});
const axEnd=(won)=>{const X=S.X;if(X.demo||X.rec)return;X.rec=true;const x=xget(X.n);X.nb=X.step>x.best&&x.runs>0;xput({...x,best:Math.max(x.best,X.step),runs:x.runs+1,wins:x.wins+(won&&!X.sh0?1:0),sw:(x.sw||0)+(won&&X.sh0?1:0)})};
function axNext(){
  const X=S.X,g=X.cur.map(i=>DATA[i]),ok=g[X.pick].s>g[1-X.pick].s;
  if(!ok&&X.sh){X.sh=false;axPair();return show('ax',1)}
  if(!ok){X.sc='l'+zi(X.step);axEnd(false);return show('axs')}
  X.step++;if(X.step===AX.N){X.sc=X.sh0?'s30b':'s30';axEnd(true);return show('axs')}
  if([10,20,25].includes(X.step)){X.sc='s'+X.step;const x=xget(X.n);if(X.step>x.best)xput({...x,best:X.step});axPair();return show('axs')}
  axPair();show('ax',1);
}
Object.assign(FX,{
step(n){note(262*2**(n/18),0,.12,.2,'triangle');note(392*2**(n/18),.09,.28,.2,'triangle')},
beat(){note(62,0,.16,.5,'sine',42);note(58,.24,.2,.4,'sine',38)},
gate(){hiss(0,1.6,160,.7,90);note(70,0,1.5,.2,'sawtooth',48);[196,262,330].forEach((f,i)=>note(f,1+i*.13,.7,.16,'triangle'))},
army(){[0,.36,.72,1.08].forEach(t=>note(74,t,.18,.5,'sine',44));note(147,.2,1.5,.2,'sawtooth',156);note(220,.7,1.3,.16,'sawtooth',233);hiss(1.4,.5,3000,.2)},
rise(){note(48,0,2.2,.4,'sawtooth',70);hiss(.2,1.8,240,.5,700);note(1500,1.5,.6,.14,'sine',2300);note(98,1.7,1.3,.3,'sawtooth',92);note(104,1.7,1.3,.22,'sawtooth',98)},
slay(){hiss(1.2,.4,900,.5,4200);[0,.05].forEach(t=>note(1900,2.05+t,.6,.2,'square',900));hiss(2.05,.7,2600,.8,120);note(90,2.6,1.2,.5,'sine',30);[262,330,392,523,659,784].forEach((f,i)=>note(f,3.7+i*.13,i===5?1.6:.3,.24,'triangle'));note(131,4.35,1.7,.3,'triangle')},
dead(){hiss(.2,.6,1400,.7,80);note(220,.25,1.6,.3,'sawtooth',55);note(58,1,.9,.5,'sine',30)},
bow(){hiss(.2,1.4,200,.5,80);note(98,.3,2,.3,'sawtooth',62);[262,311,392,523].forEach((f,i)=>note(f,1.6+i*.22,.9,.2,'triangle'))},
loot(){[523,659,784,1047,1319].forEach((f,i)=>note(f,.25+i*.07,.5,.18,'triangle'));hiss(.25,.6,6000,.12)}});
Object.assign(A,{
axin(){show('axin')},axhome(){S.X=null;show('home')},axsh(v){S.xsh=!!v;show('axin',1)},prof(){if(S.X&&S.X.n)S.xn=S.X.n;S.X=null;show('prof')},
axn(v){S.xn=v;show(S.scr,1)},
axeq(k){const x=xget(S.xn||names_()[0]);xput({...x,eq:{...x.eq,[k]:!x.eq[k]}});show('prof',1)},
axgo(){const n=(S.X&&S.X.n)||(names_().includes(S.xn)?S.xn:names_()[0]);if(!n)return;S.xn=n;S.X={n,step:0,sh:!!S.xsh,sh0:!!S.xsh,cur:null,pick:null,used:[],sc:'',li:0};axPair();show('ax')},
axp(v){const X=S.X;if(X.pick!=null)return;X.pick=+v;save();const g=X.cur.map(i=>DATA[i]),ok=g[X.pick].s>g[1-X.pick].s;show('ax',1);sfx(ok?'step':'lose',X.step);
  climb(X.step,ok||false);if(!ok&&X.sh){const h=document.getElementById('hop');if(h)h.getAnimations().forEach(a=>a.cancel());sfx('block')}},
axcont(){const X=S.X;if(X.sc.startsWith('s30')){X.li=0;show('axl')}else if(X.demo)A.axback();else show('ax')},
axloot(){const X=S.X;if(X.li<loot_(X).length-1){X.li++;show('axl')}else if(X.demo)A.axback();else A.prof()},
axdemo(k){S.X={n:S.xn||'',demo:1,sc:k,step:{s10:10,s20:20,s25:25,s30:30,s30b:30,l0:6,l1:17,l2:23,l3:28}[k],used:[],li:0};show('axs')},
axback(){S.X=null;show('axin')},
axquit(v,b){if(b.dataset.ok){S.X.sc='l'+zi(S.X.step);axEnd(false);return show('axs')}b.dataset.ok=1;b.textContent='تخسر كل شي؟';setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent='انسحب'}},3000)}
});
const dread=n=>`<svg viewBox="0 0 390 800" preserveAspectRatio="xMidYMid slice"><g opacity="${Math.min(.5,(n-8)/44)}" class="stare"><path d="M40 470l130 50-130 34zM350 470l-130 50 130 34z" fill="#ff2020"/></g>${n>19?Array.from({length:n>24?22:12},(_,i)=>`<circle class="emb" cx="${(i*137)%390}" cy="820" r="${1.5+i%3}" fill="#ff8a3a" style="animation-delay:${-(i*.61)%6}s;animation-duration:${5+i%4}s"/>`).join(''):''}</svg>`;
const axDraw=()=>{const X=S.X;
  if(S.scr==='axs')sfx({s10:'gate',s20:'army',s25:'rise',s30:'slay',s30b:'bow'}[X.sc]||'dead');
  if(S.scr==='axl')sfx('loot');
  if(S.scr==='ax'){if(X.pick!=null){const g=X.cur.map(i=>DATA[i]);evT.push(setTimeout(axNext,g[X.pick].s>g[1-X.pick].s?1500:X.sh?1500:2000))}
    if(X.step>=20&&X.pick==null)tm=setInterval(()=>sfx('beat'),X.step>=25?850:1300)}};

// ================= main menu, mode set-ups and the discussion mode =================
let TALK=[];
const MD=[
['setup','كم التقييم؟','خمّنوا تقييم ثلاث ألعاب، والأقرب ياخذ النقاط.','1 إلى 10 لاعبين','#ffcb2e','#1c1426','<g transform="translate(-10 -52) scale(1.06)"><path d="M24 176a136 136 0 0 1 272 0z" fill="#1c1426"/><g fill="none" stroke-width="30"><path d="M55 160a105 105 0 0 1 52-91" stroke="#e6372a"/><path d="M107 69a105 105 0 0 1 106 0" stroke="#ff9d1e"/><path d="M213 69a105 105 0 0 1 52 91" stroke="#2fb562"/></g><circle cx="122" cy="122" r="17" fill="#fffaf0"/><circle cx="198" cy="122" r="17" fill="#fffaf0"/><circle cx="126" cy="126" r="7" fill="#1c1426"/><circle cx="202" cy="126" r="7" fill="#1c1426"/><path d="M153 160L190 56l-23 108z" fill="#fffaf0"/><circle cx="160" cy="160" r="13" fill="#e6372a"/></g>'],
['tsetup','طور الفريق','فريقك رقمه متوسط تخمينات أعضائه. تفاهموا بالعيون!','4 إلى 10 لاعبين','#2456c9','#fff','<g transform="translate(78 158)"><path d="M-60 0c0-50 20-70 60-70s60 20 60 70z" fill="#ff7a5c"/><circle cy="-92" r="30" fill="#ffd9c9"/><path d="M-30-94c0-44 60-44 60 0l-12-10h-36z" fill="#7a1f12"/></g><g transform="translate(206 168)"><path d="M-60 0c0-50 20-70 60-70s60 20 60 70z" fill="#38c2b4"/><circle cy="-92" r="30" fill="#ffe3cf"/><path d="M-32-88c-4-52 68-52 64 0l-14-18-20 6-18-4z" fill="#0b3a37"/></g><path d="M112 70l34-26 34 26-14 0 0 24h-40V70z" fill="#ffcb2e"/>'],
['axin','مواجهة Ashz','30 درجة، وغلطة وحدة تطيحك من القمة.','لاعب واحد','#3d0a12','#fff1d8','<path d="M0 0h170L90 170H0z" fill="#7a1420"/>@BOSS@'],
['disc','طور النقاشات','النقاد ضد اللاعبين. مين معه حق؟ سوالف بدون نقاط.','أي عدد','#0f7f78','#fff','<path d="M18 24h132c10 0 16 6 16 16v44c0 10-6 16-16 16H78l-30 26 4-26H34c-10 0-16-6-16-16z" fill="#ffcb2e"/><text x="92" y="82" text-anchor="middle" font-family="Lalezar" font-size="50" fill="#1c1426">86</text><path d="M136 78h132c10 0 16 6 16 16v40c0 10-6 16-16 16h-18l6 24-30-24h-90c-10 0-16-6-16-16V94c0-10 6-16 16-16z" fill="#ff6a4a"/><text x="202" y="134" text-anchor="middle" font-family="Lalezar" font-size="46" fill="#fff">2.6</text>'],
['','نقاشات الأنمي','','','#5a3d8a','#fff','<circle cx="150" cy="90" r="62" fill="#ff8fb4"/><path d="M96 150c-6-60 10-104 54-104s60 44 54 104l-14-34-10 20-14-30-16 26-16-28-12 30-12-18z" fill="#2a1a4a"/>'],
['','نقاشات الأفلام والمسلسلات','','','#4a4a55','#fff','<path d="M60 62h180v100H60z" fill="#1c1426"/><path d="M60 62l12-34 176 0-8 34z" fill="#fffaf0"/><path d="M92 28l-14 34h28l14-34zM148 28l-14 34h28l14-34zM204 28l-14 34h28l14-34z" fill="#1c1426"/>']];
const modeHead=(k,how,n)=>{const m=MD.find(x=>x[0]===k);return `<div class="row sp"><button data-a="home">رجوع</button>${snd()}</div><div class="mh" style="background:${m[4]};color:${m[5]}"><svg viewBox="0 0 300 170" aria-hidden="true">${m[6]}</svg></div><div><div class="row"><h1 style="font-size:46px">${m[1]}</h1>${n||''}</div><p style="font-size:18px">${how}</p><p style="margin-top:6px"><b>${m[3]}</b></p></div>`};
const namesCard=()=>`<div class="card"><h3>مين المشاركين؟ (${S.names.length} من ${MAX})</h3><div class="names">${S.names.map((n,i)=>`<div><span class="dot" style="background:${COL[i]}"></span><input id="n${i}" data-n="${i}" maxlength="16" value="${esc(n)}" placeholder="اسم اللاعب" aria-label="اسم اللاعب ${i+1}" autocomplete="off"><button data-a="del" data-v="${i}" aria-label="حذف اللاعب ${i+1}" ${S.names.length<2?'disabled':''}>×</button></div>`).join('')}</div><button data-a="add" style="width:100%" ${S.names.length>=MAX?'disabled':''}>+ أضف لاعب</button>${friends()}</div>`;
const tgl=(a,h,p,on)=>`<div class="tg"><div><h3>${h}</h3><p class="small">${p}</p></div><button data-a="${a}" aria-pressed="${!!on}" class="${on?'on':''}">${on?'شغال':'مطفي'}</button></div>`;
const foot='<p class="small" style="text-align:center">صح: 3 نقاط · فارق 1: نقطتين · فارق 2 أو 3: نقطة</p>';
// ---- discussions
const gapOf=i=>TALK[i]&&TALK[i][0]!=null?Math.round(TALK[i][0]*10)-DATA[i].s:null;
const TL=[['fight','أكثر ألعاب عليها خلاف',()=>DATA.filter(g=>gapOf(g.i)!=null).sort((a,b)=>Math.abs(gapOf(b.i))-Math.abs(gapOf(a.i)))],
['crit','النقاد حبوها أكثر',()=>DATA.filter(g=>gapOf(g.i)<=-14&&gapOf(g.i)!=null).sort((a,b)=>gapOf(a.i)-gapOf(b.i))],
['play','اللاعبين حبوها أكثر',()=>DATA.filter(g=>gapOf(g.i)>=5).sort((a,b)=>gapOf(b.i)-gapOf(a.i))],
['same','الكل اتفق عليها',()=>DATA.filter(g=>gapOf(g.i)!=null&&Math.abs(gapOf(g.i))<=2&&g.s>=85).sort((a,b)=>b.s-a.s)],
['done','ألعاب ناقشناها',()=>[...TK.values()].filter(x=>DATA[x.i]).sort((a,b)=>b.at-a.at).map(x=>DATA[x.i])]];
const TK=new Map(),TKK=KEY+'-talk';try{(JSON.parse(localStorage.getItem(TKK))||[]).forEach(x=>x&&Number.isInteger(x.i)&&TK.set(x.i,x))}catch(e){}
let tkT=0;const tkPut=x=>{x.at=Date.now();TK.set(x.i,x);try{localStorage.setItem(TKK,JSON.stringify([...TK.values()]))}catch(e){}clearTimeout(tkT);tkT=setTimeout(()=>N.quiet('set','me/'+N.uid+'/talks/t'+x.i,JSON.stringify(x)),500)};
const tk=i=>TK.get(i)||{i,v:[0,0,0],s:null,n:'',at:0};
const GQ=['لو تعطيها رقم من 100 الحين، كم؟','وش أكثر شي خلّاك تكمل فيها، أو تتركها؟','لو تغير فيها شي واحد، وش يكون؟','تنصح فيها واحد أول مرة يلعب؟','مين من الشلة بيحبها أكثر؟','تستاهل ريميك أو جزء جديد؟','النقاد لعبوها بمزاج، ولا إحنا؟','أفضل ذكرى لك معها؟','القصة ولا اللعب: أيهم شالها؟','لو نزلت اليوم، بتنجح نفس النجاح؟','فيه لعبة تشبهها وأحسن منها؟'];
const sar=n=>Math.round(n*3.75);
const price=g=>{const p=g.c$;if(p==null||p==='x')return'السعر: ما تأكدنا منه';if(p==='0')return'السعر: مجانية';const f=p.endsWith('f'),n=parseInt(p);return `السعر وقت النزول: ${n} دولار تقريباً (${sar(n)} ريال)${f?'، والحين مجانية':''}`};
const priceQ=g=>{const p=g.c$;if(!p||p==='x'||p==='0')return[];const n=parseInt(p);return p.endsWith('f')?[`نزلت بـ ${n} دولار وصارت مجانية. كذا أحسن لها ولا أسوأ؟`]:n<=20?[`نزلت بـ ${n} دولار بس (${sar(n)} ريال). تستاهل أكثر من سعرها؟`]:[`نزلت بـ ${n} دولار تقريباً (${sar(n)} ريال). تستاهل هالسعر كامل، ولا تنتظر التخفيض؟`]};
const OKD=new Set(['Grand Theft Auto VI','Phantom Blade Zero','ARC Raiders','Call of Duty: Black Ops 7','Diablo IV','Monster Hunter Wilds','Hollow Knight: Silksong','Silent Hill f','Ghost of Yōtei','Clair Obscur: Expedition 33','Black Myth: Wukong','Mario Kart World','Stellar Blade',"Marvel's Spider-Man 2",'Tekken 8',"Dragon's Dogma 2",'Hades II']);
const verdict=d=>d==null?'':Math.abs(d)<=3?'متفقين':Math.abs(d)<=9?'فرق بسيط':Math.abs(d)<=19?'فيه خلاف':Math.abs(d)<=34?'خلاف كبير':'حرب مفتوحة';
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\u0621-\u064a]+/g,'');
const AR={'قراند':'grandtheft','جي تي اي':'grandtheft','ريد ديد':'reddead','كود':'callofduty','كول اوف ديوتي':'callofduty','فار كراي':'farcry','ريزدنت':'residentevil','رزدنت':'residentevil','فيفا':'fifa','بيس':'proevolution','زيلدا':'zelda','ماريو':'mario','اساسن':'assassin','أساسن':'assassin','باتمان':'batman','سبايدر':'spider','تيكن':'tekken','مورتل':'mortal','دارك سولز':'darksouls','الدن':'elden','إلدن':'elden','ويتشر':'witcher','فاينل':'finalfantasy','سايلنت':'silenthill','هيلو':'halo','دووم':'doom','بورتال':'portal','هيتمان':'hitman','تومب':'tombraider','سونيك':'sonic','كراش':'crash','ناروتو':'naruto','دراقون بول':'dragonball','فورمولا':'f1','ماس افكت':'masseffect','نيد فور':'needfor','سيكيرو':'sekiro','كاونتر':'counter','ميتل قير':'metalgear','قود اوف وور':'godofwar','لاست اوف':'lastofus','سكايرم':'skyrim','فول اوت':'fallout','سايبربنك':'cyberpunk','مونستر هنتر':'monsterhunter','بيرسونا':'persona'};
const find=q=>{const n=norm(q);if(!n)return[];const k=[n,...Object.keys(AR).filter(a=>norm(a).startsWith(n)&&n.length>2||n.startsWith(norm(a))).map(a=>AR[a])];return DATA.filter(g=>{const t=norm(g.a);return k.some(x=>t.includes(x))}).sort((a,b)=>(norm(b.a).startsWith(n)-norm(a.a).startsWith(n))||b.y-a.y)};
const tRow=g=>{const u=TALK[g.i][0],d=gapOf(g.i);return `<button class="trw" data-a="tkopen" data-v="${g.i}">${poster(g,46)}<span><b><bdi>${esc(g.a)}</bdi></b><small>${g.y}${TK.has(g.i)&&(tk(g.i).v.some(Boolean)||tk(g.i).n||tk(g.i).s!=null)?' · ناقشناها':''}</small></span><span class="trs2"><i style="background:${colr(g.s)}">${g.s}</i><i style="background:${u==null?'#777':colr(u*10)}">${u==null?'؟':u.toFixed(1)}</i></span></button>`};
const tList=()=>{const q=S.tq||'',l=q?find(q):S.tl?(TL.find(x=>x[0]===S.tl)||(CATS[S.tl]&&[0,0,()=>DATA.filter(g=>g.c.includes(S.tl)).sort((a,b)=>Math.abs(gapOf(b.i)||0)-Math.abs(gapOf(a.i)||0))])||TL[0])[2]():[];S.tseq=l.map(g=>g.i);
return !q&&!S.tl?'':`<div class="card tls"><div class="row sp small"><b>${q?'نتايج البحث':CATS[S.tl]?CATS[S.tl][0]:TL.find(x=>x[0]===S.tl)[1]} (${l.length})</b><span>النقاد · اللاعبين</span></div>${l.slice(0,S.tm||20).map(tRow).join('')||`<p style="padding:14px 0">${q?'ما لقيناها عندنا. جرب اسمها بالإنجليزي.':'ما ناقشتوا ولا لعبة للحين.'}</p>`}${l.length>(S.tm||20)?'<button data-a="tkmore">وريني أكثر</button>':''}</div>`};
Object.assign(V,{
setup(){const on=MK.filter(k=>S.mods[k]).length,all=MK.every(k=>S.mods[k]===S.mods[MK[0]])?S.mods[MK[0]]:-1;
return modeHead('setup','كل جولة تطلع لكم ثلاث ألعاب. كل واحد يحط توقعه لتقييم النقاد بالسر، يسلّم الجوال للي بعده، وبعدها تنكشف الأرقام لعبة لعبة.')+namesCard()+`<div class="card"><h3>عدد الجولات</h3>${seg('rounds',S.rounds,[3,5,8,10].map(n=>[n,n]),'عدد الجولات')}</div>
<div class="card" style="display:grid;gap:14px"><div><h3>المودات</h3><p class="small">كم مرة يستخدم اللاعب كل مود؟</p>${seg('all',all,LIM,'عدد استخدام كل المودات')}</div>
<details data-o="m" ${opn.m?'open':''} style="margin:0"><summary>خصص كل مود لحاله (${on} شغالة)<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></summary><div class="det">${MK.map(k=>`<div><div class="row" style="flex-wrap:nowrap">${mic(k)}<div><b>${MODS[k].n}</b><p class="small">${MODS[k].d}</p></div></div>${seg('lim',S.mods[k],LIM.map(([v,n])=>[k+','+v,n]),MODS[k].n)}</div>`).join('')}</div></details>
${tgl('gold','الجولة الذهبية','آخر جولة نقاطها مضاعفة للكل.',S.gold)}${tgl('streak','سلسلة الحماس','من ثاني تخمين قريب ورا بعض (فارق 3 أو أقل)، كل واحد يزيدك نقطة.',S.streak)}${tgl('near','نقطة الأقرب','إذا محد قرب (فارق 3 أو أقل)، الأقرب ياخذ نقطة.',S.near)}${tgl('flop','تصنيف الفضايح','ألعاب تقييمها 65 وأقل، تختارونه مثل أي تصنيف.',S.flop)}
<div><h3>مؤقت التخمين</h3><p class="small">إذا خلص الوقت، اللي ما حطيته ينحسب 50.</p>${seg('timer',S.timer,[[0,'مطفي'],[20,'20 ثانية'],[40,'40 ثانية']],'مؤقت التخمين')}</div></div><div class="end"><button class="go" data-a="start">يلا نبدأ</button>${foot}</div>`},
tsetup(){const ok=S.names.length>3;return modeHead('tsetup','نفس فكرة كم التقييم، بس فريق ضد فريق. كل عضو يحط رقمه لحاله، ومتوسطهم هو رقم الفريق. الطور تجريبي وبدون مودات.','<span class="tagx">تجريبي</span>')+namesCard()+`<div class="card"><h3>الفرق</h3>${ok?`<div class="tms">${teams().map((m,i)=>`<div><span class="dot" style="background:${COL[i]}"></span><b>${TN[i]}</b><span>${m.map(esc).join(' و ')}</span></div>`).join('')}<button data-a="mix">اخلط الفرق</button></div>`:`<p>باقي ${4-S.names.length===1?'لاعب واحد':(4-S.names.length)===2?'لاعبين':(4-S.names.length)+' لاعبين'} عشان تصيرون فريقين.</p>`}</div>
<div class="card"><h3>عدد الجولات</h3>${seg('rounds',S.rounds,[3,5,8,10].map(n=>[n,n]),'عدد الجولات')}</div><div class="end"><button class="go" data-a="start" ${ok?'':'disabled'}>يلا نبدأ</button>${foot}</div>`},
disc(){return modeHead('disc','اختاروا لعبة، وشوفوا وش قال النقاد ووش قال اللاعبين، وبعدها تكلموا: مين معه حق؟')+`<div class="card"><h3>ابحث عن لعبة</h3><input class="srch" id="tq" value="${esc(S.tq||'')}" placeholder="مثال: GTA أو فار كراي" autocomplete="off" aria-label="ابحث عن لعبة"><button class="go" data-a="tkrand" style="margin-top:12px">لعبة عشوائية</button></div>
<div class="card"><h3>قوائم للسوالف</h3><div class="chips" style="justify-content:flex-start;margin-top:10px">${TL.map(([k,n])=>`<button data-a="tkl" data-v="${k}" class="${!S.tq&&S.tl===k?'on':''}">${n}</button>`).join('')}</div><h3 style="margin-top:16px">التصنيفات</h3><div class="chips" style="justify-content:flex-start;margin-top:10px">${Object.keys(CATS).map(k=>`<button data-a="tkl" data-v="${k}" class="${!S.tq&&S.tl===k?'on':''}">${CATS[k][0]}</button>`).join('')}</div></div><div id="tls">${tList()}</div>`},
tg(){const g=DATA[S.tg],[u,up,c,p,q]=TALK[g.i],d=gapOf(g.i),x=RM.on()?RM.tk(g.i):tk(g.i),Q=[...(q?[q]:[]),...priceQ(g),...GQ],n=(RM.on()?RM.qi():S.tqi||0)%Q.length,w=x.v.reduce((a,b)=>a+b,0);
const nm=d==null?'ما عندنا تقييم اللاعبين لهاللعبة للحين. وش تتوقعونه؟':Math.abs(d)<=3?'النقاد واللاعبين متفقين تقريباً.':d<0?'النقاد حبوها أكثر من اللاعبين.':'اللاعبين حبوها أكثر من النقاد.';
return `<div class="row sp" style="flex-wrap:nowrap"><button data-a="tkback">القائمة</button><div class="row" style="flex-wrap:nowrap;gap:6px">${snd()}<button data-a="tkrand">عشوائية</button></div></div>
<div class="gc">${poster(g)}<div class="in"><h2 class="ltr" style="font-size:30px;text-align:right"><bdi>${esc(g.a)}</bdi></h2><div class="small">${g.y}</div>${plats(g)}<div class="prc">${price(g)}</div></div></div><p>${esc(g.d)}</p>
<div class="vs"><div style="background:${colr(g.s)}"><span>النقاد</span><b>${g.s}</b><small>من 100${PF[g.p]||g.p?' · '+(PF[g.p]||g.p):''}</small></div><div style="background:${u==null?'#666':colr(u*10)}"><span>اللاعبين</span><b>${u==null?'؟':u.toFixed(1)}</b><small>من 10${up?' · '+(PF[up]||esc(up)):''}</small></div></div>
<div class="vd">${d==null?'':`<b>${verdict(d)}</b> `}${nm}${d!=null&&Math.abs(d)>3?` الفرق ${Math.abs(d)} نقطة.`:''}</div>
${c?`<div class="card op"><h3>وش قال النقاد؟</h3><p>${esc(c)}</p></div><div class="card op pl2"><h3>وش قال اللاعبين؟</h3><p>${esc(p)}</p></div><p class="small src">${OKD.has(g.a)?'راجعنا هالملخص مع صفحة اللعبة في ميتاكريتك، ديسمبر 2026.':'ملخص مختصر للرأي المشهور عنها، والأرقام من ميتاكريتك.'}</p>`:'<div class="card"><p>ما كتبنا ملخص الآراء لهاللعبة للحين، بس الأرقام فوق تكفي تبدأ النقاش.</p></div>'}
<div class="card qz"><h3>سؤال للنقاش</h3><p class="big" style="font-size:27px">${esc(Q[n])}</p><button data-a="tkq">سؤال ثاني</button></div>
<div class="card" style="display:grid;gap:12px"><h3>الشلة مع مين؟</h3><p class="small">${RM.on()?'كل واحد يصوّت من جواله، وتقدر تغيّر رأيك.':'كل واحد يضغط مرة، بدون أسماء.'}</p><div class="vt">${['مع النقاد','مع اللاعبين','ولا واحد'].map((t,i)=>`<button data-a="tkv" data-v="${i}">${t}<b>${x.v[i]}</b></button>`).join('')}</div>${w?`<div class="vb" aria-hidden="true">${x.v.map((v,i)=>v?`<i style="flex:${v};background:${['#7e9bff','#ff7a5c','#c9d2da'][i]}"></i>`:'').join('')}</div>${RM.on()?'':'<button data-a="tkclr" class="x2" style="justify-self:start">صفّر الأصوات</button>'}`:''}
<div><div class="row sp"><h3>تقييم الشلة</h3><span class="tsn" id="tsn">${x.s==null?'؟':x.s}</span></div><input type="range" id="tsr" min="0" max="100" value="${x.s??70}" aria-label="تقييم الشلة للعبة"></div>
<div ${RM.on()?'hidden':''}><h3>خلاصة رأيكم</h3><textarea id="tnt" maxlength="240" rows="2" placeholder="اكتبوا الجملة اللي اتفقتوا عليها">${esc(x.n)}</textarea></div></div>
${g.w?`<p class="aw" style="background:#ffe9a6;color:#1c1426;border-radius:14px;padding:10px 14px;font-weight:700">الجوائز: ${esc(g.w)}</p>`:''}<div class="end">${(S.tseq||[]).length>1?'<button class="go" data-a="tknext">اللعبة اللي بعدها</button>':'<button class="go" data-a="tkrand">لعبة ثانية</button>'}<a class="yt" href="https://www.youtube.com/results?search_query=${encodeURIComponent(g.a.replace(/\(.*\)/,'remake')+' official trailer')}" target="_blank" rel="noopener">شوف الإعلان الرسمي في يوتيوب</a></div>`}
});
const tOpen=i=>{S.tg=i;S.tqi=0;if(!S.used.includes(i)){S.used.push(i);usave()}if(RM.on())return RM.push('tg',{i,q:0});show('tg')};
Object.assign(A,{
mode(v){if(v==='setup')S.team=false;if(v==='tsetup')S.team=true;show(v)},
tkl(v){S.tl=S.tl===v&&!S.tq?'':v;S.tq='';S.tm=20;show('disc',1);const e=document.getElementById('tls');if(S.tl)e.scrollIntoView({behavior:still()?'auto':'smooth',block:'start'})},
tkmore(){S.tm=(S.tm||20)+30;save();document.getElementById('tls').innerHTML=tList()},
tkopen(v){tOpen(+v)},tkback(){if(RM.on())RM.push('disc',{});show('disc')},
tkrand(){const r=S.trec||[],p=DATA.filter(g=>TALK[g.i].length>2&&TALK[g.i][0]!=null&&!r.includes(g.i)&&g.i!==S.tg),g=p[Math.random()*p.length|0];S.trec=[...r,g.i].slice(-90);S.tseq=[];tOpen(g.i)},
tknext(){const l=S.tseq,k=l.indexOf(S.tg);tOpen(l[(k+1)%l.length])},
tkq(){S.tqi=(S.tqi||0)+1;if(RM.on())return RM.push('tg',{i:S.tg,q:S.tqi});show('tg',1)},
tkv(v){if(RM.on())return RM.vote(+v);const x=tk(S.tg);x.v[+v]++;tkPut(x);show('tg',1)},tkclr(){const x=tk(S.tg);x.v=[0,0,0];tkPut(x);show('tg',1)}
});
app.addEventListener('input',e=>{const t=e.target;
  if(t.id==='tq'){S.tq=t.value;S.tm=20;save();document.getElementById('tls').innerHTML=tList()}
  if(t.id==='tsr'&&RM.on()){document.getElementById('tsn').textContent=t.value;return RM.rate(+t.value)}
  if(t.id==='tsr'){const x=tk(S.tg);x.s=+t.value;document.getElementById('tsn').textContent=x.s;tkPut(x)}
  if(t.id==='tnt'){const x=tk(S.tg);x.n=t.value;tkPut(x)}});
app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;ctx();const f=OWN[a]??'tap';if(f)sfx(f);A[a](b.dataset.v,b)});
app.addEventListener('toggle',e=>{if(e.target.dataset.o)opn[e.target.dataset.o]=e.target.open},true);
app.addEventListener('input',e=>{const t=e.target,d=t.dataset;
  if(d.n!=null){S.names[d.n]=t.value;save()}
  if(d.r!=null)setV(+d.r,+t.value,t);
  if(d.g!=null){const q=t.value.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/\D/g,'');if(q!==t.value)t.value=q;setV(+d.g,q===''?null:+q,t)}});
app.addEventListener('focusin',e=>{if(e.target.dataset.g!=null)e.target.select()});
app.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')e.target.blur()});

// حرب الرايات: the rules alone, no screen. rows: 0 مشاة, 1 رماة, 2 حصار
const GW=(()=>{
let rnd=Math.random;
// s strength, r rows, h hero, a ability, g the group it calls, gi the group it answers to, q copies, tk becomes / summons, tok not a real card
const C={
// مملكة النسر
a_cmd:{n:'القائد أوريك',s:10,r:[0],h:1},a_prn:{n:'الأميرة ليانور',s:10,r:[0],h:1},a_mar:{n:'المارشال رودان',s:10,r:[0],h:1},a_sor:{n:'الساحرة إيزولدا',s:10,r:[1],h:1},
a_grd:{n:'حرس القلعة',s:4,r:[0],a:'bond',q:3},a_hnt:{n:'صيادو التنانين',s:5,r:[1],a:'bond',q:3},a_cat:{n:'المنجنيق',s:8,r:[2],a:'bond',q:2},a_vil:{n:'مشاة القرية',s:1,r:[0],a:'bond',q:3},
a_twr:{n:'برج الحصار',s:6,r:[2]},a_bal:{n:'البالستا',s:6,r:[2],q:2},a_tre:{n:'عرّادة القلعة',s:6,r:[2],q:2},a_eng:{n:'مهندس الحصار',s:1,r:[2],a:'mor',q:3},a_med:{n:'طبيبة الجيش',s:5,r:[2],a:'med'},
a_sp1:{n:'تاجر الأسرار',s:5,r:[0],a:'spy'},a_sp2:{n:'رسولة الظل',s:4,r:[0],a:'spy'},a_sp3:{n:'الشحاذ المتخفي',s:1,r:[2],a:'spy'},
a_mag:{n:'ساحر المجلس',s:6,r:[1]},a_kni:{n:'الفارس الجوّال',s:5,r:[0]},a_brd:{n:'حارسة الحدود',s:5,r:[0]},a_arc:{n:'رامية البلاط',s:5,r:[1]},a_sil:{n:'ساحرة البرج',s:5,r:[1]},a_rif:{n:'قنّاص الجبل',s:4,r:[1]},a_sab:{n:'ساحرة النار الزرقاء',s:4,r:[1]},a_dwf:{n:'حدّاد الجبل',s:2,r:[0]},a_red:{n:'جندي الثغر',s:1,r:[0],q:2},
// جحافل الليل
b_ice:{n:'سيد الصقيع',s:10,r:[0],h:1},b_dra:{n:'قائد الموتى',s:10,r:[0],h:1},b_tre:{n:'سيد الغابة',s:10,r:[1],h:1},b_old:{n:'وحش الأعماق',s:8,r:[0,1],h:1,a:'mor'},
b_spi:{n:'عناكب الكهف',s:4,r:[0],a:'mus',g:'spi',q:3},b_que:{n:'أم العناكب',s:6,r:[2],a:'mus',g:'spi'},b_ghl:{n:'الغيلان',s:1,r:[0],a:'mus',g:'ghl',q:3},b_nek:{n:'عفاريت الحفر',s:2,r:[0],a:'mus',g:'nek',q:3},b_wit:{n:'ساحرات المستنقع',s:6,r:[0],a:'mus',g:'wit',q:3},b_bat:{n:'خفافيش الدم',s:4,r:[0],a:'mus',g:'bat',q:4},b_vmp:{n:'مصاص الدماء',s:5,r:[0],a:'mus',g:'bat'},
b_frg:{n:'ضفدع المستنقع',s:7,r:[1],a:'sco'},b_fnd:{n:'الوحش ذو القرون',s:6,r:[0]},b_gfi:{n:'عملاق النار',s:6,r:[2]},b_gea:{n:'عملاق الصخر',s:6,r:[2]},b_gic:{n:'عملاق الجليد',s:5,r:[2]},b_wer:{n:'المستذئب',s:5,r:[0]},b_hdl:{n:'الفارس بلا رأس',s:5,r:[0]},b_plg:{n:'طبيب الطاعون',s:5,r:[0]},b_cyc:{n:'العملاق الأعور',s:5,r:[0]},b_frk:{n:'تنين الجرف',s:5,r:[0]},b_gho:{n:'سيدة الأشباح',s:5,r:[1]},b_bot:{n:'طفل المقبرة',s:4,r:[0]},
b_wra:{n:'الطيف الباكي',s:2,r:[0]},b_har:{n:'طائر العاصفة',s:2,r:[0,1],q:2},b_gar:{n:'تمثال الحجر',s:2,r:[1]},b_snk:{n:'أفعى الضباب',s:2,r:[1]},b_coc:{n:'الديك الملعون',s:2,r:[1]},b_wyv:{n:'سحلية الجبل',s:2,r:[1]},
// إمبراطورية الجنوب
c_let:{n:'قاتل الملوك',s:10,r:[0],h:1},c_men:{n:'المشير فالكو',s:10,r:[0],h:1,a:'med'},c_tib:{n:'الجنرال تيمور',s:10,r:[1],h:1},c_mor:{n:'القائد مروان',s:10,r:[2],h:1},
c_arc:{n:'رماة الفيلق الأسود',s:10,r:[1],q:2},c_sco:{n:'العقرب الثقيل',s:10,r:[2]},c_ste:{n:'صاحب الوجه المشطوب',s:9,r:[0],a:'spy'},c_shi:{n:'السفير الماكر',s:7,r:[0],a:'spy'},c_vat:{n:'رئيس الجواسيس',s:4,r:[0],a:'spy'},
c_cah:{n:'فارس الريش الأسود',s:6,r:[0]},c_ass:{n:'ساحرة القصر',s:6,r:[1]},c_fri:{n:'ساحرة الزمرد',s:6,r:[1]},c_eng:{n:'مهندس المجانيق',s:6,r:[2]},c_emi:{n:'المبعوث الشاب',s:5,r:[0],a:'bond',q:2},c_ren:{n:'ضابط الرماة',s:5,r:[1]},c_fsc:{n:'قاذف القطران',s:5,r:[2]},
c_imp:{n:'حرس الإمبراطور',s:3,r:[0],a:'bond',q:4},c_nau:{n:'فرسان الساحل',s:2,r:[0],a:'bond',q:3},c_cyn:{n:'تلميذة السحر',s:4,r:[1]},c_van:{n:'ساحر النار',s:4,r:[1]},c_rai:{n:'المبارز المأجور',s:4,r:[0]},c_mrt:{n:'قائد السرية',s:3,r:[0]},c_put:{n:'المدرّب الصارم',s:3,r:[1]},c_man:{n:'المنجنيق المهترئ',s:3,r:[2]},c_alb:{n:'ساحر المراصد',s:2,r:[1]},c_swe:{n:'كشّاف الصحراء',s:2,r:[1]},c_vre:{n:'حامل البوق',s:2,r:[0]},c_eto:{n:'رماة الإسعاف',s:1,r:[1],a:'med',q:2},c_tec:{n:'مسعف الحصار',s:0,r:[2],a:'med'},
// أبناء الغابة
d_eit:{n:'ملكة الأشجار',s:10,r:[1],h:1},d_ior:{n:'الثائر الأعور',s:10,r:[1],h:1},d_sae:{n:'التنينة المتخفية',s:10,r:[1],h:1},d_ise:{n:'ذئب الغابة',s:10,r:[0],h:1,a:'mor'},d_mil:{n:'صيادة الأيائل',s:10,r:[1],a:'mor'},d_sch:{n:'قائد المنجنيق المارد',s:8,r:[2],a:'sco'},
d_ida:{n:'الحكيمة إيلين',s:6,r:[1]},d_fil:{n:'أمير الجان',s:6,r:[0,1]},d_yae:{n:'فارس الليل الجنّي',s:6,r:[0,1]},d_bar:{n:'قائد فرسان الأقزام',s:6,r:[0,1]},d_den:{n:'حارس المنجم',s:6,r:[0]},d_sct:{n:'كشّافة الوادي',s:6,r:[0,1],q:3},d_smu:{n:'مهرّبو الغابة',s:5,r:[0],a:'mus',g:'smu',q:3},d_def:{n:'دروع الأقزام',s:5,r:[0],q:5},d_vet:{n:'محاربو السنجاب',s:5,r:[0,1],q:2},
d_rec:{n:'المجنّد الجنّي',s:4,r:[1]},d_arc:{n:'رامية الوادي',s:4,r:[1]},d_cia:{n:'الكمين الصامت',s:3,r:[0,1]},d_dwa:{n:'أقزام المناوشة',s:3,r:[0],a:'mus',g:'dwa',q:3},d_elf:{n:'جان المناوشة',s:2,r:[1],a:'mus',g:'elf',q:3},d_tor:{n:'عازفة الناي',s:2,r:[1]},d_rio:{n:'الحارس العجوز',s:1,r:[1]},d_hea:{n:'معالجات الغابة',s:0,r:[1],a:'med',q:3},
// جزر العاصفة
e_cer:{n:'ملكة الجزر',s:10,r:[0],h:1,a:'mus',g:'mai'},e_hja:{n:'صائد العمالقة',s:10,r:[1],h:1},e_erm:{n:'كاهن الجزيرة',s:8,r:[1],h:1,a:'mar'},e_olf:{n:'الدب المصارع',s:12,r:[0,1],a:'mor'},
e_mai:{n:'عذارى الدروع',s:4,r:[0],a:'bond',gi:'mai',q:3},e_cra:{n:'محاربو العشيرة',s:6,r:[0],a:'bond',q:3},e_wls:{n:'سفينة الحرب',s:6,r:[2],a:'bond',q:3},e_lls:{n:'القارب السريع',s:4,r:[1],a:'mus',g:'lls',q:3},
e_ber:{n:'الهائج',s:4,r:[0],a:'ber',tk:'e_bea'},e_ybe:{n:'الهائج الصغير',s:2,r:[1],a:'ber',tk:'e_ybb',q:3},e_bir:{n:'أرملة الملك',s:2,r:[0],a:'med'},e_dra:{n:'نافخ القربة',s:2,r:[2],a:'hor'},e_pir:{n:'قرصان النار',s:6,r:[1],a:'scx'},e_kam:{n:'ديك النهاية',s:0,r:[0],a:'av',tk:'e_hem'},
e_blu:{n:'ابن المجنون',s:6,r:[0]},e_mad:{n:'زعيم العشيرة المجنون',s:6,r:[0]},e_arc:{n:'رماة الجرف',s:6,r:[1],q:2},e_ska:{n:'شاعر العشيرة',s:4,r:[0]},e_smi:{n:'صانع الدروع',s:4,r:[0]},e_don:{n:'المحارب الشايب',s:4,r:[0]},e_sva:{n:'الوريث الحزين',s:4,r:[0]},e_uda:{n:'المسكون بالأصوات',s:4,r:[0]},e_hol:{n:'القبطان ذو الكف الأسود',s:4,r:[2]},
e_bea:{n:'الدب الهائج',s:14,r:[0],a:'mor',tok:1,of:'e_ber'},e_ybb:{n:'الدب الصغير',s:8,r:[1],a:'bond',tok:1,of:'e_ybe'},e_hem:{n:'حارس البوابة',s:11,r:[0],h:1,tok:1},
// for everybody
n_drg:{n:'التنين العجوز',s:15,r:[0],h:1,a:'mus',g:'hrs'},n_hun:{n:'صائد الوحوش',s:15,r:[0],h:1,a:'mus',g:'hrs'},n_hrs:{n:'الفرس الوفية',s:3,r:[0],gi:'hrs'},n_see:{n:'العرّافة',s:7,r:[1],h:1,a:'med'},n_fir:{n:'ساحرة اللهب',s:7,r:[0],h:1},n_sag:{n:'الشيخ الغامض',s:0,r:[0],h:1,a:'spy'},n_brd:{n:'شاعر البلاط',s:2,r:[0],a:'hor'},n_dem:{n:'المارد الناري',s:7,r:[0],a:'sco'},n_vet:{n:'المعلّم القديم',s:6,r:[0]},n_olg:{n:'سيد القصر المهجور',s:6,r:[0,1],a:'mor'},n_bar:{n:'الحلّاق الجوّال',s:5,r:[0]},n_zol:{n:'القزم الضحوك',s:5,r:[0]},n_gau:{n:'تاجر المرايا',s:2,r:[2],a:'mus',g:'gau'},n_shd:{n:'ظلال التاجر',s:4,r:[1],a:'mus',g:'gau',q:3},n_cow:{n:'بقرة المزرعة',s:0,r:[1],a:'av',tk:'n_bov'},n_bov:{n:'الثور الغاضب',s:8,r:[0],tok:1},
x_hor:{n:'البوق',q:3,x:'hor'},x_sco:{n:'الحريق',q:3,x:'sco'},x_dec:{n:'الطُعم',q:3,x:'dec'},x_mar:{n:'فطر الهيجان',q:3,x:'mar'},x_fro:{n:'الصقيع',q:3,x:'wx',w:[0]},x_fog:{n:'الضباب',q:3,x:'wx',w:[1]},x_rai:{n:'المطر',q:3,x:'wx',w:[2]},x_sto:{n:'العاصفة',q:3,x:'wx',w:[1,2]},x_clr:{n:'صفاء الجو',q:3,x:'clr'}};
Object.entries(C).forEach(([k,c])=>{c.k=k;if(c.a==='mus'&&!c.gi&&!c.h)c.gi=c.g});
const AB={bond:['رابطة','كلما اجتمعت بطاقات تحمل الاسم نفسه في صف واحد تضاعفت قوة كل منها: اثنتان ×2، وثلاث ×3.'],mor:['معنويات','يزيد قوة كل وحدة أخرى في صفه نقطة واحدة.'],med:['طبيب','يعيد وحدة من مقبرتك ويلعبها فورًا، ولا يعيد الأبطال.'],spy:['جاسوس','ينزل في ساحة خصمك وتُحسب قوته له، وتسحب أنت ورقتين.'],mus:['حشد','يستدعي رفاقه من يدك ومن كومتك فينزلون معه.'],agi:['مرن','ينزل في صف المشاة أو صف الرماة، كما تختار.'],hor:['بوق','يضاعف قوة كل وحدة أخرى في صفه.'],sco:['حارق','إذا بلغ مجموع الصف المقابل عند خصمك 10 أو أكثر، أحرق الأقوى فيه.'],scx:['حارق الساحة','يحرق أقوى وحدة في الساحة كلها، عندك وعند خصمك.'],ber:['هائج','إذا كان في صفه فطر الهيجان أو الكاهن، تحوّل إلى دب.'],mar:['مهيّج','يحوّل كل هائج في صفه إلى دب.'],av:['منتقم','إذا أُزيل من الساحة، حلّ مكانه من هو أقوى منه.']};
const XT={hor:'يضاعف قوة جميع الوحدات في صف تختاره. لا يحمل الصف إلا بوقًا واحدًا.',sco:'يحرق أقوى وحدة في الساحة كلها، عندك وعند خصمك. وإن تساوت عدة وحدات احترقت جميعها.',dec:'استبدل بها وحدة من ساحتك، فتعود الوحدة إلى يدك.',mar:'ضعه في صف تختاره، فيتحوّل كل هائج فيه إلى دب. ويشغل مكان البوق.',clr:'يزيل كل أوراق الطقس من الساحة.'};
const WT=['المشاة','الرماة','الحصار'],RN=['مشاة','رماة','حصار'],AR='abcde';
// leaders: hor blows for a row, wx plays weather from the deck, brn burns the strongest of his row, act the rest. p: works by itself
const L=(k,n,d,u,o={})=>({k,n,d,u,...o});
const F={
a:{n:'مملكة النسر',d:'جنود يشدّ بعضهم أزر بعض، وآلات حصار',p:'إذا فزت بجولة سحبت ورقة من كومتك',ln:'الملك هارولد',ls:[L('a1','سيد الحصار','يضاعف قوة صف الحصار عندك','hor',{r:2}),L('a2','صانع الحديد','إذا بلغ صف الحصار عند خصمك 10 أو أكثر، أحرق الأقوى فيه','brn',{r:2}),L('a3','ملك الضباب','يستخرج ورقة ضباب من كومتك ويلعبها','wx',{w:'x_fog'}),L('a4','قائد الشمال','يزيل كل أوراق الطقس من الساحة','clr'),L('a5','ابن الجبل','إذا بلغ صف الرماة عند خصمك 10 أو أكثر، أحرق الأقوى فيه','brn',{r:1})]},
b:{n:'جحافل الليل',d:'وحوش تأتي أفواجًا، والورقة منها تجرّ أخواتها',p:'تبقى إحدى وحداتك عشوائيًا في الساحة بعد كل جولة',ln:'ملكة الليل',ls:[L('b1','قائدة الفرسان','تضاعف قوة صف المشاة عندك','hor',{r:0}),L('b2','سيدة العواصف','تختار أي ورقة طقس من كومتك وتلعبها','wx'),L('b3','جالبة الموت','تعيد وحدة من مقبرتك إلى يدك','back'),L('b4','مدمّرة العوالم','تتخلص من ورقتين في يدك، وتختار ورقة من كومتك','swap'),L('b5','الخائنة','تضاعف قوة جميع الجواسيس، عندك وعند خصمك','spy',{p:1})]},
c:{n:'إمبراطورية الجنوب',d:'جواسيس وأطباء ورماة أشدّاء',p:'إذا انتهت الجولة بالتعادل كانت لك',ln:'الإمبراطور سليم',ls:[L('c1','صاحب الجلالة','يستخرج ورقة مطر من كومتك ويلعبها','wx',{w:'x_rai'}),L('c2','عين الإمبراطورية','يكشف لك 3 أوراق عشوائية من يد خصمك','look'),L('c3','الشعلة البيضاء','يلغي قدرة قائد خصمك','nul',{p:1}),L('c4','الذي لا يلين','يأخذ وحدة من مقبرة خصمك إلى يدك','stl'),L('c5','غازي الشمال','يجعل الطبيب يعيد وحدة عشوائية، عندك وعند خصمك','rnd',{p:1})]},
d:{n:'أبناء الغابة',d:'وحدات مرنة تنزل حيث تشاء',p:'تختار من يبدأ المعركة',ln:'الملكة نورا',ls:[L('d1','ملكة الوادي','إذا بلغ صف المشاة عند خصمك 10 أو أكثر، أحرقت الأقوى فيه','brn',{r:0}),L('d2','الحسناء','تضاعف قوة صف الرماة عندك','hor',{r:1}),L('d3','زهرة الوادي','تمنحك ورقة إضافية في بداية المعركة','drw',{p:1}),L('d4','ذات الدم النقي','تستخرج ورقة صقيع من كومتك وتلعبها','wx',{w:'x_fro'}),L('d5','أمل الغابة','تنقل وحداتك المرنة إلى الصف الذي تكون فيه أقوى','agi')]},
e:{n:'جزر العاصفة',d:'محاربون يعودون من الموت',p:'في الجولة الثالثة تعود إليك وحدتان عشوائيتان من مقبرتك',ln:'ملوك الجزر',ls:[L('e1','الملك راغنار','يعيد أوراق المقبرتين كلها إلى الكومتين','shf'),L('e2','الملك بيورن','لا تفقد وحداتك في الطقس إلا نصف قوتها','hlf',{p:1}),L('e3','ملك القرنين','يستخرج فطر الهيجان من كومتك ويضعه في صف تختاره','mar',{w:'x_mar'}),L('e4','الملك المنبوذ','يستدعي من كومتك توأمًا واحدًا فقط لوحدة رابطة تختارها من ساحتك','twn'),L('e5','ملك العاصفة','يستخرج ورقة عاصفة من كومتك ويلعبها','wx',{w:'x_sto'})]}};
Object.values(F).forEach(f=>f.ls.forEach(l=>l.f=f));const LD={};AR.split('').forEach(f=>F[f].ls.forEach(l=>LD[l.k]=l));
F.a.deck={a_cmd:1,a_sor:1,a_prn:1,a_hnt:3,a_cat:2,a_twr:1,a_bal:1,a_eng:2,a_med:1,a_sp1:1,n_hun:1,n_see:1,n_dem:1,x_hor:1,x_sco:1,x_fro:1,a_tre:1,n_zol:1,a_mar:1,a_grd:2,a_sab:1};
F.b.deck={b_ice:1,b_old:1,b_spi:3,b_que:1,b_wit:3,b_bat:4,b_nek:3,n_see:1,n_dem:1,x_rai:1,b_fnd:1,b_frk:1,x_sto:1,b_plg:1,b_bot:1,b_har:2,x_fog:1};
F.c.deck={c_eto:1,c_let:1,n_hrs:1,c_tib:1,n_see:1,n_sag:1,c_imp:4,c_tec:1,n_fir:1,c_fri:1,x_clr:1,x_sco:1,x_hor:1,c_arc:2,c_ste:1,n_shd:2,c_fsc:1,c_alb:1,c_mrt:1,x_fog:1,c_swe:1,x_dec:1};
F.d.deck={d_sae:1,d_sch:1,d_sct:3,d_fil:1,d_bar:1,d_smu:3,d_elf:3,d_hea:2,n_see:1,x_dec:1,x_hor:1,x_fro:1,n_olg:1,n_shd:3,n_cow:1,n_dem:1,d_rec:1};
F.e.deck={e_cer:1,e_hja:1,e_erm:1,e_mai:1,e_cra:3,e_wls:3,e_ber:1,e_ybe:3,n_see:1,x_mar:1,x_hor:1,x_sco:1,e_hol:1,e_pir:1,e_blu:1,n_fir:1,n_hun:1,n_drg:1,e_mad:1};
F.a.ld='a2';F.b.ld='b3';F.c.ld='c4';F.d.ld='d2';F.e.ld='e1';
const shuf=a=>{for(let i=a.length;i>1;){const j=rnd()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},cl=x=>JSON.parse(JSON.stringify(x)),c=x=>C[x.k],unit=x=>!!c(x).r,plain=x=>unit(x)&&!c(x).h;
// a legal deck: 22 units or more, 10 specials at most, and no more copies than the box holds
const pool=f=>Object.keys(C).filter(k=>(k[0]===f||k[0]==='n'||k[0]==='x')&&!C[k].tok&&(k!=='x_mar'||f==='e')),cnt=D=>{let u=0,x=0,p=0;Object.entries(D).forEach(([k,n])=>{if(!C[k])return;if(C[k].r){u+=n;p+=n*C[k].s}else x+=n});return{u,x,p}};
const legal=(f,D)=>{if(!D||typeof D!=='object')return false;const P=pool(f);if(!Object.entries(D).every(([k,n])=>P.includes(k)&&Number.isInteger(n)&&n>0&&n<=(C[k].q||1)))return false;const t=cnt(D);return t.u>=22&&t.x<=10};
// any deck somebody might bring, for the baron's lessons
const rdeck=(f,rn=rnd)=>{const P=pool(f),sh=a=>{a=[...a];for(let i=a.length;i>1;){const j=rn()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};const D={};let u=0,x=0;const N=22+(rn()*5|0),X=2+(rn()*8|0),str=.25+rn()*.5;for(let z=0;z<9&&u<N;z++)for(const k of sh(P.filter(k=>C[k].r))){const c=C[k],q=c.q||1;if(u>=N)break;if(D[k]||rn()>str+c.s*.05+(c.h?.3:0)+(c.a?.15:0))continue;const n=c.a==='bond'||c.a==='mus'||c.a==='ber'?q:1+(rn()*q|0);D[k]=n;u+=n;if(c.a==='mus'||c.gi)P.forEach(y=>{if((C[y].gi===c.g&&c.g||C[y].g===c.gi&&c.gi)&&!D[y]){D[y]=C[y].q||1;u+=D[y]}})}while(x<X){const S=P.filter(k=>C[k].x),k=S[rn()*S.length|0];if((D[k]||0)<3){D[k]=(D[k]||0)+1;x++}}return D};
const on=(P,u)=>P.ld&&!P.nul&&LD[P.ld].u===u;
const mk=(fs,first,ds=[],ls=[])=>{let id=0;const G={p:fs.map((f,s)=>({f,ld:ls[s]||F[f].ld,deck:shuf(Object.entries(ds[s]||F[f].deck).flatMap(([k,n])=>Array.from({length:n},()=>({i:'c'+id++,k})))),hand:[],gr:[],row:[[],[],[]],hr:[null,null,null],gems:2,pass:false,lead:true,mul:2,tmp:[]})),wx:[],turn:first==null?(rnd()<.5?0:1):first,rd:1,ph:'mul',res:[],id:0};
  const nu=G.p.map(P=>LD[P.ld].u==='nul');G.p.forEach((P,s)=>{if(nu[1-s])P.nul=true;if(P.nul||LD[P.ld].p)P.lead=false});G.st=G.turn;G.p.forEach(P=>P.hand=P.deck.splice(0,10+(on(P,'drw')?1:0)));return G};
// weather first, then comrades, then morale, then the horn. heroes never change
const wet=(G,r)=>G.wx.some(x=>c(x).w.includes(r)),blow=P=>r=>P.hr[r]&&P.hr[r].k==='x_hor';
const str=(G,s,r,x)=>{const d=c(x),P=G.p[s];if(!d.r)return 0;if(d.h)return d.s;const R=P.row[r];let v=d.s;if(d.a==='spy'&&(on(G.p[0],'spy')||on(G.p[1],'spy')))v*=2;if(wet(G,r)&&v>1)v=on(P,'hlf')?Math.ceil(v/2):1;if(d.a==='bond')v*=R.filter(y=>y.k===x.k).length;v+=R.filter(y=>y.i!==x.i&&c(y).a==='mor').length;if(blow(P)(r)||R.some(y=>y.i!==x.i&&c(y).a==='hor'))v*=2;return v};
const rowT=(G,s,r)=>G.p[s].row[r].reduce((a,x)=>a+str(G,s,r,x),0),tot=(G,s)=>[0,1,2].reduce((a,r)=>a+rowT(G,s,r),0);
const draw=(G,s,n)=>{let k=0;while(n--&&G.p[s].deck.length){G.p[s].hand.push(G.p[s].deck.shift());k++}return k};
const tokn=(G,k)=>({i:'t'+G.id++,k});// a card that is not in any deck
const bury=(P,x)=>{const d=c(x);if(d.of)P.gr.push({i:x.i,k:d.of});else if(!d.tok)P.gr.push(x)};
// S(event): a picture of the table after each step, so the screen can tell the story in order
const kill=(G,Z,S)=>{if(!Z.length)return;S({t:'burn',ids:Z.map(z=>z.x.i)});const nw=[];Z.forEach(z=>{const P=G.p[z.s],R=P.row[z.r];R.splice(R.indexOf(z.x),1);bury(P,z.x);if(c(z.x).a==='av')nw.push([P,c(z.x).tk])});nw.forEach(([P,k])=>P.row[C[k].r[0]].push(tokn(G,k)));S({t:'burnt'})};
const best=(G,sides,rows)=>{let m=0,Z=[];sides.forEach(s=>rows.forEach(r=>G.p[s].row[r].forEach(x=>{if(!plain(x))return;const v=str(G,s,r,x);if(v>m){m=v;Z=[]}if(v===m&&v>0)Z.push({s,r,x})})));return Z};
const rage=(G,s,r,S)=>{const P=G.p[s],R=P.row[r];if(!(P.hr[r]&&P.hr[r].k==='x_mar')&&!R.some(x=>c(x).a==='mar'))return;const Z=R.filter(x=>c(x).a==='ber');if(!Z.length)return;Z.forEach(x=>{R[R.indexOf(x)]={i:x.i,k:c(x).tk}});S({t:'bear',s,r,ids:Z.map(x=>x.i)})};
const land=(G,s,x,r,S)=>{const d=c(x),o=1-s,t=d.a==='spy'?o:s;if(r==null||!d.r.includes(r))r=d.r.length>1?(wet(G,d.r[0])&&!wet(G,d.r[1])?d.r[1]:rowT(G,s,d.r[1])&&blow(G.p[s])(d.r[1])?d.r[1]:d.r[0]):d.r[0];G.p[t].row[r].push(x);S({t:'play',s,on:t,r,i:x.i,k:x.k});
  if(d.a==='spy'){const n=draw(G,s,2);S({t:'draw',s,n})}
  if(d.a==='mus'){const P=G.p[s],Z=[];['hand','deck'].forEach(z=>{P[z]=P[z].filter(y=>c(y).gi===d.g?(Z.push(y),false):true)});if(Z.length){Z.forEach(y=>P.row[c(y).r[0]].push(y));shuf(P.deck);S({t:'muster',s,ids:Z.map(y=>y.i)})}}
  if(d.a==='sco'&&rowT(G,o,r)>=10)kill(G,best(G,[o],[r]),S);if(d.a==='scx')kill(G,best(G,[0,1],[0,1,2]),S);
  if(d.a==='ber'||d.a==='mar')rage(G,s,r,S);
  if(d.a==='med'){const Z=G.p[s].gr.filter(plain);if(!Z.length)return false;if(on(G.p[0],'rnd')||on(G.p[1],'rnd')){const y=Z[rnd()*Z.length|0];G.p[s].gr.splice(G.p[s].gr.indexOf(y),1);return land(G,s,y,null,S)}return true}return false};
const over=(G,S)=>{const a=tot(G,0),b=tot(G,1),e=[0,1].map(s=>G.p[s].f==='c'),w=a===b?(e[0]!==e[1]?(e[0]?0:1):-1):a>b?0:1;G.res.push([a,b,w]);if(w!==0)G.p[0].gems--;if(w!==1)G.p[1].gems--;G.w=w;G.ph='rend';S({t:'round',w,a,b})};
const turn=(G,S)=>{const o=1-G.turn;if(G.p[0].pass&&G.p[1].pass)return over(G,S);if(!G.p[o].pass)G.turn=o;const P=G.p[G.turn];if(!P.hand.length&&!P.lead){P.pass=true;S({t:'pass',s:G.turn,auto:1});turn(G,S)}};
const next=(G,S=()=>{})=>{const keep=[null,null],nw=[[],[]];G.p.forEach((P,s)=>{if(P.f==='b'){const Z=P.row.flatMap((R,r)=>R.filter(plain).map(x=>({x,r})));if(Z.length&&P.gems>0)keep[s]=Z[rnd()*Z.length|0]}P.row.forEach((R,r)=>{R.forEach(x=>{if(keep[s]&&keep[s].x===x)return;bury(P,x);if(c(x).a==='av')nw[s].push(c(x).tk)});P.row[r]=[]});P.hr.forEach((h,r)=>{if(h&&h.i[0]!=='L')P.gr.push(h);P.hr[r]=null});P.pass=false});
  G.wx.forEach(x=>G.p[x.o].gr.push({i:x.i,k:x.k}));G.wx=[];if(G.p.some(p=>p.gems<1)){G.ph='over';G.win=G.p[0].gems===G.p[1].gems?-1:G.p[0].gems>G.p[1].gems?0:1;return S({t:'over'})}
  keep.forEach((k,s)=>k&&G.p[s].row[k.r].push(k.x));nw.forEach((Z,s)=>Z.forEach(k=>G.p[s].row[C[k].r[0]].push(tokn(G,k))));if(G.w>=0){G.st=G.w;if(G.p[G.w].f==='a')draw(G,G.w,1)}G.turn=G.st;G.rd++;G.ph='play';G.bk=[[],[]];
  if(G.rd===3)G.p.forEach((P,s)=>{if(P.f!=='e')return;for(let n=0;n<2;n++){const Z=P.gr.filter(plain);if(!Z.length)break;const y=Z[rnd()*Z.length|0];P.gr.splice(P.gr.indexOf(y),1);P.row[c(y).r[0]].push(y);G.bk[s].push(y.i)}});
  S({t:'start'});G.p.forEach(P=>{if(!P.hand.length&&!P.lead)P.pass=true});if(G.p[0].pass&&G.p[1].pass)over(G,S);else if(G.p[G.turn].pass)G.turn=1-G.turn};
const mull=(G,s,i)=>{const P=G.p[s],j=P.hand.findIndex(x=>x.i===i);if(P.mul<1||j<0||!P.deck.length)return;P.tmp.push(P.hand[j]);P.hand[j]=P.deck.shift();P.mul--};
const ready=G=>{G.p.forEach(P=>{P.deck.push(...P.tmp);P.tmp=[];shuf(P.deck);P.mul=0});G.ph='play'};
const rows=(G,s,x)=>{const d=c(x);return d.r?d.r:d.x==='hor'||d.x==='mar'?[0,1,2].filter(r=>!G.p[s].hr[r]):[]},canDec=(G,s)=>G.p[s].row.flatMap((R,r)=>R.filter(x=>plain(x)&&!c(x).tok).map(y=>({y,r})));
// comrades on the table who still have a twin in the deck
const twin=P=>[...new Set(P.row.flat().filter(x=>c(x).a==='bond'&&P.deck.some(y=>y.k===x.k)).map(x=>x.k))];
// may the leader act now? '' yes, else why not
const canLead=(G,s)=>{const P=G.p[s],l=LD[P.ld],o=G.p[1-s];if(P.nul)return'قائد خصمك ألغى قدرته';if(l.p)return'قدرته تعمل من تلقاء نفسها';if(!P.lead)return'سبق أن استخدمت قائدك';if(l.u==='hor'&&P.hr[l.r])return'على هذا الصف ورقة من قبل';if(l.u==='wx'&&!P.deck.some(x=>c(x).x==='wx'&&(!l.w||x.k===l.w)))return l.w?`لم يبقَ ${C[l.w].n} في كومتك`:'لم تبقَ في كومتك ورقة طقس';if(l.u==='clr'&&!G.wx.length)return'لا طقس في الساحة الآن';if(l.u==='brn'&&rowT(G,1-s,l.r)<10)return`صف ${WT[l.r]} عند خصمك أقل من 10`;if(l.u==='back'&&!P.gr.some(plain))return'لا وحدات في مقبرتك';if(l.u==='stl'&&!o.gr.some(plain))return'لا وحدات في مقبرة خصمك';if(l.u==='swap'&&(P.hand.length<2||!P.deck.length))return'تحتاج إلى ورقتين في يدك على الأقل';if(l.u==='look'&&!o.hand.length)return'يد خصمك خالية';if(l.u==='shf'&&!P.gr.length&&!o.gr.length)return'المقبرتان خاليتان';if(l.u==='mar'&&!P.deck.some(x=>x.k==='x_mar'))return'لم يبقَ فطر في كومتك';if(l.u==='mar'&&P.hr.every(Boolean))return'كل صفوفك مشغولة ببوق أو فطر';if(l.u==='twn'&&!twin(P).length)return'لا رابطة في ساحتك لها توأم في كومتك';if(l.u==='agi'&&![0,1].some(r=>P.row[r].some(x=>c(x).r&&c(x).r.length>1)))return'لا وحدات مرنة في ساحتك';return''};
// a move: {k:'card',i,r,t} | {k:'med',i} | {k:'lead',w,d} | {k:'pass'}
const act=(G,s,m,S=()=>{})=>{if(G.turn!==s||!['play','med'].includes(G.ph))return'ليس دورك';const P=G.p[s],O=G.p[1-s];
  if(G.ph==='med'){if(m.k!=='med')return'اختر من المقبرة';const j=P.gr.findIndex(x=>x.i===m.i);if(j<0||!plain(P.gr[j]))return'اختر وحدة';const x=P.gr.splice(j,1)[0];G.ph='play';if(land(G,s,x,m.r,S)){G.ph='med';return''}turn(G,S);return''}
  if(m.k==='pass'){P.pass=true;S({t:'pass',s});turn(G,S);return''}
  if(m.k==='lead'){const no=canLead(G,s);if(no)return no;const l=LD[P.ld],u=l.u,take=(A,k)=>{const j=A.findIndex(x=>x.k===k);return j<0?null:A.splice(j,1)[0]};let w=l.w||m.w;
    if(u==='wx'){if(!w||!P.deck.some(x=>x.k===w))w=(P.deck.find(x=>c(x).x==='wx')||{}).k}if((u==='back'||u==='stl')&&!(u==='back'?P:O).gr.some(x=>x.k===w&&plain(x)))return'اختر وحدة';if(u==='swap'){if(!P.deck.some(x=>x.k===w))return'اختر ورقة من كومتك';if(!m.d||m.d.length!==2||m.d[0]===m.d[1]||!m.d.every(i=>P.hand.some(x=>x.i===i)))return'اختر ورقتين تتخلص منهما'}
    if(u==='mar'&&(m.r==null||!(m.r in P.hr)||P.hr[m.r]))return'اختر صفًا خاليًا';if(u==='twn'&&!twin(P).includes(w))return'اختر وحدة رابطة';
    P.lead=false;S({t:'lead',s});
    if(u==='hor'){P.hr[l.r]={i:'L'+s,k:'x_hor'};S({t:'horn',s,r:l.r})}else if(u==='wx'){const x=take(P.deck,w);shuf(P.deck);G.wx.push({...x,o:s});S({t:'wx',k:x.k,s})}else if(u==='clr'){G.wx.forEach(y=>G.p[y.o].gr.push({i:y.i,k:y.k}));G.wx=[];S({t:'clr',s})}
    else if(u==='mar'){const x=take(P.deck,'x_mar');shuf(P.deck);P.hr[m.r]=x;S({t:'mush',s,r:m.r});rage(G,s,m.r,S)}else if(u==='twn'){const x=take(P.deck,w);shuf(P.deck);land(G,s,x,c(x).r[0],S)}else if(u==='brn')kill(G,best(G,[1-s],[l.r]),S);else if(u==='back'){const y=take(P.gr,w);y.o=1;P.hand.push(y);S({t:'draw',s,n:1,k:w,g:s})}else if(u==='stl'){const y=take(O.gr,w);y.o=1;P.hand.push(y);S({t:'draw',s,n:1,k:w,g:1-s})}
    else if(u==='swap'){m.d.forEach(i=>P.gr.push(P.hand.splice(P.hand.findIndex(x=>x.i===i),1)[0]));P.hand.push(take(P.deck,w));shuf(P.deck);S({t:'draw',s,n:1})}
    else if(u==='look'){const Z=shuf([...O.hand]).slice(0,3).map(x=>x.k);S({t:'look',s,ks:Z})}
    else if(u==='shf'){G.p.forEach(Q=>{Q.deck.push(...Q.gr);Q.gr=[];Q.deck.forEach(x=>delete x.o);shuf(Q.deck)});S({t:'shf',s})}
    else if(u==='agi'){[0,1].forEach(r=>[...P.row[r]].forEach(x=>{if(!c(x).r||c(x).r.length<2||c(x).h)return;const a=tot(G,s),q=1-r,A=P.row[r],B=P.row[q],j=A.indexOf(x);A.splice(j,1);B.push(x);if(tot(G,s)<=a){B.pop();A.splice(j,0,x)}}));S({t:'move',s})}
    turn(G,S);return''}
  const j=P.hand.findIndex(x=>x.i===m.i);if(j<0)return'?';const x=P.hand[j],d=c(x);
  if((d.x==='hor'||d.x==='mar')&&(m.r==null||P.hr[m.r]))return'اختر صفًا لا بوق فيه ولا فطر';if(d.x==='dec'){const Z=canDec(G,s),z=Z.find(z=>z.y.i===m.t);if(!z)return'اختر وحدة من ساحتك';P.hand.splice(j,1);const R=P.row[z.r];R[R.indexOf(z.y)]=x;z.y.o=1;P.hand.push(z.y);S({t:'decoy',s,i:x.i,b:z.y.i});turn(G,S);return''}
  P.hand.splice(j,1);
  if(d.r){if(land(G,s,x,m.r,S)){G.ph='med';S({t:'ask',s});return''}}
  else if(d.x==='hor'){P.hr[m.r]=x;S({t:'horn',s,r:m.r})}
  else if(d.x==='mar'){P.hr[m.r]=x;S({t:'mush',s,r:m.r});rage(G,s,m.r,S)}
  else if(d.x==='wx'){G.wx.push({...x,o:s});S({t:'wx',k:x.k,s})}
  else if(d.x==='clr'){G.wx.forEach(y=>G.p[y.o].gr.push({i:y.i,k:y.k}));G.wx=[];P.gr.push(x);S({t:'clr',s})}
  else if(d.x==='sco'){P.gr.push(x);S({t:'fire',s,k:x.k});kill(G,best(G,[0,1],[0,1,2]),S)}
  turn(G,S);return''};
return{C,AB,XT,F,LD,AR,RN,WT,mk,str,rowT,tot,wet,act,next,mull,ready,rows,canDec,canLead,twin,on,cl,plain,c,pool,cnt,legal,rdeck,set rnd(f){rnd=f}}})();
if(typeof module!=='undefined')module.exports=GW;

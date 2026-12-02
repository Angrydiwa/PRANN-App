(async()=>{
const errs=[];window.addEventListener('error',e=>errs.push(e.message));
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
function txt(e){return e?e.innerText.replace(/\n+/g,' / '):'';}
const H=()=>txt(q('.imain:not(:empty)')),P=()=>txt(q('#screen'));
const click=s=>{const e=q(s);if(!e)throw new Error('missing '+s+' || H: '+H().slice(0,200)+' || P: '+P().slice(0,200));if(e.disabled)throw new Error('disabled '+s);e.click();};
const type=(s,v)=>{const e=q(s);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));};
const check=s=>{const e=q(s);e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}));};
const h=(a,v)=>click('.ipad [data-h="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':'')),p=(a,v)=>click('.phone [data-a="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':''));
const bad=[];let n=0;const T=(name,cond,info)=>{n++;if(!cond)bad.push([name,String(info||'').slice(0,600)]);};
const search=c=>{type('#h-code',c);q('#tab-nurse [data-form="search"]').requestSubmit();};
const Y=new Date().getFullYear()+543;
const pressedP=()=>qa('#screen [data-a="cond"][aria-pressed="true"]').map(b=>b.dataset.v);
const pressedH=()=>qa('.imain:not(:empty) [data-h="cond"][aria-pressed="true"]').map(b=>b.dataset.v);
const prep=()=>{q('#h-mouth').checked=true;q('#h-mouth').dispatchEvent(new Event('change',{bubbles:true}));q('#h-taught').checked=true;q('#h-taught').dispatchEvent(new Event('change',{bubbles:true}));};
const asP=c=>click('#rtable [data-t="asP"][data-v="'+c+'"]');
// ---- one ID
click('[data-tab="nurse"]');
search('TEST001');T('letterIdRejected',H().includes('The patient ID is a 6-digit number.'),H());search('12345');T('shortIdRejected',H().includes('The patient ID is a 6-digit number.'),H());
click('[data-tab="personal"]');p('athome');type('#l-code','TEST001');p('dolink');T('personalRejectsLetters',P().includes('ไม่พบรหัส'),P());
// ---- Nora: no height, no weight
click('[data-tab="nurse"]');h('home');h('pick','246801');T('noraWarn',H().includes('Not in record: height, weight')&&!!q('.ipad [data-h="go:body"]'),H());
h('go:triage');h('tri','g');prep();h('startblow');h('blow');h('blow');h('blow');h('go:ask');h('med','no');h('save');
T('noZone',H().includes('No zone assigned')&&!!q('.ipad [data-h="go:body"]'),H());
h('go:body');T('bodyPage',H().includes('Record Weight, Height & Age')&&H().includes('Recorded body measurements'),H());
h('savebody');T('needOne',H().includes('Enter at least one value.'),H());
type('#h-bw','500');h('savebody');T('weightRange',H().includes('Weight must be between 2 and 300 kg.'),H());
type('#h-bw','55');type('#h-bh','10');h('savebody');T('heightRange',H().includes('Height must be between 50 and 220 cm.'),H());
type('#h-bh','160');type('#h-ba','200');h('savebody');T('ageRange',H().includes('Age must be a whole number'),H());
type('#h-ba','');type('#h-bd','2999-01-01');h('savebody');T('futureDate',H().includes('cannot be in the future'),H());
type('#h-bd',new Date().toISOString().slice(0,10));h('savebody');
T('bodySaved',H().includes('Saved and the zone was recalculated for 1 of today\'s result')&&H().includes('Weight 55 kg')&&H().includes('Height 160 cm')&&!H().includes('Not in record:'),H());
T('historyRow',qa('.imain:not(:empty) table tr').length>=3,H());
h('go:record');T('recordHasZone',!!q('.imain:not(:empty) td.g, .imain:not(:empty) td.y, .imain:not(:empty) td.r')&&H().includes('Predicted PEF'),H());
// ---- Ivy: nothing but name and sex
h('home');h('pick','579024');T('ivyWarn',H().includes('Not in record: age, height, weight')&&H().includes('Chronic conditions not recorded'),H());
click('[data-tab="personal"]');asP('579024');T('phoneIvy',P().includes('ยังไม่มีอายุ ส่วนสูง น้ำหนัก'),P());
check('#p-consent');p('calc');T('phoneNoNormal',P().includes('ยังไม่มีข้อมูล อายุ ส่วนสูง สำหรับคำนวณค่าปกติ'),P());
click('[data-tab="nurse"]');h('home');h('pick','579024');h('go:body');type('#h-ba','30');type('#h-bh','162');type('#h-bw','50');h('savebody');
T('ivyFilled',H().includes('Age 30 y (b. '+(Y-30)+' BE)')&&H().includes('Predicted PEF'),H());
click('[data-tab="personal"]');asP('579024');check('#p-consent');p('calc');T('phoneNormalNow',/ค่าปกติของคุณ/.test(P())&&!P().includes('ยังไม่มีข้อมูล'),P());
// ---- Theo: only weight missing
click('[data-tab="nurse"]');h('home');h('pick','135702');T('theoWarn',H().includes('Not in record: weight')&&H().includes('Predicted PEF'),H());
// ---- doctor records too
click('[data-tab="doctor"]');h('go:plist');h('open','246801');T('doctorBodyBtn',!!q('.ipad [data-h="go:body"]'),H());h('go:body');type('#h-bw','56');h('savebody');T('doctorSaved',H().includes('Weight 56 kg')&&H().includes('Dr. Demo'),H());
// ---- registration
click('[data-tab="nurse"]');h('home');search('222333');T('regNotFound',H().includes('No patient found with ID 222333'),H());
type('#h-name','Test Q.');h('sex','F');check('#h-consent');h('register');T('regLeadsToConfirm',H().includes('Confirm Patient Identity')&&H().includes('Not in record: age, height, weight'),H());
h('go:body');type('#h-ba','40');type('#h-bh','165');h('savebody');h('home');
h('newpatient');const gen=q('.ipad .lc b').innerText;T('generated',/^\d{6}$/.test(gen)&&H().includes('New patient ID'),H());
type('#h-name','Gen R.');type('#h-birth','2530');type('#h-height','170');type('#h-weight','70');h('sex','M');check('#h-consent');h('register');T('genRegistered',H().includes('ประเมินก่อนเริ่มเป่า'),H());
click('[data-tab="personal"]');click('#tab-personal [data-t="restart"]');p('athome');type('#l-code',gen);p('dolink');T('genLinkWorks',P().includes('Gen R.')&&P().includes('หนัก 70 กก.'),P());
click('[data-tab="nurse"]');h('home');search(gen);h('go:record');h('toedit');T('editSlim',!q('#h-height')&&!q('#h-birth')&&H().includes('Edit Name, Sex & Conditions'),H());
h('go:record');
// ---- chronic conditions (Personal form)
click('[data-tab="personal"]');click('#tab-personal [data-t="restart"]');p('athome');p('skiplink');
T('formFields',!!q('#p-weight')&&!!q('#p-cond')&&qa('#screen [data-a="cond"]').length===8,P());
p('sex','F');type('#p-birth','2540');type('#p-height','160');check('#p-consent');p('calc');T('condRequired',P().includes('เลือกโรคประจำตัว'),P());
type('#p-weight','500');p('cond','ไม่มีโรคประจำตัว');p('calc');T('pWeightRange',P().includes('น้ำหนักต้องอยู่ระหว่าง 2 ถึง 300'),P());
type('#p-weight','60');p('cond','โรคหืด');T('pNoneExclusive',pressedP().join()==='โรคหืด',pressedP().join());
p('cond','ไม่มีโรคประจำตัว');T('pNoneClears',pressedP().join()==='ไม่มีโรคประจำตัว',pressedP().join());
p('cond','โรคหืด');p('cond','เบาหวาน');type('#p-cond','ภูมิแพ้อาหาร');check('#p-consent');p('calc');T('pRegistered',P().includes('ค่าปกติของคุณ'),P());
p('editme');T('pRetained',q('#p-weight').value==='60'&&q('#p-cond').value==='ภูมิแพ้อาหาร'&&pressedP().join()==='โรคหืด,เบาหวาน',P());
p('calc');p('tohow');p('toorder');p('start');
click('#tab-personal [data-t="zone"][data-v="r"]');p('measure','round');p('toblow');p('blow');p('blow');p('blow');p('toask');p('med','no');p('save');p('going');
T('goingShowsConditions',P().includes('โรคประจำตัว: โรคหืด, เบาหวาน, ภูมิแพ้อาหาร')&&P().includes('หนัก 60 กก.'),P());
asP('482913');T('linkedCond',P().includes('โรคประจำตัว: โรคหืด'),P());
asP('579024');T('linkedCondMissing',P().includes('โรคประจำตัว: ยังไม่ได้บันทึก'),P());
// ---- conditions in the staff app (English labels, Thai values)
click('[data-tab="nurse"]');h('home');h('pick','482913');T('whoCond',H().includes('Chronic conditions: Asthma'),H());
click('#rtable [data-t="asN"][data-v="126748"]');T('whoCondAllergic',H().includes('Chronic conditions: Allergic rhinitis'),H());
h('home');h('pick','579024');h('go:record');h('toedit');
T('chipsEnglish',qa('.imain:not(:empty) [data-h="cond"]').map(b=>b.innerText).join('|')==='No known chronic conditions|Asthma|Allergic rhinitis|COPD|Hypertension|Diabetes mellitus|Heart disease|Reflux (GERD)',qa('.imain:not(:empty) [data-h="cond"]').map(b=>b.innerText).join('|'));
h('cond','โรคหืด');h('cond','ความดันโลหิตสูง');type('#h-condOther','ภูมิแพ้ฝุ่น');h('saveedit');T('editSaved',H().includes('Chronic conditions: Asthma, Hypertension, ภูมิแพ้ฝุ่น')&&!H().includes('Chronic conditions not recorded'),H());
h('toedit');T('editPrefilled',pressedH().join()==='โรคหืด,ความดันโลหิตสูง'&&q('#h-condOther').value==='ภูมิแพ้ฝุ่น',H()+pressedH());
h('cond','ไม่มีโรคประจำตัว');T('hNoneExclusive',pressedH().join()==='ไม่มีโรคประจำตัว',pressedH().join());h('saveedit');T('noneSaved',H().includes('Chronic conditions: No known chronic conditions'),H());
h('home');search('444555');type('#h-name','Reg C.');h('sex','M');h('cond','เบาหวาน');check('#h-consent');h('register');T('registeredWithCond',H().includes('Chronic conditions: Diabetes mellitus'),H());
h('home');search('666777');type('#h-name','Reg D.');h('sex','F');check('#h-consent');h('register');T('registeredNoCond',H().includes('Chronic conditions not recorded'),H());
return {total:n,failed:bad,errs,overflow:document.documentElement.scrollWidth>innerWidth};
})()

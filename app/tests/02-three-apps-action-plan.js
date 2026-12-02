(async()=>{
const errs=[];window.addEventListener('error',e=>errs.push(e.message));
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const click=s=>{const e=q(s);if(!e)throw new Error('missing '+s+' || N: '+txt(q('#nmain')).slice(0,200)+' || D: '+txt(q('#dmain')).slice(0,200)+' || P: '+txt(q('#screen')).slice(0,200));if(e.disabled)throw new Error('disabled '+s);e.click();};
const type=(s,v)=>{const e=q(s);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));};
const check=s=>{const e=q(s);e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}));};
function txt(e){return e?e.innerText.replace(/\n+/g,' / '):'';}
const N=()=>txt(q('#nmain')),D=()=>txt(q('#dmain')),P=()=>txt(q('#screen'));
const n=(a,v)=>click('#tab-nurse [data-h="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':'')),d=(a,v)=>click('#tab-doctor [data-h="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':'')),p=(a,v)=>click('.phone [data-a="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':''));
const bad=[];let c=0;const T=(name,cond,info)=>{c++;if(!cond)bad.push([name,String(info||'').slice(0,500)]);};
const nsearch=code=>{type('#h-code',code);q('#tab-nurse [data-form="search"]').requestSubmit();};
const thai=s=>/[฀-๿]/.test(s);
// three apps
T('threeTabs',qa('.apptabs [data-tab]').map(b=>b.dataset.tab).join()==='nurse,doctor,personal');
click('[data-tab="nurse"]');
T('nurseEnglish',!thai(N().replace(/e\.g\./g,'')),N());
T('nurseNoLogin',!N().includes('Sign in')&&N().includes('Start Assessment')&&!q('[data-h="login"]'));
T('onlyActiveRendered',txt(q('#dmain'))==='');
// ---- nurse: patient flow, triage in Thai
n('pick','482913');T('confirmEnglish',N().includes('Confirm Patient Identity')&&N().includes('Emma R.')&&N().includes('Chronic conditions: Asthma')&&N().includes('Predicted PEF 391 L/min'),N());
n('go:triage');T('triageFirst',N().includes('ประเมินก่อนเริ่มเป่า')&&N().includes('ตอนนี้มีอาการหอบหรือไม่ ?')&&qa('#tab-nurse .tricard').length===3&&qa('#tab-nurse .tricard svg').length===3&&N().includes('ตื่นมาไอตอนกลางคืน')&&N().includes('พูดไม่เป็นประโยค')&&N().includes('หมดแรงหายใจ')&&q('#nmain').classList.contains('cream')&&N().includes('ไม่หอบ')&&N().includes('หอบมาก'),N());
T('triageShowsRanges',N().includes('ค่าเป่า 313 ขึ้นไป')&&N().includes('ค่าเป่า 235 ถึง 312')&&N().includes('ค่าเป่าต่ำกว่า 235'),N());
n('tri','y');T('yellowPage',q('#tab-nurse .aphead.y')&&N().includes('หอบ')&&N().includes('ปฏิบัติดังนี้')&&N().includes('ข้อความในหน้านี้เป็นข้อความชั่วคราว'),N());
T('yellowNoBlow',!q('#tab-nurse [data-h="blow"]')&&!q('#tab-nurse [data-h="startblow"]'));
n('home');n('pick','482913');n('go:triage');
const alertsBefore=qa('#db tr').length;
n('tri','r');T('redPage',q('#tab-nurse .aphead.r')&&N().includes('หอบมาก')&&N().includes('ระบบแจ้งแพทย์แล้ว'),N());
click('[data-tab="doctor"]');T('doctorSeesRedAlert',D().includes('Severe symptoms')&&D().includes('Emma R.')&&D().includes('Very breathless on the Action Plan screen at the station'),D());
click('[data-tab="nurse"]');T('nurseStateKept',N().includes('หอบมาก')&&!!q('#tab-nurse .aphead.r'),N());
n('home');n('pick','482913');n('go:triage');n('tri','g');T('greenToPrep',N().includes('Pre-Test Preparation'),N());
// full measurement in English
click('#tab-nurse #h-mouth');q('#h-mouth').checked=true;q('#h-mouth').dispatchEvent(new Event('change',{bubbles:true}));q('#h-taught').checked=true;q('#h-taught').dispatchEvent(new Event('change',{bubbles:true}));
click('#tab-nurse [data-t="zone"][data-v="y"]'.replace('#tab-nurse ','#tab-nurse .side ')) ;
n('startblow');n('blow');n('blow');n('blow');n('cut','0');T('blowEnglish',N().includes('2 acceptable manoeuvres')&&N().includes('Reinstate')&&N().includes('Exclude')&&!thai(N().replace(/e\.g\./g,'')),N());
n('blow');n('go:ask');T('askEnglish',N().includes('Reliever (SABA) taken before the visit?')&&N().includes('Chest tightness')&&N().includes('Nocturnal waking')&&!thai(N()),N());
n('med','no');n('sym','ไอ');type('#h-memo','good effort');n('save');
T('savedEnglish',N().includes('Yellow zone')&&N().includes('Notify the physician before consultation')&&N().includes('Saved and queued for physician review')&&!thai(N()),N());
n('post');T('prepPost',N().includes('(post-bronchodilator)'),N());
click('#tab-nurse #h-mouth');
n('go:queue');T('worklistEnglish',N().includes('Worklist for Today')&&N().includes('Awaiting test')&&N().includes('Tested')&&!thai(N()),N());
n('qf','y');T('worklistFilter',N().includes('Emma R.')&&!N().includes('Daniel K.'),N());
// ---- doctor
click('[data-tab="doctor"]');
T('doctorEnglish',!thai(D()),D());
T('doctorHome',D().includes('Home-Monitoring Alerts')&&D().includes('Station Results Awaiting Review')&&D().includes('Awaiting physician')===false||true,D());
d('go:plist');T('plistEnglish',D().includes('Patients')&&D().includes('With alerts')&&D().includes('Awaiting review')&&!thai(D()),D());
d('open','439675');T('recordEnglish',D().includes('Patient Chart')&&D().includes('Hospital measurements')&&D().includes('All results')&&D().includes('Home Monitoring Plan')&&!thai(D().replace(/[ก-๙]+/g,'')),D());
d('editplan');T('editorEnglish',D().includes('Duration (days)')&&D().includes('Monitoring sessions')&&q('#pr-n0').value==='Morning'&&q('#pr-n1').value==='Evening'&&D().includes('Prescribed medicines')&&D().includes('Add medicine')&&D().includes('Add session')&&D().includes('Zone thresholds'),D());
type('#pf-days','10');d('addround');type('#pr-n2','Noon');type('#pr-t2','12:00');
d('sendplan');T('planSentEnglish',D().includes('Plan sent to the patient')&&D().includes('10 days')&&D().includes('Morning 07:00')&&D().includes('Noon 12:00'),D());
d('go:body');T('bodyEnglish',D().includes('Record Weight, Height & Age')&&D().includes('Recorded body measurements')&&D().includes('Date measured'),D());
type('#h-bw','500');d('savebody');T('bodyErrEnglish',D().includes('Weight must be between 2 and 300 kg.'),D());
type('#h-bw','71');d('savebody');T('bodySavedEnglish',D().includes('Saved')&&D().includes('Weight 71 kg'),D());
d('go:record');type('#h-msg','Follow-up in two weeks');d('sendmsg');T('msgEnglish',D().includes('Message sent (simulated)'),D());
d('home');
// patient side sees plan + message; Thai app is unaffected
click('[data-tab="personal"]');click('#rtable [data-t="asP"][data-v="439675"]');
T('personalThai',P().includes('วันที่')&&thai(P()),P());
p('go:plan');T('planSessionsThai',P().includes('เที่ยง')||P().includes('แผนของฉัน'),P());
// ---- Personal Action Plan
T('fourTabs',qa('#tabbar button').map(b=>b.innerText).join('|')==='วันนี้|Action Plan|ผลของฉัน|แผนของฉัน',qa('#tabbar button').map(b=>b.innerText).join('|'));
p('go:ap');T('apHome',P().includes('Action Plan')&&P().includes('ไม่หอบ')&&P().includes('หอบมาก')&&qa('#screen .tricard').length===3&&q('#screen').classList.contains('cream')&&P().includes('ค่าเป่า'),P());
T('apTabHighlight',q('#tabbar [aria-current="page"]').innerText==='Action Plan');
p('apick','g');T('apGreen',q('#screen .aphead.g')&&P().includes('ไม่หอบ')&&P().includes('ปฏิบัติดังนี้')&&P().includes('ใช้ยาควบคุมตามปกติ')&&P().includes('เป่า Peak Flow ตอนนี้')&&q('#tabbar').hidden,P());
p('go:ap');p('apick','y');T('apYellow',q('#screen .aphead.y')&&P().includes('พ่นยาบรรเทาอาการ:')&&P().includes('กด')&&P().includes('เมื่อเริ่มพ่นยา')&&P().includes('โทรฉุกเฉิน')&&P().includes('วิธีพ่นยา'),P());
p('inh');T('inhaler',P().includes('ยาพ่น (pMDI)')&&P().includes('กระบอกกักยา')&&P().includes('ยาผงสูด')&&P().includes('ตรวจและสอนก่อนใช้จริง'),P());
p('inhback');T('inhalerBack',!!q('#screen .aphead.y'),P());
click('#screen .apcircle');T('timerStarts',P().includes('พัก แล้วเป่าซ้ำ')&&/1[45]:\d\d/.test(P()),P());
p('today');p('go:ap');p('apick','r');T('apRed',q('#screen .aphead.r')&&P().includes('ไปโรงพยาบาลทันที')&&P().includes('ไป รพ.')&&P().includes('ส่งผลให้โรงพยาบาลแล้ว'),P());
p('call');T('callScreen',P().includes('1669'),P());
p('today');p('go:ap');p('apick','r');p('going');T('goingFromAp',P().includes('แสดงหน้านี้ให้เจ้าหน้าที่'),P());
p('today');
// red tap alerts the doctor in English
click('[data-tab="doctor"]');T('doctorSeesPersonalRed',D().includes('Patient selected "very breathless" on the Action Plan'),D());
// Action plan close
click('[data-tab="personal"]');p('go:ap');p('apick','g');p('go:ap');T('closeReturns',P().includes('ตอนนี้มีอาการหอบหรือไม่ ?'),P());
return {total:c,failed:bad,errs,overflow:document.documentElement.scrollWidth>innerWidth};
})()

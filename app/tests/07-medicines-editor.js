(async()=>{
const errs=[];window.addEventListener('error',e=>errs.push(e.message));
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const click=s=>{const e=q(s);if(!e)throw new Error('missing '+s+' || H: '+(q('.imain:not(:empty)')||q('#nmain')).innerText.slice(0,200)+' || P: '+q('#screen').innerText.slice(0,200));if(e.disabled)throw new Error('disabled '+s);e.click();};
const type=(s,v)=>{const e=q(s);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));};
const sel=(s,v)=>{const e=q(s);e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}));};
const txt=e=>e.innerText.replace(/\n+/g,' / ');
const H=()=>txt(q('.imain:not(:empty)')),P=()=>txt(q('#screen'));
const h=(a,v)=>click('.ipad [data-h="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':'')),p=(a,v)=>click('.phone [data-a="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':''));
const bad=[];let n=0;const T=(name,cond,info)=>{n++;if(!cond)bad.push([name,String(info||'').slice(0,600)]);};
const as=c=>click('#rtable [data-t="asP"][data-v="'+c+'"]');
click('[data-tab="personal"]');
// seeded plan with medicines
as('651783');p('go:plan');let t=P();
T('medsShown',t.includes('ยาที่แพทย์สั่ง')&&t.includes('ยาควบคุม ใช้ประจำ')&&t.includes('Budesonide/Formoterol')&&t.includes('พ่น 2 ครั้ง เช้า-เย็น')&&t.includes('ยาบรรเทา ใช้เมื่อมีอาการ')&&t.includes('Salbutamol')&&t.includes('สั่งโดย Dr. Demo'),t);
T('medsRightAfterNowCard',t.indexOf('ตอนนี้ต้องทำอะไร')<t.indexOf('ยาที่แพทย์สั่ง')&&t.indexOf('ยาที่แพทย์สั่ง')<t.indexOf('ดูสิ่งที่ต้องทำของทุกโซน'),t);
T('noPlaceholder',!t.includes('ตัวอย่าง (แพทย์ใส่เอง)'),t);
T('actionNamesDrug',t.includes('ใช้ยาควบคุมตามปกติ: Budesonide/Formoterol พ่น 2 ครั้ง'),t);
// no plan yet
as('126748');p('go:plan');T('noPlanNoMeds',P().includes('ยังไม่มีรายการยาจากแพทย์'),P());
// doctor prescribes
click('[data-tab="doctor"]');h('go:plist');h('open','126748');h('editplan');
T('editorNoMeds',!q('#pm-n0')&&!!q('.ipad [data-h="addmed"]'),H());
h('addmed');h('sendplan');T('emptyRowIgnored',H().includes('Plan sent to the patient'),H());
click('[data-tab="personal"]');as('126748');p('go:plan');T('planNoMeds',P().includes('แพทย์ยังไม่ได้ระบุยาในแผนนี้'),P());
click('[data-tab="doctor"]');h('editplan');h('addmed');type('#pm-u0','กิน 1 เม็ด');h('sendplan');T('nameRequired',H().includes('Enter a drug name for every medicine row'),H());
type('#pm-n0','Montelukast');sel('#pm-k0','o');type('#pm-u0','กิน 1 เม็ด ก่อนนอน');h('addmed');T('secondDefaultsReliever',q('#pm-k1').value==='c'||q('#pm-k1').value==='r',q('#pm-k1').value);
sel('#pm-k1','r');type('#pm-n1','Salbutamol');type('#pm-u1','พ่น 2 ครั้ง เมื่อมีอาการ');h('addmed');type('#pm-n2','Temp');h('delmed','2');T('deleteRow',!q('#pm-n2'),H());
h('sendplan');T('planSent',H().includes('Plan sent to the patient')&&H().includes('Other Montelukast กิน 1 เม็ด ก่อนนอน')&&H().includes('Reliever Salbutamol'),H());
h('editplan');T('editorPrefilled',q('#pm-n0').value==='Montelukast'&&q('#pm-k0').value==='o'&&q('#pm-n1').value==='Salbutamol',H());
for(let i=0;i<6;i++)h('addmed');T('maxEight',qa('.ipad .mline').length===8&&q('.ipad [data-h="addmed"]').disabled,qa('.ipad .mline').length);
// patient sees it without re-linking
click('[data-tab="personal"]');as('126748');p('go:plan');t=P();
T('patientSeesNewMeds',t.includes('ยาอื่น')&&t.includes('Montelukast')&&t.includes('กิน 1 เม็ด ก่อนนอน')&&t.includes('Salbutamol')&&!t.includes('แพทย์ยังไม่ได้ระบุยา'),t);
p('go:today');click('#tab-personal [data-t="zone"][data-v="y"]');p('measure','extra');p('toblow');p('blow');p('blow');p('blow');p('toask');p('med','no');p('save');
T('yellowNamesReliever',P().includes('พ่นยาบรรเทาอาการ: Salbutamol พ่น 2 ครั้ง เมื่อมีอาการ'),P());
return {total:n,failed:bad,errs,overflow:document.documentElement.scrollWidth>innerWidth};
})()

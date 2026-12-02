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
as('651783');
let cards=qa('#screen .mcar .mcard');
T('stripOnToday',cards.length===2&&!!q('#screen .mhead'),P());
T('stripContent',txt(cards[0]).includes('ยาควบคุม')&&txt(cards[0]).includes('Budesonide/Formoterol')&&txt(cards[0]).includes('จำนวน 1 กระบอก (120 พัฟ)')&&txt(cards[1]).includes('ยาบรรเทา')&&txt(cards[1]).includes('Salbutamol'),cards.map(txt).join(' | '));
T('iconsDrawn',qa('#screen .mcard svg').length===2);
T('stripBelowStampCard',P().indexOf('บัตรสะสมแต้ม')<P().indexOf('ยาที่กำลังใช้งาน'),P());
T('stripScrollsSideways',q('#screen .mcar').style.overflowX===''&&getComputedStyle(q('#screen .mcar')).overflowX==='auto');
const foot=q('#screen .foot'),box=q('#screen').getBoundingClientRect(),fb=foot.getBoundingClientRect();
T('buttonsStillVisible',fb.bottom<=box.bottom+1&&fb.top>=box.top,JSON.stringify([fb.top,fb.bottom,box.top,box.bottom]));
// open full page by card and by link
click('#screen .mcard');
T('page',P().includes('ยาที่กำลังใช้งาน')&&P().includes('ยาควบคุม ใช้ประจำ')&&P().includes('Budesonide/Formoterol')&&P().includes('พ่น 2 ครั้ง เช้า-เย็น แล้วบ้วนปาก')&&P().includes('จำนวน 1 กระบอก (120 พัฟ)')&&P().includes('ยาบรรเทา ใช้เมื่อมีอาการ')&&P().includes('Salbutamol')&&P().includes('สั่งโดย Dr. Demo')&&P().includes('ถามแพทย์หรือเภสัชกร'),P());
T('tabbarShown',!q('#tabbar').hidden&&q('#tabbar [aria-current="page"]').innerText==='วันนี้',q('#tabbar').innerText);
p('today');T('backToToday',qa('#screen .mcard').length===2&&P().includes('วันที่'),P());
click('#screen .mhead [data-a="meds"]');T('seeMoreLink',P().includes('ยาควบคุม ใช้ประจำ'),P());p('today');
// plan tab card shows quantity too
p('go:plan');T('planCardQty',P().includes('จำนวน 1 กระบอก (200 พัฟ)'),P());
// no plan
as('126748');T('noPlanStrip',!q('#screen .mcar')&&P().includes('ยาที่กำลังใช้งาน')&&P().includes('ยังไม่มีรายการยาจากแพทย์'),P());
// doctor adds three kinds with quantity; patient sees them on Today
click('[data-tab="doctor"]');h('go:plist');h('open','126748');h('editplan');
h('addmed');type('#pm-n0','Budesonide');type('#pm-u0','พ่น 1 ครั้ง เช้า-เย็น');type('#pm-q0','2 กระบอก');
h('addmed');type('#pm-n1','Salbutamol');type('#pm-u1','พ่นเมื่อมีอาการ');
h('addmed');sel('#pm-k2','o');type('#pm-n2','Montelukast');type('#pm-q2','10 เม็ด');
h('sendplan');T('sent',H().includes('Plan sent to the patient'),H());
click('[data-tab="personal"]');as('126748');cards=qa('#screen .mcar .mcard');
T('threeCards',cards.length===3&&txt(cards[0]).includes('Budesonide')&&txt(cards[0]).includes('จำนวน 2 กระบอก')&&txt(cards[1]).includes('Salbutamol')&&!txt(cards[1]).includes('จำนวน')&&txt(cards[2]).includes('ยาอื่น')&&txt(cards[2]).includes('จำนวน 10 เม็ด'),cards.map(txt).join(' | '));
p('meds');T('threeGroups',P().includes('ยาควบคุม ใช้ประจำ')&&P().includes('ยาบรรเทา ใช้เมื่อมีอาการ')&&P().includes('ยาอื่น')&&qa('#screen .mbig').length===3,P());
// quantity-only row rejected
click('[data-tab="doctor"]');h('editplan');h('addmed');type('#pm-q3','5');h('sendplan');T('qtyOnlyRejected',H().includes('Enter a drug name for every medicine row'),H());
// doctor summary shows quantity? plan summary lists drugs
h('go:record');T('summaryMeds',H().includes('Controller Budesonide พ่น 1 ครั้ง เช้า-เย็น')&&H().includes('Other Montelukast'),H());
return {total:n,failed:bad,errs,overflow:document.documentElement.scrollWidth>innerWidth};
})()

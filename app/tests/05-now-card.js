(async()=>{
const errs=[];window.addEventListener('error',e=>errs.push(e.message));
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const click=s=>{const e=q(s);if(!e)throw new Error('missing '+s+' || P: '+q('#screen').innerText.slice(0,200));if(e.disabled)throw new Error('disabled '+s);e.click();};
const type=(s,v)=>{const e=q(s);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));};
const check=s=>{const e=q(s);e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}));};
const P=()=>q('#screen').innerText.replace(/\n+/g,' / ');
const p=(a,v)=>click('.phone [data-a="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':''));
const bad=[];let n=0;const T=(name,cond,info)=>{n++;if(!cond)bad.push([name,String(info||'').slice(0,500)]);};
const as=c=>click('#rtable [data-t="asP"][data-v="'+c+'"]');
const now=()=>q('#screen .card .small')&&qa('#screen .card').find(e=>e.innerText.includes('ตอนนี้ต้องทำอะไร'));
const zoneTextHidden=()=>{const d=q('#screen details');return d&&!d.open;};
click('[data-tab="personal"]');
// green
as('651783');p('go:plan');let c=now();T('009 card',c&&c.className.includes('g')&&c.innerText.includes('ดีมาก ทำต่อแบบเดิม')&&c.innerText.includes('ใช้ยาควบคุมตามปกติ'),c&&c.innerText);
T('009 others hidden',zoneTextHidden()&&!P().includes('พ่นยาบรรเทาอาการ: Salbutamol'),P());
T('009 only one action block visible',qa('#screen .card.r,#screen .card.y').filter(e=>e.innerText.trim()).length===0);
p('go:results');c=now();T('009 results card',c&&c.innerText.includes('ดีมาก'),P());
// yellow first time
as('207946');p('go:plan');c=now();T('010 yellow',c&&c.className.includes('y')&&c.innerText.includes('ระวัง ทำตามนี้')&&c.innerText.includes('รอ 15 นาที')&&!!c.querySelector('[data-a="startwait"]'),c&&c.innerText);
p('startwait');T('010 timer',P().includes('พัก แล้วเป่าซ้ำ'),P());p('today');p('go:plan');T('010 timer back',!!now().querySelector('[data-a="towait"]'),now().innerText);
// escalation + callback
as('785120');p('go:plan');c=now();T('011 escalate',c.innerText.includes('ต่ำกว่าโซนเขียว 3 วันแล้ว')&&c.innerText.includes('ติดต่อคลินิกภายในวันนี้')&&c.innerText.includes('02-000-0000'),c.innerText);
click('.phone [data-a="callback"]');T('011 callback sent',now().innerText.includes('ส่งคำขอแล้ว')&&[...document.querySelectorAll('#db tr')].some(t=>t.innerText.includes('785120')&&t.innerText.includes('ขอให้ติดต่อกลับ')),now().innerText);
// red
as('439675');p('go:plan');c=now();T('012 red',c.className.includes('r')&&c.innerText.includes('ไปโรงพยาบาลทันที')&&c.innerText.includes('โทร 1669')&&!!c.querySelector('[data-a="going"]'),c.innerText);
p('going');T('012 going',P().includes('แสดงหน้านี้ให้เจ้าหน้าที่'),P());
// updates after a new result
as('651783');click('#tab-personal [data-t="zone"][data-v="r"]');p('measure','round');p('toblow');p('blow');p('blow');p('blow');p('toask');p('med','no');p('save');p('today');p('go:plan');c=now();T('009 now red',c.className.includes('r')&&c.innerText.includes('ไปโรงพยาบาลทันที'),c.innerText);
// stale day
as('207946');click('#tab-personal [data-t="next"]');p('go:plan');c=now();T('010 stale label',c.innerText.includes('วันนี้')||c.innerText.includes('วันที่'),c.innerText);
click('#tab-personal [data-t="next"]');click('#tab-personal [data-t="next"]');p('go:plan');c=now();T('010 old day',c.innerText.includes('วันนี้ยังไม่ได้เป่า')&&c.innerText.includes('วันที่ 4'),c.innerText);
// no result yet
click('#tab-personal [data-t="restart"]');p('athome');p('skiplink');p('sex','F');type('#p-birth','2540');type('#p-height','160');p('cond','โรคหืด');check('#p-consent');p('calc');p('tohow');p('toorder');p('start');p('go:plan');c=now();T('none',c.innerText.includes('ยังไม่มีผลที่บ้าน')&&!!c.querySelector('[data-a="measure"]')&&q('#screen details').open,P());
click('#tab-personal [data-t="zone"][data-v="g"]');p('measure','round');p('toblow');p('blow');p('blow');p('blow');p('toask');p('med','no');p('save');p('today');p('go:plan');T('first result',now().innerText.includes('ดีมาก')&&q('#screen details')&&!q('#screen details').open,now().innerText);
// child without reference
as('693015');check('#p-consent');p('calc');T('child',P().includes('แพทย์ต้องกำหนดค่าอ้างอิง'),P());
return {total:n,failed:bad,errs,overflow:document.documentElement.scrollWidth>innerWidth};
})()

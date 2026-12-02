(async()=>{
const errs=[];window.addEventListener('error',e=>errs.push(e.message));
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const click=s=>{const e=q(s);if(!e)throw new Error('missing '+s+' || H: '+(q('.imain:not(:empty)')||q('#nmain')).innerText.slice(0,150)+' || P: '+q('#screen').innerText.slice(0,150));if(e.disabled)throw new Error('disabled '+s);e.click();};
const type=(s,v)=>{const e=q(s);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));};
const check=s=>{const e=q(s);e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}));};
const txt=e=>e.innerText.replace(/\n+/g,' / ');
const H=()=>txt(q('.imain:not(:empty)')),P=()=>txt(q('#screen'));
const h=(a,v)=>click('.ipad [data-h="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':'')),p=(a,v)=>click('.phone [data-a="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':''));
const bad=[];let n=0;const T=(name,cond,info)=>{n++;if(!cond)bad.push([name,(info||'').slice(0,500)]);};
const rows=()=>qa('#rtable tr').slice(1);
const roster={};rows().forEach(r=>{const c=r.cells;roster[c[0].innerText.match(/\d{6}/)[0]]={last:txt(c[2])};});
T('count23',rows().length===23,String(rows().length));
const filt=qa('#rfil button').map(b=>b.innerText);
click('[data-t="rf"][data-v="r"]');const reds=rows().map(r=>r.cells[0].innerText.match(/\d{6}/)[0]);click('[data-t="rf"][data-v="all"]');
// hospital
click('[data-tab="nurse"]');T('waitChips',qa('.imain:not(:empty) [data-h="pick"]').length===6,H());
h('go:queue');const queue=H();const qf=qa('.imain:not(:empty) [data-h="qf"]').map(b=>b.innerText);
const qres={};for(const f of ['wait','g','y','r','n']){h('qf',f);qres[f]=qa('.imain:not(:empty) .alert').map(a=>a.innerText.match(/\d{6}/)[0]).sort().join(',');}
h('qf','wait');h('pick','730154');T('pickWait',H().includes('Confirm Patient Identity'),H());h('home');h('go:queue');T('filterKept',qa('.imain:not(:empty) [data-h="qf"][aria-pressed="true"]')[0].dataset.v==='wait');
click('[data-tab="doctor"]');const dh=H();h('go:plist');const pf=qa('.imain:not(:empty) [data-h="pfil"]').map(b=>b.innerText);
const pres={};for(const f of ['al','un','r','y','g','none']){h('pfil',f);pres[f]=qa('.imain:not(:empty) .alert').map(a=>a.innerText.match(/\d{6}/)[0]).sort().join(',');}
// every patient in both apps
const view={};
for(const code of Object.keys(roster)){
  click('#rtable [data-t="asN"][data-v="'+code+'"]');T('N '+code,!q('#tab-nurse').hidden&&H().includes('Patient Chart')&&H().includes(code)&&H().includes('Measure now'),H());
  click('#rtable [data-t="asD"][data-v="'+code+'"]');T('D '+code,!q('#tab-doctor').hidden&&H().includes('Patient Chart')&&H().includes(code)&&H().includes('home monitoring plan'),H());
  click('#rtable [data-t="asP"][data-v="'+code+'"]');T('P '+code,!q('#tab-personal').hidden&&P().length>30,P());view[code]=P();
}
const has=(c,...w)=>T('view '+c+' '+w.join('|'),w.every(x=>view[c].includes(x)),view[c]);
has('482913','ข้อมูลจากโรงพยาบาล');has('651783','วันที่ 6 จาก 14','ได้เวลารอบเย็น');has('207946','โซนเหลือง','วันที่ 4 จาก 14');has('785120','ต่ำกว่าเขียว 3 วันแล้ว','รอบเย็น');has('439675','วันนี้มีค่าโซนแดง','โซนแดง');has('968204','ต่ำกว่าเขียว 4 วันแล้ว');has('312857','คลินิกรับทราบแล้ว');has('574630','ข้อความจากแพทย์','คลินิกติดต่อแล้ว','โซนเขียว');has('840291','ครบ 7 วันแล้ว');has('126748','วันที่ 5 จาก 14');
// state kept when switching, new measurement stays with its owner
click('#rtable [data-t="asP"][data-v="651783"]');click('#tab-personal [data-t="zone"][data-v="r"]');p('measure','round');p('toblow');p('blow');p('blow');p('blow');p('toask');p('med','no');p('save');T('009red',P().includes('ไปโรงพยาบาลทันที'),P());
click('#rtable [data-t="asP"][data-v="126748"]');T('017isolated',!P().includes('โซนแดง'),P());p('go:plan');T('017default',P().includes('แผนเริ่มต้น'),P());
click('#rtable [data-t="asP"][data-v="651783"]');T('009kept',P().includes('โซนแดง')&&P().includes('วันที่ 6 จาก 14'),P());
T('rosterLive',txt(rows().find(r=>r.innerText.includes('651783')).cells[2]).includes('โซนแดง'));
// first-time linking with patient code and with link code
click('#tab-personal [data-t="restart"]');p('athome');type('#l-code','482913');p('dolink');T('linkByPatientCode',P().includes('Emma R.'),P());check('#p-consent');p('calc');p('tohow');p('toorder');p('start');T('001today',P().includes('วันที่ 1 จาก 14'),P());
click('#tab-personal [data-t="restart"]');p('athome');type('#l-code','651783');p('dolink');check('#p-consent');p('calc');p('tohow');p('toorder');p('start');T('009resume',P().includes('วันที่ 6 จาก 14'),P());
click('#tab-personal [data-t="restart"]');p('athome');type('#l-code','785120');p('dolink');T('linkByCode',P().includes('Chloe P.'),P());
click('#rtable [data-t="asP"][data-v="693015"]');check('#p-consent');p('calc');T('childNormal',P().includes('แพทย์ต้องกำหนดค่าอ้างอิง'),P());
// delete removes only that patient
click('#rtable [data-t="asP"][data-v="207946"]');p('go:plan');p('go:account');p('askdelete');p('dodelete');click('#rtable [data-t="asP"][data-v="785120"]');T('otherKept',P().includes('ต่ำกว่าเขียว 3 วันแล้ว'),P());
return {total:n,failed:bad,errs,reds,filt,qf,qres,pf,pres,dh:dh.slice(0,900),roster:Object.entries(roster).map(([k,v])=>k+' '+v.link+' '+v.last),overflow:document.documentElement.scrollWidth>innerWidth};
})()

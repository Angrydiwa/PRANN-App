(async()=>{
const errs=[];window.addEventListener('error',e=>errs.push(e.message));
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const click=s=>{const e=q(s);if(!e)throw new Error('missing '+s+' || H: '+(q('.imain:not(:empty)')||q('#nmain')).innerText.slice(0,150)+' || P: '+q('#screen').innerText.slice(0,150));if(e.disabled)throw new Error('disabled '+s);e.click();};
const txt=e=>e.innerText.replace(/\n+/g,' / ');
const H=()=>txt(q('.imain:not(:empty)')),P=()=>txt(q('#screen'));
const h=(a,v)=>click('.ipad [data-h="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':'')),p=(a,v)=>click('.phone [data-a="'+a+'"]'+(v!==undefined?'[data-v="'+v+'"]':''));
const bad=[];let n=0;const T=(name,cond,info)=>{n++;if(!cond)bad.push([name,String(info||'').slice(0,500)]);};
const as=c=>click('#rtable [data-t="asP"][data-v="'+c+'"]');
const st=()=>({on:qa('#screen .st.on').length,miss:qa('#screen .st.miss').length,now:qa('#screen .st.now').length,all:qa('#screen .st').length,rows:qa('#screen .pg .rn').map(e=>e.innerText).join(',')});
const measure=z=>{click('#tab-personal [data-t="zone"][data-v="'+z+'"]');p('measure','round');p('toblow');p('blow');p('blow');p('blow');p('toask');p('med','no');p('save');};
const names=qa('#rtable tr').slice(1).map(r=>r.cells[0].querySelector('b').innerText);
T('englishNames',names.length===23&&names.every(x=>/^[A-Z][a-z]+ [A-Z]\.$/.test(x))&&new Set(names).size===23,names);
T('noThaiSampleName',!document.body.innerText.includes('คนไข้ตัวอย่าง ก'));
const codes={};
const everyRow=label=>{const rows=qa('.imain:not(:empty) .alert');T(label,rows.length>0&&rows.every(a=>{const c=a.innerText.match(/\d{6}/);return c&&a.querySelector('.lc')&&a.querySelector('.lc b').innerText===c[0];}),H());return rows.length;};
click('[data-tab="nurse"]');T('stationRows',everyRow('stationCodes')===6);h('go:queue');T('queueRows',everyRow('queueCodes')===14);
h('open','265831');T('recordCode',q('.imain:not(:empty) .card.soft .lc b').innerText==='265831'&&!q('.imain:not(:empty) .linkcode')&&!q('.imain:not(:empty) [data-h="newlink"]'),H());
click('[data-tab="doctor"]');T('dRows',everyRow('doctorHomeCodes')===11,qa('.imain:not(:empty) .alert').length);h('go:plist');T('plRows',everyRow('listCodes')===23);
// stamps
as('651783');let s=st();T('009card',s.rows==='เช้า,เย็น'&&s.all===14&&s.on===11&&s.now===1&&s.miss===0,JSON.stringify(s));
measure('g');T('gotStamp',P().includes('ได้ 1 แต้ม')&&P().includes('สะสมแล้ว 12'),P());p('today');s=st();T('009after',s.on===12&&s.now===0&&qa('#screen .st.new').length===1,JSON.stringify(s));
click('#tab-personal [data-t="next"]');s=st();T('009next',s.on===12&&s.now===1,JSON.stringify(s));measure('r');T('noCheerRed',!P().includes('ได้ 1 แต้ม'),P());p('today');T('redStillStamped',st().on===13&&!!q('#screen .st.on i.r'));
as('207946');T('010',st().rows==='เช้า,เย็น'&&st().on===7,JSON.stringify(st()));
click('#tab-personal [data-t="next"]');click('#tab-personal [data-t="next"]');s=st();T('missed',s.miss===1&&s.on===7&&s.now===1,JSON.stringify(s));
p('measure','extra');p('toblow');p('blow');p('blow');p('blow');p('toask');p('med','no');p('save');T('extraNoStamp',!P().includes('ได้ 1 แต้ม'),P());p('today');T('extraNoStamp2',st().on===7,JSON.stringify(st()));
as('840291');s=st();T('finishCards',qa('#screen .pcard').length===1&&s.on===14&&P().includes('14 จาก 14'),JSON.stringify(s));
as('126748');p('go:today');
// seven-day pages
const fit={};for(const c of ['651783','207946','785120','439675','968204','312857','574630','126748']){as(c);const sc=q('#screen');fit[c]=sc.scrollHeight-sc.clientHeight;const box=sc.getBoundingClientRect();T('buttonsVisible '+c,qa('#screen .foot .btn').every(x=>{const r=x.getBoundingClientRect();return r.top>=box.top&&r.bottom<=box.bottom+1;}));T('cardNoSideScroll '+c,sc.scrollWidth<=sc.clientWidth&&q('#screen .pcard').scrollWidth<=q('#screen .pcard').clientWidth);}
return {total:n,failed:bad,errs,fit,overflow:document.documentElement.scrollWidth>innerWidth};
})()

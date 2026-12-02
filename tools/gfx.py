import os, subprocess, shutil
S=os.environ.get('PRAAN_WORK','/tmp/praan-work')  # work folder: needs img/ (character cutouts) and art/
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','graphics')
os.makedirs(OUT,exist_ok=True)
for _d in ('gfx','art'): os.makedirs(f'{S}/{_d}',exist_ok=True)
HEAD='''<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mali:wght@500;600;700&display=swap">
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:"Mali","Thonburi",sans-serif;color:#1F2F4A;overflow:hidden}
.n{width:1200px;height:600px;position:relative;overflow:hidden}
.ch{position:absolute;left:60px;bottom:14px;height:520px}
.bubble{position:absolute;left:446px;top:44px;width:706px;height:360px;background:#fff;border:9px solid #DCCDD0;border-radius:150px/120px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;padding:0 40px}
.bubble::before{content:"";position:absolute;left:-6px;bottom:22px;width:74px;height:74px;background:#fff;border-left:9px solid #DCCDD0;border-bottom:9px solid #DCCDD0;transform:skew(-24deg) rotate(-8deg)}
.bubble::after{content:"";position:absolute;left:12px;bottom:34px;width:90px;height:76px;background:#fff}
.bubble>*{position:relative;z-index:1}
.t1{font-size:54px;font-weight:700;line-height:1.35}
.t2{font-size:36px;font-weight:600}
.t3{font-size:30px;font-weight:500;color:#A0403F}
.tag{position:absolute;right:46px;bottom:-24px;background:#FDE9A8;border-radius:16px;padding:6px 30px;font-size:34px;font-weight:700;z-index:2}
.strip{position:absolute;left:446px;right:48px;bottom:30px;display:flex;align-items:center;gap:14px;background:#fff;border:3px solid #3F63A0;border-radius:26px;padding:14px 22px}
.strip b{font-size:26px;margin-right:auto;white-space:nowrap}
.d{width:62px;height:62px;border-radius:50%;border:3px solid #B9C8DD;display:grid;place-items:center;font-size:24px;color:#8A9BB5;background:#fff}
.d.on{border:0;background:url(../img/stamp.png) center/cover}
.d.now{border:6px solid #E8A800;color:#1F2F4A;background:#FFF6D5}
.d.miss{border:3px dashed #8A9BB5}
.card{width:1050px;height:var(--h,640px);background:#fff;border:4px solid #1F2F4A;border-radius:22px;position:relative;display:flex;flex-direction:column;padding:22px 30px}
.top{display:flex;align-items:center;gap:20px;height:150px}
.top img{height:146px;width:110px;object-fit:contain}
.title{flex:1;text-align:center}
.title h1{font-size:46px;font-weight:700;line-height:1.35}
.title h2{font-size:28px;font-weight:600;color:#3F63A0}
.line{display:flex;gap:24px;font-size:26px;padding:6px 20px 12px}
.line span{flex:1;border-bottom:3px dotted #8A9BB5}
.g{display:grid;gap:12px 10px;align-items:center;justify-items:center;flex:1;align-content:center}
.g .h{font-size:23px;font-weight:600;white-space:nowrap}
.c{width:var(--c,104px);height:var(--c,104px);border-radius:50%;border:4px solid #1F2F4A;display:grid;place-items:center;font-size:30px;color:#9AAAC0}
.c.on{border:0;background:url(../img/stamp.png) center/cover}
.c.miss{border:4px dashed #8A9BB5}
.foot{text-align:center;font-size:27px;font-weight:600;padding-top:8px}
</style>'''
def notif(bg,img,t1,t2,t3,tag,stripLabel,states):
    dots=''.join(f'<span class="d {s}">{"" if s=="on" else i+1}</span>' for i,s in enumerate(states))
    return f'<div class="n" style="background:{bg}"><img class="ch" src="../img/{img}.png"><div class="bubble"><div class="t1">{t1}</div><div class="t2">{t2}</div><div class="t3">{t3}</div><div class="tag">{tag}</div></div><div class="strip"><b>{stripLabel}</b>{dots}</div></div>'
N={
'notif-1-morning':('#EAF6FD','smile','ได้เวลาเป่ารอบเช้า','เป่าเครื่องวัด 3 ครั้ง','เป่าออกที่เครื่องวัด ไม่ใช่พ่นยา','กดเลย','บัตรแถวเช้า',['on','on','now','','','','']),
'notif-2-evening':('#F1EEFC','smile','ได้เวลาเป่ารอบเย็น','เป่าเครื่องวัด 3 ครั้ง','เป่าออกที่เครื่องวัด ไม่ใช่พ่นยา','กดเลย','บัตรแถวเย็น',['on','on','now','','','','']),
'notif-3-stamped':('#E6F6EE','happy','เย้! ได้อีก 1 แต้ม','บันทึกเรียบร้อยแล้ว','ทุกแต้มนับ ไม่ว่าค่าจะเท่าไร','ดูบัตร','บัตรแถวเช้า',['on','on','on','','','','']),
'notif-4-missed':('#F5EEFB','sad','พลาดไปไม่เป็นไรนะ','ไม่สบายหรือเปล่า รอบนี้ยังเก็บได้','ถ้าหอบหนัก โทร 1669','กดเลย','บัตรแถวเช้า',['on','on','miss','now','','','']),
'notif-5-card-done':('#FFF7DA','happy','จบบัตรอีกใบแล้ว!','บัตรใบใหม่รออยู่','ขอบคุณที่ช่วยเก็บข้อมูลให้หมอ','ดูบัตร','ครบ 7 วัน',['on']*7),
'notif-7-praise':('#E6F6EE','happy','เยี่ยมมาก!','3 ครั้งใกล้กัน','เป่าให้สุดแรงแบบนี้ทุกครั้งนะ','ดูบัตร','บัตรแถวเช้า',['on','on','on','','','','']),
'notif-8-nosymptom':('#EAF6FD','smile','สบายดี ก็ยังต้องเป่า','หลอดลมอาจเปลี่ยนได้โดยไม่รู้สึก','เป่าออกที่เครื่องวัด ไม่ใช่พ่นยา','กดเลย','บัตรแถวเช้า',['on','on','now','','','','']),
'notif-6-all-done':('#E6F6EE','happy','ถึงเส้นชัยแล้ว!','ไปพบหมอตามนัด','เอาเครื่องวัดไปด้วยนะ','ดูสรุป','ใบสุดท้าย',['on','on']),
}
def card(idx,total,d0,d1,stamps=None,total_days=30,h=640):
    n=d1-d0+1; size=104 if n==7 else 130
    cells='<span></span>'+''.join(f'<span class="h">วันที่ {d}</span>' for d in range(d0,d1+1))
    for s,name in enumerate(['เช้า','เย็น']):
        cells+=f'<span class="h">{name}</span>'
        for j in range(n):
            st=(stamps or {}).get((j,s),'')
            cells+=f'<span class="c {st}">{"–" if st=="miss" else ""}</span>'
    cols=f'80px repeat({n},{ "1fr" if n==7 else "200px"})'
    just='' if n==7 else 'justify-content:center;'
    last = idx==total
    foot=(f'{n*2} แต้ม ครบ {total_days} วัน แล้วไปหาหมอ' if last else f'{n*2} แต้ม ครบใบ · ทุกแต้มนับ ไม่ว่าค่าจะสูงหรือต่ำ')
    return f'<div class="card" style="--h:{h}px;--c:{size}px"><div class="top"><img src="../img/smile.png"><div class="title"><h1>บัตรสะสมแต้ม ลมหายใจ</h1><h2>ใบที่ {idx} จาก {total} · วันที่ {d0}–{d1}</h2></div><img src="../img/happy.png"></div><div class="line">ชื่อ<span></span>นัดหมอ<span></span></div><div class="g" style="grid-template-columns:{cols};{just}">{cells}</div><div class="foot">{foot}</div></div>'
def shot(name,body,w,h):
    p=f'{S}/gfx/{name}.html'; open(p,'w').write(HEAD+body)
    subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless=new','--disable-gpu',f'--user-data-dir={S}/chrome-prof','--allow-file-access-from-files','--hide-scrollbars','--virtual-time-budget=8000',f'--window-size={w},{h}',f'--screenshot={OUT}/{name}.png','file://'+p],capture_output=True,timeout=60)
for k,v in N.items(): shot(k,notif(*v),1200,600)
cards=[(i+1,5,i*7+1,min(i*7+7,30)) for i in range(5)]
for i,t,a,b in cards: shot(f'card-30days-{i}',card(i,t,a,b),1050,640)
ex={(j,s):'on' for j in range(7) for s in range(2) if j<4}; ex[(2,1)]='miss'
shot('card-example-filled',card(1,5,1,7,ex),1050,640)
sheet='<div style="width:1240px;height:1754px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px">'+''.join(f'<div style="width:525px;height:320px"><div style="transform:scale(.5);transform-origin:0 0">{card(i,t,a,b)}</div></div>' for i,t,a,b in cards)+'</div>'
two='<div style="width:1240px;height:1754px;background:#fff;display:grid;grid-template-columns:567px 567px;grid-auto-rows:346px;gap:24px;align-content:center;justify-content:center">'+''.join(f'<div style="width:567px;height:346px;overflow:hidden"><div style="transform:scale(.54);transform-origin:0 0;width:1050px">{card(i,t,a,b)}</div></div>' for i,t,a,b in cards)+'</div>'
shot('print-A4-30days',two,1240,1754)
# contact sheet for review
from PIL import Image, ImageDraw
names=list(N)+['card-example-filled','card-30days-5']
W,Hh=1260,5*330+10; cs=Image.new('RGB',(W,Hh),(120,130,140))
for i,n in enumerate(names):
    im=Image.open(f'{OUT}/{n}.png').convert('RGB'); im.thumbnail((610,320)); cs.paste(im,(10+(i%2)*630,10+(i//2)*330))
cs=cs.crop((0,0,W,((len(names)+1)//2)*330+10)); cs.save(f'{S}/art/contact.png')
print(sorted(os.listdir(OUT)))

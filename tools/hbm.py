import os, subprocess
S=os.environ.get('PRAAN_WORK',os.getcwd())
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','graphics','hbm-framework.png')
# (thai, english, colour, soft, core?, have, add, y, height)
ROWS=[
 ('อุปสรรคที่รับรู้','Perceived barriers','#C4452F','#FDE8E3',1,['ตั้งเวลาเอง','ผูกกับกิจวัตร','มีวันจบชัดเจน','บันทึกอัตโนมัติ (จำลอง)','ไม่ต้องคำนวณเอง','พลาดแล้วไม่เริ่มใหม่'],['ซ่อนข้อความบนหน้าล็อก','ให้ยืมเครื่อง'],214,160),
 ('ประโยชน์ที่รับรู้','Perceived benefits','#127A48','#E0F4E9',1,['บอกว่าหมอใช้ข้อมูลทำอะไร','นับถอยหลังวันนัด','รายงานส่งให้หมอ'],['บอกผลหลังพบหมอ'],382,118),
 ('ความมั่นใจในตัวเอง','Self-efficacy','#0A76A6','#DCF0F9',0,['วิดีโอสอนเป่า','พยาบาลตรวจการเป่า','โค้ชเมื่อค่าไม่นิ่ง','ชมเมื่อ 3 ครั้งใกล้กัน'],['ให้สาธิตย้อนกลับ'],508,118),
 ('สิ่งกระตุ้นให้ทำ','Cues to action','#9A6A00','#FFF1C7',0,['แจ้งเตือนพร้อมการ์ตูน','บัตรสะสมแต้ม 7 วัน*','คนในบ้านช่วยเตือน','พยาบาลทักวันที่ 3'],['หมอเปิดกราฟในวันนัด'],634,118),
 ('โอกาสเสี่ยงที่รับรู้','Perceived susceptibility','#5B3FA8','#EEE8FB',0,['หน้าอธิบายก่อนเริ่มใช้','ข้อความวันที่สบายดี','แจ้งเตือน "สบายดีก็ต้องเป่า"'],[],760,130),
 ('ความรุนแรงที่รับรู้','Perceived severity','#4A5A63','#E9EFF2',0,['หน้าฉุกเฉิน 1669 (เพื่อความปลอดภัย)'],[],898,84),
]
h=['''<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mali:wght@600;700&family=Sarabun:wght@500;600;700&display=swap">
<style>*{box-sizing:border-box;margin:0;padding:0}body{width:1920px;height:1080px;overflow:hidden;background:#F4FAFD;color:#12303F;font-family:"Sarabun","Thonburi",sans-serif;position:relative}
.a{position:absolute}
h1{font-family:"Mali","Thonburi",sans-serif;font-size:52px;line-height:1.35}
.sub{font-size:26px;color:#46636F}
.col{font-weight:700;font-size:23px;color:#46636F}
.row{position:absolute;left:36px;width:1420px;background:#fff;border-radius:20px;border:2px solid #D3E4ED;display:flex}
.row.core{border-width:5px}
.name{width:330px;border-radius:15px 0 0 15px;display:flex;flex-direction:column;justify-content:center;padding:0 22px}
.name b{font-family:"Mali","Thonburi",sans-serif;font-size:29px;line-height:1.35}
.name span{font-size:19px;font-weight:600}
.badge{align-self:flex-start;margin-top:4px;color:#fff;border-radius:999px;font-size:17px!important;padding:0 14px;line-height:1.7}
.have,.add{display:flex;flex-wrap:wrap;align-content:center;gap:8px 10px;padding:4px 16px}
.have{width:700px}
.add{flex:1;border-left:3px dashed #D3E4ED}
.c{font-size:22px;font-weight:600;border-radius:999px;padding:3px 16px;line-height:1.55;white-space:nowrap;border:2px solid transparent}
.n{border:2.5px dashed #D9822B;background:#FFF7EE;color:#7A4200}
.name,.have{flex-shrink:0}.add{min-width:0}.c.n{white-space:normal;text-align:center}
.none{font-size:21px;color:#7C929D;font-weight:600}
.out{position:absolute;left:1536px;top:214px;width:348px;height:768px;background:#fff;border:6px solid #0A76A6;border-radius:30px;display:flex;flex-direction:column;align-items:center;text-align:center;padding:24px 22px;gap:12px}
.out img{height:240px}
.out h2{font-family:"Mali","Thonburi",sans-serif;font-size:38px;line-height:1.4}
.m{width:100%;border-radius:18px;padding:12px 10px;font-size:23px;font-weight:600;line-height:1.5}
.m b{display:block;font-size:19px}
</style>
<img class="a" src="img/smile.png" style="left:40px;top:12px;height:152px">
<div class="a" style="left:170px;top:26px"><h1>บัตรสะสมแต้มลมหายใจ × Health Belief Model</h1><div class="sub">แอปของเราช่วยให้ผู้ป่วยบันทึก peak flow ครบตามที่หมอสั่งได้อย่างไร</div></div>
<div class="a col" style="left:58px;top:174px">องค์ประกอบ HBM</div>
<div class="a col" style="left:386px;top:174px">● มีในต้นแบบแล้ว</div>
<div class="a col" style="left:1086px;top:174px;color:#9A5300">＋ เสนอเพิ่ม (ยังไม่มี)</div>
<div class="a col" style="left:1646px;top:174px">พฤติกรรมเป้าหมาย</div>''']
svg=['<svg class="a" style="left:0;top:0" width="1920" height="1080"><defs><marker id="h" markerWidth="16" markerHeight="16" refX="11" refY="8" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 1 L14 8 L0 15 Z" fill="#46636F"/></marker></defs>']
for i,(th,en,col,soft,core,have,add,y,hh) in enumerate(ROWS):
    badge=f'<span class="badge" style="background:{col}">แกนหลัก</span>' if core else ''
    hv=''.join(f'<span class="c" style="background:{soft};color:#12303F">{x}</span>' for x in have) or '<span class="none">ยังแทบไม่มี</span>'
    ad=''.join(f'<span class="c n">{x}</span>' for x in add) or ('<span class="none">ตั้งใจไม่ใช้ขู่ให้ทำ</span>' if en=='Perceived severity' else '<span class="none">ติดตามผลตอนทดสอบ</span>')
    bc=col if core else '#D3E4ED'
    h.append(f'<div class="row{" core" if core else ""}" style="top:{y}px;height:{hh}px;border-color:{bc}"><div class="name" style="background:{soft};color:{col}"><b>{th}</b><span>{en}</span>{badge}</div><div class="have">{hv}</div><div class="add">{ad}</div></div>')
    cy=y+hh/2; ty=330+i*108
    svg.append(f'<path d="M1458 {cy} C1500 {cy} 1490 {ty} 1528 {ty}" fill="none" stroke="{col if core else "#46636F"}" stroke-width="{7 if core else 3}" marker-end="url(#h)"/>')
svg.append('</svg>')
h.append(''.join(svg))
h.append('''<div class="out"><img src="img/happy.png"><h2>บันทึก PEF<br>ครบตาม<br>ที่หมอสั่ง</h2>
<div class="m" style="background:#DCF0F9"><b>ผลหลัก</b>ร้อยละของรอบ<br>ที่บันทึกจากเครื่อง</div>
<div class="m" style="background:#E9EFF2"><b>ผลรอง</b>คะแนน HBM<br>ก่อนและหลัง</div></div>
<div class="a" style="left:40px;top:1000px;width:1840px;font-size:20px;line-height:1.6;color:#46636F">* บัตรสะสมแต้มไม่ใช่องค์ประกอบของ HBM โดยตรง ควรเสริมกรอบ COM-B หรือการเสริมแรง<br>"แกนหลัก" อ้าง Carpenter 2010 (วิเคราะห์อภิมาน 18 งานด้านพฤติกรรมสุขภาพทั่วไป ไม่เฉพาะโรคหืด) ส่วนลำดับแถวที่ 3–6 เป็นการจัดของทีม · ฟีเจอร์ยังไม่ได้ทดสอบกับผู้ป่วย</div>''')
p=f'{S}/hbm.html'; open(p,'w').write(''.join(h))
subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless=new','--disable-gpu',f'--user-data-dir={S}/chrome-prof','--allow-file-access-from-files','--hide-scrollbars','--force-device-scale-factor=2','--virtual-time-budget=9000','--window-size=1920,1080',f'--screenshot={OUT}','file://'+p],capture_output=True,timeout=90,check=True)
from PIL import Image
im=Image.open(OUT); print(im.size); im.convert('RGB').resize((1920,1080)).save(f'{S}/art/hbm_view.png')

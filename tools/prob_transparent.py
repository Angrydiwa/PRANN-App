import os, subprocess
S=os.environ.get('PRAAN_WORK',os.getcwd())
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','graphics','problem-infographic-transparent.png')
STATS=[('9%','ความร่วมมือในการวัด PEF<br>ต่ำสุดที่มีรายงาน<sup>1</sup>'),
 ('60%','บันทึก PEF ที่แต่งขึ้น<br>สูงสุดที่มีรายงาน<sup>1</sup>'),
 ('28%','ยังเป่าทุกวันที่ 6 เดือน<br>แม้ใช้เครื่องคู่กับแอป<sup>2</sup>'),
 ('ส่วนน้อย','ผู้ป่วยหืดไทยที่<br>เคยเป่า peak flow<sup>3</sup>')]
CORE=[('อุปสรรคที่รับรู้','Perceived barriers','#C4452F','#FDE8E3','ยุ่ง เสียเวลา ไว้ค่อยเป่า',
   ['วันละ 2 รอบ รบกวนกิจวัตร และต้องออกแรงเต็มที่','คำนวณเทียบค่าดีที่สุดของตัวเองไม่เป็น','มีค่าเครื่อง และไม่สะดวกเมื่ออยู่นอกบ้าน']),
 ('ประโยชน์ที่รับรู้ต่ำ','Low perceived benefits','#127A48','#E0F4E9','สังเกตอาการเอาก็รู้ ต่างกันตรงไหน',
   ['สงสัยว่าตัวเลขบอกอะไรมากกว่าอาการ','ผู้ใหญ่: แผนตามอาการได้ผลใกล้เคียงแผนตาม PEF<sup>4</sup>','ถ้าเชื่อว่ารู้ตัวทัน ก็ยิ่งเห็นว่าไม่จำเป็น'])]
REST=[('ความมั่นใจต่ำ','Self-efficacy','#0A76A6','#DCF0F9','เป่าถูกหรือเปล่า ค่าแกว่งจัง',['ไม่ได้ฝึกแบบลงมือจริง','แปลโซนสีไม่เป็น','ค่าผิดพลาด หงุดหงิด เลิก']),
 ('ขาดสิ่งกระตุ้น','Cues to action','#9A6A00','#FFF1C7','หมอไม่ได้ขอดู คงไม่สำคัญ',['ไม่มีแผนปฏิบัติการที่เป็นลายลักษณ์อักษร','ไม่มีตัวเตือน','วันนัดไม่มีใครถามถึงบันทึก']),
 ('ไม่คิดว่าตัวเองเสี่ยง','Perceived susceptibility','#5B3FA8','#EEE8FB','สบายดีมาตั้งนาน ไม่กำเริบหรอก',['มีช่วงไม่มีอาการยาว','หืดไม่รุนแรงหรือเพิ่งวินิจฉัย','บางคนหลอดลมตีบโดยไม่รู้สึก']),
 ('ความรุนแรงไม่พอคงนิสัย','Perceived severity','#4A5A63','#E9EFF2','กลัวตอนหอบ พอหายก็ลืม',['ความกลัวกระตุ้นการกระทำเฉพาะหน้า','เช่น รีบพ่นยาตอนกำเริบ','ไม่ช่วยให้ทำซ้ำทุกวันได้นาน'])]
def li(x): return ''.join(f'<li>{i}</li>' for i in x)
h=['''<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mali:wght@600;700&family=Sarabun:wght@500;600;700&display=swap">
<style>*{box-sizing:border-box;margin:0;padding:0}body{width:1920px;height:1080px;overflow:hidden;background:transparent;color:#12303F;font-family:"Sarabun","Thonburi",sans-serif;position:relative}
.a{position:absolute}sup{font-size:.55em}
h1,h3,.q,.s b{font-family:"Mali","Thonburi",sans-serif}
h1{font-size:60px;line-height:1.3}.sub{font-size:25px;color:#46636F;font-weight:600}
.s{position:absolute;top:166px;width:453px;height:122px;background:#fff;border:3px solid #E7B9B0;border-radius:20px;display:flex;align-items:center;gap:16px;padding:0 20px}
.s b{font-size:54px;color:#B3382A;white-space:nowrap;line-height:1.4}.s span{font-size:21px;font-weight:600;line-height:1.45}
.k{position:absolute;background:#fff;border-radius:22px;overflow:hidden;border:2px solid #D3E4ED}
.k.core{border-width:5px}
.hd{display:flex;align-items:baseline;gap:12px;padding:6px 22px;flex-wrap:wrap}
.hd h3{font-size:30px;line-height:1.5}.hd span{font-size:18px;font-weight:700}
.q{margin:10px 18px 4px;border-radius:30px;background:#fff;border:4px solid #DCCDD0;text-align:center;font-weight:700;padding:6px 14px;line-height:1.55}
ul{list-style:disc;padding:4px 22px 0 44px;font-weight:600;line-height:1.5}li{margin-bottom:3px}
.core .q{font-size:31px}.core ul{font-size:24px}
.small .q{font-size:23px}.small ul{font-size:20.5px;padding-left:40px;padding-right:14px}
.small .hd{padding:6px 18px;gap:0;display:block}.small .hd h3{font-size:25px}
.tag{margin-left:auto;color:#fff;border-radius:999px;padding:0 14px;font-size:18px!important;line-height:1.8}
</style>
<img class="a" src="img/sad.png" style="left:40px;top:8px;height:150px">
<div class="a" style="left:168px;top:14px;background:rgba(255,255,255,.94);border-radius:20px;padding:6px 18px 8px"><h1>ได้เครื่องแล้ว ทำไมไม่เป่าต่อ?</h1><div class="sub">ปัญหาการไม่ใช้ peak flow meter หลังวินิจฉัยโรคหืด มองผ่าน Health Belief Model</div></div>''']
for i,(n,t) in enumerate(STATS): h.append(f'<div class="s" style="left:{36+i*465}px"><b style="font-size:{54 if i<3 else 40}px">{n}</b><span>{t}</span></div>')
for i,(th,en,c,soft,q,items) in enumerate(CORE):
    h.append(f'<div class="k core" style="left:{36+i*930}px;top:306px;width:918px;height:300px;border-color:{c}"><div class="hd" style="background:{soft};color:{c}"><h3>{th}</h3><span>{en}</span><span class="tag" style="background:{c}">แกนหลัก<sup>5</sup></span></div><div class="q">“{q}”</div><ul>{li(items)}</ul></div>')
for i,(th,en,c,soft,q,items) in enumerate(REST):
    h.append(f'<div class="k small" style="left:{36+i*465}px;top:622px;width:453px;height:306px"><div class="hd" style="background:{soft};color:{c}"><h3>{th}</h3><span>{en}</span></div><div class="q">“{q}”</div><ul>{li(items)}</ul></div>')
h.append('''<div class="a" style="left:36px;top:942px;width:1848px;height:56px;border-radius:16px;background:#12303F;color:#fff;text-align:center;font-family:Mali,Thonburi,sans-serif;font-weight:700;font-size:28px;line-height:56px">โจทย์: จะทำให้การบันทึกตามที่หมอสั่ง ง่ายพอ เห็นประโยชน์ และมีคนรับข้อมูล ได้อย่างไร</div>
<div class="a" style="left:36px;top:1004px;width:1848px;background:#fff;border-radius:12px;padding:2px 10px;font-size:15.5px;line-height:1.55;color:#46636F;font-weight:500">คำพูดในกรอบเป็นตัวอย่างที่เรียบเรียงขึ้น ไม่ใช่คำพูดผู้ป่วยจริง · กลไกในการ์ดสรุปจากการทบทวนวรรณกรรมเบื้องต้น ยังไม่ใช่ systematic review<br>
1) อ้างต่อใน Antalffy T, et al. npj Prim Care Respir Med 2020;30:19 &nbsp;2) งานเดียวกัน ผู้ใช้ในสหราชอาณาจักร 399 คน แอปมีระบบเตือนและรางวัลให้เลือกใช้ ไม่มีกลุ่มเปรียบเทียบ &nbsp;3) Boonsawat W, et al. Respirology 2004;9:373-8<br>
4) Cochrane CD004107 &nbsp;5) Carpenter CJ. Health Commun 2010;25:661-9 (พฤติกรรมสุขภาพทั่วไป ไม่เฉพาะโรคหืด) ส่วนการ์ดแถวล่างไม่ได้เรียงตามน้ำหนักหลักฐาน</div>''')
p=f'{S}/prob_t.html'; open(p,'w').write(''.join(h))
subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless=new','--disable-gpu',f'--user-data-dir={S}/chrome-prof','--allow-file-access-from-files','--hide-scrollbars','--default-background-color=00000000','--force-device-scale-factor=2','--virtual-time-budget=9000','--window-size=1920,1080',f'--screenshot={OUT}','file://'+p],capture_output=True,timeout=90,check=True)
from PIL import Image
im=Image.open(OUT); print(im.size); bb=im.getchannel('A').getbbox(); im=im.crop(bb); im.save(OUT); print('trim',im.size,im.mode,im.getpixel((0,0)))
bg=Image.new('RGBA',im.size,(120,200,190,255)); bg.alpha_composite(im); bg.convert('RGB').resize((im.width//2,im.height//2)).save(f'{S}/art/prob_view.png')

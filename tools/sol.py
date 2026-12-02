import os, subprocess
S=os.environ.get('PRAAN_WORK',os.getcwd())
G=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','graphics')
CHROME='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
def shot(name,html,w,h,scale,out):
    p=f'{S}/{name}.html'; open(p,'w').write(html)
    subprocess.run([CHROME,'--headless=new','--disable-gpu',f'--user-data-dir={S}/chrome-prof','--allow-file-access-from-files','--hide-scrollbars','--default-background-color=00000000',f'--force-device-scale-factor={scale}','--virtual-time-budget=9000',f'--window-size={w},{h}',f'--screenshot={out}','file://'+p],capture_output=True,timeout=90,check=True)
CORE=[('ลดอุปสรรค','Perceived barriers','#C4452F','#FDE8E3','ยุ่ง เสียเวลา ไว้ค่อยเป่า',['ตั้งเวลาเองได้ และผูกกับกิจวัตร','บันทึกค่าจากเครื่องอัตโนมัติ ไม่ต้องคำนวณ','มีวันจบชัดเจน พลาดแล้วไม่เริ่มนับใหม่']),
 ('ทำให้เห็นประโยชน์','Perceived benefits','#127A48','#E0F4E9','สังเกตอาการเอาก็รู้',['บอกชัดว่าหมอใช้ข้อมูลตัดสินอะไร','นับถอยหลังถึงวันนัด','ส่งรายงานให้หมอดูแนวโน้ม'])]
REST=[('เพิ่มความมั่นใจ','Self-efficacy','#0A76A6','#DCF0F9','เป่าถูกหรือเปล่า',['วิดีโอสอนและพยาบาลตรวจการเป่า','แนะนำทันทีเมื่อค่าไม่นิ่ง','ชมเมื่อ 3 ครั้งใกล้กัน']),
 ('กระตุ้นให้ทำ','Cues to action','#9A6A00','#FFF1C7','ลืม ไม่มีใครถาม',['แจ้งเตือนพร้อมตัวการ์ตูน','บัตรสะสมแต้มทีละ 7 วัน','คนในบ้านและพยาบาลช่วยเตือน']),
 ('รู้ว่ายังต้องดูแล','Perceived susceptibility','#5B3FA8','#EEE8FB','สบายดีมาตั้งนาน',['หน้าอธิบาย "สบายดี ก็ยังต้องวัด"','ข้อความในวันที่ไม่มีอาการ','เตือนว่าอาจเปลี่ยนโดยไม่รู้สึก']),
 ('ปลอดภัยและทำต่อได้','Perceived severity','#4A5A63','#E9EFF2','พอหายก็ลืม',['ถามอาการหนักก่อนเป่าทุกครั้ง','ปุ่มหอบหนัก แนะนำโทร 1669','ใช้แต้มและคำชมแทนการขู่'])]
def li(x): return ''.join(f'<li>{i}</li>' for i in x)
css='''<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mali:wght@600;700&family=Sarabun:wght@500;600;700&display=swap">
<style>*{box-sizing:border-box;margin:0;padding:0}html,body{background:transparent}body{width:1848px;height:1080px;overflow:hidden;color:#12303F;font-family:"Sarabun","Thonburi",sans-serif;position:relative}
.a{position:absolute}h1,h3,.q,.goal{font-family:"Mali","Thonburi",sans-serif}
.k{position:absolute;background:#fff;border-radius:24px;overflow:hidden;border:2px solid #D3E4ED}.k.core{border-width:5px}
.hd{padding:6px 22px}.hd h3{line-height:1.5}.hd span{font-weight:700}
.q{display:inline-block;margin:12px 18px 0;border-radius:999px;background:#F1F4F6;color:#5C7380;font-weight:600;padding:2px 18px;line-height:1.7}
.go{display:block;margin:6px 22px 0;font-weight:700;line-height:1.6}
ul{list-style:none;padding:2px 20px 0 22px;font-weight:600}li{position:relative;padding-left:38px;line-height:1.45}
li::before{content:"✓";position:absolute;left:0;top:0;font-weight:700;color:var(--c)}
.core .hd{display:flex;align-items:baseline;gap:14px}.core h3{font-size:40px}.core .hd span{font-size:22px}.core .q{font-size:27px}.core .go{font-size:25px}.core li{font-size:32px;margin-bottom:8px}
.small h3{font-size:30px}.small .hd span{font-size:18px;display:block;line-height:1.3}.small .hd{padding:6px 18px 8px}.small .q{font-size:21px;margin-left:14px}.small .go{font-size:20px;margin-left:18px}.small ul{padding:2px 12px 0 16px}.small li{font-size:24px;margin-bottom:10px;padding-left:28px}
</style>'''
h=[css,'''<img class="a" src="img/happy.png" style="left:6px;top:2px;height:158px">
<div class="a" style="left:150px;top:12px;background:rgba(255,255,255,.95);border-radius:22px;padding:6px 24px 10px"><h1 style="font-size:60px;line-height:1.35">แอปของเราช่วยแก้ยังไง?</h1><div style="font-size:26px;color:#46636F;font-weight:600">บัตรสะสมแต้มลมหายใจ ออกแบบตาม Health Belief Model ครบ 6 ด้าน</div></div>''']
for i,(th,en,c,soft,q,items) in enumerate(CORE):
    h.append(f'<div class="k core" style="left:{i*930}px;top:172px;width:918px;height:372px;border-color:{c};--c:{c}"><div class="hd" style="background:{soft};color:{c}"><h3>{th}</h3><span>{en}</span></div><div class="q">“{q}”</div><span class="go" style="color:{c}">แอปช่วยด้วย ↓</span><ul>{li(items)}</ul></div>')
for i,(th,en,c,soft,q,items) in enumerate(REST):
    h.append(f'<div class="k small" style="left:{i*465}px;top:560px;width:453px;height:396px;--c:{c}"><div class="hd" style="background:{soft};color:{c}"><h3>{th}</h3><span>{en}</span></div><div class="q">“{q}”</div><span class="go" style="color:{c}">แอปช่วยด้วย ↓</span><ul>{li(items)}</ul></div>')
h.append('<div class="a goal" style="left:0;top:972px;width:1848px;height:72px;border-radius:18px;background:#12303F;color:#fff;display:flex;align-items:center;justify-content:center;gap:18px;font-weight:700;font-size:34px">'+'<img src="img/stamp.png" style="height:52px">'+'เป้าหมาย: บันทึก peak flow ครบตามที่หมอสั่ง'+'<img src="img/stamp.png" style="height:52px"></div>')
h.append('<div class="a" style="right:0;top:1048px;background:#fff;border-radius:10px;padding:0 12px;font-size:19px;line-height:30px;color:#46636F;font-weight:600">ฟีเจอร์จากแอปต้นแบบ</div>')
shot('sol',''.join(h),1848,1080,2,f'{G}/solution-infographic.png')
bg='''<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:transparent}svg{display:block}</style><svg width="1920" height="1080" viewBox="0 0 1920 1080"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cdffd8"/><stop offset="1" stop-color="#94b9ff"/></linearGradient></defs><rect width="1920" height="1080" fill="#fff"/><circle cx="1382" cy="493.4" r="826.3" fill="url(#g)"/><circle cx="170" cy="1085" r="215" fill="none" stroke="#1800ad" stroke-width="96"/></svg>'''
shot('solbg',bg,1920,1080,1,f'{G}/solution-slide-background.png')
from PIL import Image
a=Image.open(f'{G}/solution-infographic.png'); b=Image.open(f'{G}/solution-slide-background.png').convert('RGBA'); print(a.size,a.mode,a.getpixel((5,1070)),b.size)
b.alpha_composite(a.resize((1262,737),Image.LANCZOS),(555,290)); b.convert('RGB').resize((1280,720)).save(f'{S}/art/sol_view.png')

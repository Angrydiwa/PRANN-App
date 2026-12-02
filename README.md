# PRAAN / PAOO project

เริ่มจากไฟล์นี้ทุกครั้งที่ทำงานเรื่อง PRAAN หรือ PAOO (updated 2026-12-02)

**คืออะไร:** PRAAN คือเครื่องวัด peak flow แบบดิจิทัล (ตัวเครื่อง) ส่วน **PAOO** คือแอปที่ทีมออกแบบเพื่อให้ใช้เครื่องนี้ได้ง่ายขึ้น มี 3 แอปใช้ฐานข้อมูลเดียวกัน: **Nurse** (iPad ที่สถานีวัด), **Doctor** (แพทย์ ตั้งแผนและรับแจ้งเตือน), **Personal** (มือถือผู้ป่วย) มาสคอตคือ น้องเป่า ตอนนี้เป็นต้นแบบหน้าเว็บ ยังไม่มีเซิร์ฟเวอร์จริง

## อะไรอยู่ที่ไหน

| โฟลเดอร์ | ข้างใน |
|---|---|
| `app/` | ต้นแบบปัจจุบัน `paoo-two-apps.html` (+ `img/`, `g/` รูปที่ใช้) · ต้นแบบเก่า `praan-stamp-card.html` · `tests/` ชุดทดสอบอัตโนมัติ (ดู `tests/README.md`) |
| `design/` | [[PRAAN/design/2026-11-30_paoo-design-spec]] (ไฟล์ออกแบบหลัก อังกฤษ) · [[PRAAN/design/2026-11-30_paoo-real-app-roadmap]] (แผนทำแอปจริง) · [[PRAAN/design/2026-11-30_paoo-system-status]] (ของจริง/จำลอง) · [[PRAAN/design/2026-11-29_praan-app-user-flow]] |
| `research/` | [[PRAAN/research/2026-11-30_praan-order-settings-sources]] · [[PRAAN/research/2026-11-29_praan-problem-numbers-sources]] · [[PRAAN/research/2026-11-29_praan-hbm-mapping]] |
| `graphics/` | รูปทั้งหมด: บัตรสะสมแต้ม, การแจ้งเตือน, อินโฟกราฟิก, `characters/` น้องเป่า, `greetings/` ภาพทักทายเช้า-เย็น |
| `tools/` | สคริปต์ Python ที่สร้างรูป (`gfx.py` ฯลฯ) และ `peffit.py` ที่ปรับสมการค่าปกติให้เข้ากับตาราง |
| `archive/` | [[PRAAN/archive/2026-11-30_paoo-design-spec-v1-single-app]] (แบบเดิมแอปเดียว คำสั่ง A–I, deprecated) |

อ้างอิงทางการแพทย์ที่ยังอยู่ในส่วนวิชา: [[medicine/213/overview/clinical-imaging/asthma-home-peak-flow-monitoring]] (ไม่ย้าย เพราะเป็นหน้าสรุปของ MD-213)

## ลิงก์ที่ใช้งานอยู่

- ต้นแบบปัจจุบัน (artifact): https://claude.ai/artifact/MfhnuAGp7kqw4c4j6qjvaf (แชร์แบบ anyone with the link)
- ต้นแบบเก่า (แอปเดียว): https://claude.ai/artifact/4NamAhqgAZ5iHsaG548oaK
- เว็บสรุปปัญหา PRAAN: https://claude.ai/artifact/7pGbaHRYrwhfpxzoBd1uZk · แผนผัง App Flow: https://claude.ai/artifact/3DStV6bhR5WH6285jbLT6y
- สไลด์ของผู้ใช้ใน Canva: design `DAHcT6CAzuo` (PAOO Presentation)
- โครงโปรเจกต์สำหรับ GitHub: `~/Developer/paoo-app` (อยู่นอก iCloud ตามเจตนา ยังไม่ได้ขึ้น GitHub และสะท้อนดีไซน์เก่า)
- ไฟล์ต้นทางในเครื่อง: `~/Downloads/GINA 2026.pdf`, `~/Downloads/Thai Asthma Guideline 2564.pdf`, `~/Downloads/PRAAN.pdf`

## กติกาการทำงาน

1. แก้ต้นแบบที่ `app/paoo-two-apps.html` แล้วเผยแพร่ที่ลิงก์เดิม: Artifact `publish` ด้วย `url` ของ artifact, `file_path` ไฟล์นี้, `root` = `PRAAN/app` ถ้าเพิ่มรูปใหม่ต้องใส่ในรายการ `files`
2. **ทุกครั้งที่แก้ต้นแบบ ให้อัปเดต** [[PRAAN/design/2026-11-30_paoo-design-spec]] ในรอบเดียวกัน (เพิ่มบรรทัดใน change log) พร้อม `log.md` และ `index.md`
3. รัน `app/tests/` ก่อนเผยแพร่
4. แอป Nurse และ Doctor เป็นอังกฤษ (ยกเว้นหน้าคัดกรอง 3 สีของพยาบาลเป็นไทย) แอป Personal เป็นไทย ธีมสว่างเท่านั้น ไม่ทำ dark mode ใช้คำว่า "แต้ม" ไม่ใช้ "ดวง"
5. ข้อมูลทุกอย่างในต้นแบบเป็นข้อมูลสมมติ ห้ามใส่ข้อมูลผู้ป่วยจริง

## ยังรอ

- ข้อความจริงของหน้าเหลืองและแดงในหน้าคัดกรองของแอปพยาบาล (ตอนนี้เป็นข้อความชั่วคราว)
- แพทย์ยืนยันค่าที่เป็นของทีม (เกณฑ์ 80/60, ต่ำกว่าเขียว 3 วัน, รอ 15 นาที, ข้อความ action plan, ขั้นตอนพ่นยา)
- คำถามค้างทั้งหมดอยู่ใน design spec หัวข้อ "Open questions" และ roadmap
- ไฟล์รูปตัวการ์ตูนต้นฉบับของหน้าคัดกรอง (ตอนนี้ใช้ตัววาดแทน)
# PRANN-App

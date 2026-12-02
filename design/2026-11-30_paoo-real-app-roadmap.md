---
title: "PAOO: จากต้นแบบสู่แอปจริงบน App Store และ Google Play"
type: synthesis
tags: [PAOO, PRAAN, roadmap, github, app-store, google-play, PDPA]
created: 2026-11-30
updated: 2026-11-30
sources: [PAOO prototype v9, PRAAN slides, official Apple and Google pages]
related: [PRAAN/design/2026-11-30_paoo-system-status, PRAAN/design/2026-11-29_praan-app-user-flow, PRAAN/research/2026-11-30_praan-order-settings-sources]
---

# PAOO: แผนทำแอปจริง

ต้นแบบปัจจุบันเป็นหน้าเว็บหน้าเดียว ไม่มี login เซิร์ฟเวอร์ หรือฐานข้อมูล ([[PRAAN/design/2026-11-30_paoo-system-status]])

## 1. เรื่องที่ต้องเคลียร์ก่อนเขียนโค้ดจริง

### พบใหม่: มีแอป PRAAN เดิมอยู่แล้ว
สไลด์ PRAAN หน้า 6 ระบุว่าโหมด Bluetooth (BLE 4.0) ทำงานกับแอปบน iOS และ Android แล้ว หน้า 9–10 เป็นภาพแอป "Designed for Hospital Use" มี login, HN, เชื่อม Bluetooth, เป่า 3 รอบ, อาการ, ผลและประวัติ
ยังไม่ทราบว่าแอปนี้ใช้งานจริงหรือเผยแพร่ที่ใด

### คำถามถามอาจารย์ / ทีมพัฒนาเครื่อง
1. ขอ source code ของแอปเดิมได้ไหม จะต่อยอดหรือทำใหม่
2. ขอเอกสารโปรโตคอล Bluetooth (service UUID, characteristic, รูปแบบข้อมูล) และเครื่องทดสอบ
3. มีเซิร์ฟเวอร์หรือฐานข้อมูลเดิมไหม
4. ใครเป็นเจ้าของแอป โค้ด ชื่อ PAOO และภาพ (ตกลงเป็นลายลักษณ์อักษร)
5. จะเผยแพร่ในบัญชีของนิติบุคคลใด (คณะ / มหาวิทยาลัย / โรงพยาบาล / บริษัท) และมีบัญชีเดิมไหม
6. ข้อมูลผู้ป่วยต้องเก็บที่ไหน ฝ่าย IT โรงพยาบาลอนุญาต cloud ไหม
7. ใครอ่านผลที่ส่งเข้ามา ภายในเวลาเท่าไร
8. แอปเข้าข่ายเครื่องมือแพทย์ (SaMD) ของ อย. ไหม
9. ต้องขอจริยธรรมการวิจัยเมื่อใด
10. หลักฐานความแม่นยำของเครื่อง: บทความ F1000Research 13-782 ผลค้นพบสถานะเวอร์ชัน 1 เป็น peer review "not approved" ให้เช็คสถานะล่าสุด

## 2. ข้อกำหนด Store (อ่านหน้าทางการ 2026-11-30)

| เรื่อง | Apple | Google |
|---|---|---|
| ผู้ส่งแอปสุขภาพ | นิติบุคคลที่ให้บริการ ไม่ใช่นักพัฒนารายบุคคล (5.1.1(ix)) | Health / human subjects research apps ต้องใช้บัญชีองค์กร + D-U-N-S |
| ลบบัญชี | ลบได้ในแอป (5.1.1(v)) | ในแอป + ลิงก์เว็บ |
| นโยบายความเป็นส่วนตัว | ต้องมี | ต้องมี + แบบฟอร์ม Data safety |
| อื่น ๆ | 1.4.1 แสดงหลักฐานความแม่นยำ เตือนให้ปรึกษาแพทย์ ; 5.1.3 วิจัยต้องมี consent และจริยธรรม ; ห้ามเก็บข้อมูลสุขภาพใน iCloud | กฎผู้ทดสอบ 12 คน 14 วัน ใช้กับบัญชีส่วนตัว |
| ค่าสมัคร | 99 USD/ปี (สถาบันการศึกษาขอยกเว้นได้ ; ยังไม่ยืนยันว่าครอบคลุมไทย) | 25 USD ครั้งเดียว |

ทดลองก่อนเผยแพร่: TestFlight ผู้ทดสอบภายนอกได้ถึง 10,000 คน (ต้องผ่าน review) ; Google มี internal / closed testing

## 3. ระบบที่เสนอ (ข้อเสนอ ยังไม่ตัดสินใจ)

| ส่วน | เสนอใช้ | หมายเหตุ |
|---|---|---|
| แอปผู้ป่วย/พยาบาล | React Native + Expo (TypeScript) | ถ้าได้โค้ดเดิม ให้พิจารณาใช้ภาษาเดียวกับเดิมก่อน |
| Build | Expo EAS (cloud) | แผนฟรี 30 build/เดือน (iOS 15) ; ติดตั้งบน iPhone จริงต้องมีบัญชี Apple แบบเสียเงิน |
| Bluetooth | react-native-ble-plx | ต้องใช้ development build และเครื่องจริง |
| แจ้งเตือน | local notification ในเครื่อง | ทำงานได้แม้ไม่มีเน็ต |
| Backend | Supabase (Auth, Postgres, Row Level Security) | พัฒนาด้วยข้อมูลสมมติ ; พบ region สิงคโปร์ ไม่พบ region ไทย |
| เว็บแพทย์ | React / Next.js | แพทย์ใช้ผ่านเบราว์เซอร์ |

เครื่อง Mac ที่ตรวจ: เหลือพื้นที่ 11 GB ไม่มี Xcode เต็มและ Android Studio ; มี Node 24 และ git

ของที่ใช้ต่อจากต้นแบบได้: flow, กฎคำสั่ง A–I, ข้อความ, กราฟิก ส่วนโค้ดหน้าจอต้องเขียนใหม่

## 4. Register และข้อมูลผู้ใช้
- ผู้ป่วย: โรงพยาบาลสร้างคำสั่ง → QR / รหัสเชิญ → ยืนยันเบอร์โทร → ตั้ง PIN → consent → ผูกกับคำสั่ง
- ผู้ดูแล: บัญชีแยก ผูกกับผู้ป่วย (เด็ก ผู้สูงอายุ)
- แพทย์/พยาบาล: admin สร้างให้ + ยืนยันตัวสองชั้น
- เห็นข้อมูลตามบทบาท: ผู้ป่วยเห็นของตัวเอง ; ทีมรักษาเห็นเฉพาะผู้ป่วยในความดูแล ; นักวิจัยเห็นแบบแทนรหัส
- เก็บเท่าที่จำเป็น: ใช้รหัสวิจัยแทนชื่อ ; ไม่เก็บเลขบัตรประชาชน
- ตารางหลัก: user, patient, care_link, consent, order, round, blow, missed_round, symptom_event, audit_log
- ต้องมี: ลบบัญชี, ถอนความยินยอม, audit log, สำรองข้อมูล
- PDPA (จากความรู้ทั่วไป ให้ DPO ยืนยัน): ข้อมูลสุขภาพเป็นข้อมูลอ่อนไหว (ม.26) ; เด็กไม่เกิน 10 ปีต้องให้ผู้ปกครองยินยอม (ม.20) ; ส่งข้อมูลออกต่างประเทศมีเงื่อนไข (ม.28) ; แจ้งเหตุละเมิดภายใน 72 ชม. (ม.37)

## 5. ทำงานสองคนด้วย GitHub

| คำ | ความหมาย |
|---|---|
| Git | โปรแกรมในเครื่องที่จดประวัติการแก้ไฟล์ |
| GitHub | เว็บที่เก็บประวัตินั้นให้ทำงานร่วมกัน |
| Repository | โฟลเดอร์โปรเจกต์พร้อมประวัติ |
| Clone | ดึงโปรเจกต์ลงเครื่องครั้งแรก |
| Commit | จุดเซฟพร้อมข้อความ |
| Push / Pull | ส่งขึ้น / ดึงลง |
| Branch | สำเนางานแยก ไม่กระทบ main |
| Pull request | ขอรวม branch เข้า main ให้อีกคนตรวจ |
| Conflict | สองคนแก้บรรทัดเดียวกัน ต้องเลือก |
| Issue | รายการงานหรือบั๊ก |

ตั้งครั้งแรก
1. ทั้งสองคนสมัคร GitHub และขอ GitHub Student Developer Pack (ได้ Pro)
2. คนหนึ่งสร้าง repository แบบ private ชื่อ `paoo-app` แล้วเชิญอีกคนเป็น collaborator
3. ติดตั้ง GitHub Desktop
4. clone ไว้ที่ `~/Developer/paoo-app` **ห้ามวางใน iCloud Drive**
5. ตั้ง protected branch ที่ `main` ให้ต้องมี pull request และผู้ตรวจ 1 คน (repo private ต้องใช้ Pro)

รอบงานทุกครั้ง: Pull `main` → สร้าง branch → แก้ → Commit → Push → เปิด Pull request → อีกคนตรวจ → Merge → Pull

กติกา: ห้าม commit รหัสลับ (`.env`, key) และข้อมูลผู้ป่วยจริง ; หนึ่งงานหนึ่ง branch ; PR เล็ก

โครงโฟลเดอร์ (สร้างแล้วในเครื่องที่ `~/Developer/paoo-app` ยังไม่ได้ขึ้น GitHub): `apps/mobile`, `apps/web-doctor`, `backend`, `docs`, `prototype`, `design`, `README.md`, `.gitignore`

แบ่งงาน: ตกลงตารางข้อมูลด้วยกันก่อน → คนหนึ่งทำแอป อีกคนทำ backend + เว็บแพทย์

## 6. ลำดับงาน (ระยะเวลาเป็นการประมาณคร่าว ๆ สองคนทำนอกเวลาเรียน)

| ขั้น | ผลลัพธ์ | ประมาณ |
|---|---|---|
| 0 เคลียร์คำถามข้อ 1 + ตั้ง GitHub | คำตอบเรื่องเจ้าของ โค้ดเดิม บัญชี ข้อมูล | 2–4 สัปดาห์ |
| 1 MVP ข้อมูลสมมติ | เชิญเข้าใช้ → คำสั่งแบบ B → บันทึกกรอกมือ → เตือน → บัตรแต้ม → เว็บแพทย์เห็นผล | 2–3 เดือน |
| 2 Bluetooth | อ่านค่าจากเครื่องจริง | 1–2 เดือน ขึ้นกับเอกสารโปรโตคอล |
| 3 อนุมัติ (ทำคู่ขนานตั้งแต่ขั้น 1) | จริยธรรม, PDPA, IT, อย. | ไม่ทราบ ขึ้นกับหน่วยงาน |
| 4 Pilot | TestFlight / closed testing กับผู้ป่วยที่ยินยอม | หลังได้อนุมัติ |
| 5 ขึ้น Store | เผยแพร่ด้วยบัญชีองค์กร | หลัง pilot แก้เสร็จ |

ค้างจากต้นแบบ: แบบ C วัดวันที่ 28 ควรเป็นวันที่ 29 ขึ้นไป ; ค่าที่ทีมสมมติ (ความยาว F–I, จำกัด 5 ครั้ง) ต้องให้แพทย์ยืนยัน

## แหล่งอ้างอิง
- [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) (อัปเดต 2026-10-16)
- [Google Play: developer account type](https://support.google.com/googleplay/android-developer/answer/13634885)
- [Google Play: account deletion](https://support.google.com/googleplay/android-developer/answer/13327111)
- [Google Play: testing requirement](https://support.google.com/googleplay/android-developer/answer/14151465)
- [TestFlight](https://developer.apple.com/testflight/)
- [Apple fee waiver](https://developer.apple.com/support/fee-waiver)
- [GitHub: protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [GitHub Student Developer Pack](https://education.github.com/pack)
- [Expo pricing](https://expo.dev/pricing)
- [Supabase regions](https://supabase.com/docs/guides/platform/regions)
- [F1000Research 13-782](https://f1000research.com/articles/13-782)

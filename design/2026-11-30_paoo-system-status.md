---
title: "PAOO: current system status (prototype vs infrastructure)"
type: synthesis
tags: [PAOO, PRAAN, peak-flow, prototype, handoff]
created: 2026-11-30
updated: 2026-11-30
sources: [PAOO prototype v9]
related: [PRAAN/design/2026-11-29_praan-app-user-flow]
---

# PAOO: current system status

**In one line:** PAOO is currently a **standalone front-end prototype**. There is **no infrastructure** behind it.

PAOO is the app concept. PRAAN is the digital peak flow meter it is designed around. The mascot is น้องเป่า (Nong Pao).

## Links
- Clickable prototype: https://claude.ai/artifact/4NamAhqgAZ5iHsaG548oaK
- App flow draft: https://claude.ai/artifact/3DStV6bhR5WH6285jbLT6y

## What exists today
- One web page (HTML, CSS, JavaScript) plus image files; fonts load from Google Fonts
- Runs entirely in the viewer's browser
- Patient app mock-up covering nine doctor order types (A to I)
- Side panels on the same page: doctor order settings, greeting preview, researcher controls, and a "what the doctor sees" summary
- The user interface is in Thai

The "doctor side" is **not a separate dashboard**. It reads the same in-memory session as the phone mock-up. Two people opening the link each get their own copy, and nothing passes between them. Refreshing the page resets everything.

## Real or simulated

| Feature | Status |
|---|---|
| Screens, navigation, stamp cards, graphs | Working in the browser |
| Zone comparison with personal best | Working logic, example thresholds |
| Peak flow values | Simulated (manual entry screen also exists) |
| Bluetooth connection to the meter | Simulated |
| Phone notifications | Drawn lock screen only |
| Time of day | Simulated by stepping through rounds |
| Name, temperature, PM2.5 on greeting screens | Fixed inside the artwork |
| "Sent to doctor" messages and consent | Text and checkbox only, nothing is sent |
| Login, server, database | None |

## What real use would need (proposal, not yet decided)

| Component | Purpose |
|---|---|
| Patient app (mobile or web app) | Reminders and recording |
| Meter integration | Read PEF values from the device |
| Notification service | Scheduled and follow-up reminders |
| Backend API and database | Store orders and measurements |
| Doctor web dashboard | Create orders, review results |
| Accounts and roles | Patient, doctor, nurse |
| Consent, privacy and audit log | Health data under Thailand's PDPA |
| Weather and PM2.5 data source | Only if the greeting screens show live values |

## Starting point for a data model
Taken from what the prototype records now.

| Record | Fields |
|---|---|
| Order | type (A to I), number of days, reminder times, personal best, zone cut-offs, action plan texts |
| Round | day, time slot, best value, manual-entry flag, reliever or bronchodilator use, symptoms, location (order D), inconsistent-blow flag |
| Missed round | day, time slot, optional reason |
| Symptom event (order H) | day, best value, symptoms, start-of-episode flag |

A real system should also keep **every blow** and a timestamp. The prototype keeps only the best value after saving.

## Known gaps
- Order C measures on day 1 and day 28. If treatment starts on day 1, the second reading should be on day 29 or later to complete 4 weeks. Not yet fixed in the prototype.
- Several settings are the team's own placeholders (for example the length of orders F to I and the five-blow limit). A clinician needs to confirm them.
- Tested only by automated clicking on a computer. Not tested on a real phone or with users.

## Open questions
1. How does the PRAAN meter export data, and is there a documented protocol or SDK?
2. Does the device team already run an app or server that PAOO could connect to?
3. Would the finished software count as a medical device under Thai FDA rules?
4. Is ethics approval needed before testing with patients?
5. Who monitors incoming results, and how quickly? The prototype tells patients that nobody watches around the clock and to call 1669 for severe symptoms.

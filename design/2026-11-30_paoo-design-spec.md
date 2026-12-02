---
title: "PAOO Design Specification (master design file)"
type: synthesis
tags: [PAOO, PRAAN, peak-flow, design-spec, prototype, contradictions]
created: 2026-11-30
updated: 2026-12-01
sources: [PAOO two-app prototype 1796060781-318a, Dejsomritrutai 2000 PEFR table, GINA 2026]
related: [PRAAN/archive/2026-11-30_paoo-design-spec-v1-single-app, PRAAN/design/2026-11-30_paoo-real-app-roadmap, PRAAN/research/2026-11-30_praan-order-settings-sources]
---

# PAOO Design Specification

## 0. How to use this file

- Master record of the design. Design and test in Claude now; move to GitHub and a real app later.
- Update it in the same session as any prototype change, and add a change log line.
- **Placeholder** = the team's own value that needs clinical confirmation.
- Prototype (shared with anyone who has the link): https://claude.ai/artifact/MfhnuAGp7kqw4c4j6qjvaf
- Source: `PRAAN/app/paoo-two-apps.html`
- Previous single-app design (orders A to I): [[PRAAN/archive/2026-11-30_paoo-design-spec-v1-single-app]], old prototype https://claude.ai/artifact/4NamAhqgAZ5iHsaG548oaK

## 1. Product

Three separate apps, one database, one visual identity (from 2026-12-02; before that the nurse and doctor were two roles inside one Hospital app).

| App | Device | Users | Purpose |
|---|---|---|---|
| PAOO Nurse | iPad | Nurse at the measurement station | Screening peak flow before at-risk asthma patients see the doctor; registration; weight, height, age; conditions |
| PAOO Doctor | Tablet | Physician | Alerts from home monitoring, review of station results, home monitoring plan and medicines, messages |
| PAOO Personal | Patient's phone | Patient | Home monitoring with the doctor's plan and action plan; shows hospital results |

### Visual identity (both apps)
Light colours only; blue accent (#0A76A6); mascot Nong Pao; headings Anuphan, body Sarabun; large rounded buttons and cards; green, yellow, red used only for zones and warnings; each screen is header, centred content, bottom buttons, bottom tab bar.

## 2. Shared database (simulated)

| Item | Main content |
|---|---|
| Patient | **one 6-digit code** (patient ID and phone-app sign-in code are the same), name, sex, birth year (BE), height, weight, chronic conditions (list, or "none", or not yet recorded), body history, home plan, doctor message |
| Body history | date measured, weight, height, age at that date, entered by. Current values = latest value of each item; age is stored as birth year |
| Measurement | code, source (hospital or home), time, best value, every blow (with excluded flag), symptoms, reliever use, manual, unsteady, repeat, after-bronchodilator, nurse note, staff, **reference and zone cut-offs at that moment**, sent flag, reviewed flag |
| Alert | code, type, time, text, status (new, acknowledged, contacted), handled by, "going to hospital" |
| Plan | version, author, sent time, fields in section 5 |

- Home data reaches the database only when the phone is linked **and** consent is on.
- Linking later with consent uploads earlier unlinked home records.
- Zone of an old record never changes when the plan changes.
- Memory only, one page; two devices do not share data.

## 3. Reference value: predicted normal (decided)

**Decision 2026-12-01:** follow the advisor and use the predicted normal. The doctor cannot override it when the formula applies. A doctor-set value exists only for patients the formula cannot cover.

Source: "ค่ามาตรฐาน PEFR (Appendix 4)" tables citing Dejsomritrutai W, et al. J Med Assoc Thai 2000;83:457-66, file `normal_pEFR_update.pdf` at easyasthma.com. The original article was not opened. Coefficients were fitted to the table (L/min, A = age, H = height in cm):

| Sex | Equation |
|---|---|
| Male | −1011.53527 + 18.4189469·A + 8.46027521·H − 0.107988512·A² − 0.0600038137·A·H |
| Female | −1882.55836 + 9.73611971·A + 23.4691562·H − 0.0504189698·A² − 0.0594103995·H² − 0.043285789·A·H |

- Checked on 1,548 male and 1,462 female cells: difference after rounding at most 1 L/min.
- Weight is not used. Age under 15 or over 100: no value.
- Table heights: male 150–184, female 150–182; outside shows "doctor to confirm".
- Not tested against the PRAAN meter.

> ⚠️ Contradiction (kept on record): GINA 2026 (printed p.124, Evidence A) states PEF action plans work better with **personal best** than percent predicted. A patient whose usual best is well below predicted may stay yellow or red permanently. Watch for this in testing.

## 4. Zones and action plan

| Zone | Default rule | Default patient actions (placeholder wording) |
|---|---|---|
| Green | 80% or more | Controller medicine as usual; next round on time |
| Yellow | 60 to under 80% | Reliever; wait (default 15 min, set by the user 2026-12-02) and blow again; watch symptoms, complete rounds |
| Below green N days in a row | N = 3 | Contact the clinic today; follow plan; go to hospital if worse |
| Red | under 60%, even once | Reliever now; go to hospital or call 1669; do not re-measure first; do not drive yourself |

Action texts can include {C} controller, {R} reliever, {W} wait minutes. {C} and {R} are filled from the medicine list (name and how to use), or "as the doctor ordered" if none.

| Rule | Basis |
|---|---|
| 3 days | GINA 2026 printed p.173: studies stepped up when PEF fell >20% from usual for more than 2 days |
| Red under 60% | GINA 2026 printed p.174: consider oral steroid if PEF <60% best or predicted; NHLBI uses <50% |
| Go to hospital on any red | Team and user decision |
| Low day = any reading below green; days without readings do not reset | Placeholder |
| A better repeat does not clear that day's red or escalation message | Safety choice |

Severe symptoms (severe breathlessness, cannot speak in sentences, reliever not helping) are asked before every blow.

## 5. Home plan (set by the doctor in Hospital)

| Field | Default | Limits |
|---|---|---|
| Days | 14 | 1–180 |
| Rounds | morning 07:00, evening 20:00 | 1–6, free names and times |
| Blows per round | 3 | 1–5 |
| Green from / red under | 80 / 60 % | red below green, green at most 100 |
| Days below green before alert | 3 | 1–14 |
| Wait before repeat | 15 min | 1–120 |
| Medicines | none | list of up to 8 rows: type (controller, reliever, other), name, how to use, quantity dispensed (optional). Empty rows are dropped; a row with a use but no name is rejected |
| Clinic phone, note | blank | free text |
| Four action texts | section 4 | one step per line |
| Reference value | only if formula cannot apply | 60–1000 |

Without a doctor plan the phone uses the default plan and says it is not adjusted by a doctor. A new plan restarts day counting only when days or round names change.

## 6. Personal app

| Step | Screen |
|---|---|
| 1 | Where are you: home or hospital |
| Hospital | "Go to the station; the nurse will guide you"; view hospital results |
| 2 | Link code (skippable). Prototype only: the patient code (e.g. TEST001) is also accepted; **the real app must require the one-time link code**, because a patient code can be guessed |
| 3 | Details: sex, birth year, height, weight (optional), chronic conditions (required: pick "none" or one or more, plus free text), consent. Read-only if linked; missing items are listed and the patient is told to ask the nurse |
| 4 | Your normal value and zone ranges |
| 5 | How to blow |
| 6 | Plan intro with adjustable reminder times |
| 7 | Today |

| Tab or screen | Content |
|---|---|
| Today | Up to 2 priority messages (red, escalation, doctor message, clinic acknowledgement, new plan, new hospital result, missed round); current round or last value ring (one-line value when messages show); stamp card (section 6a); start and "symptoms or breathless" buttons stay visible at the bottom |
| My results | "What to do now" card first, then home chart with zone bands; home and hospital lists |
| My plan | "What to do now" card first, then reference and zone ranges (actions of all zones are folded away; open by default only before the first result), medicines, reminder times and on/off, doctor note, contact, how to blow, account |
| Account | Link or unlink, consent on/off, edit details, delete account and data (in-page confirm) |

Measurement: danger check → device connect (troubleshooting or typed value) → blows (extra when top two differ by more than 40, up to 2 extra) → reliever and symptoms → result.

Result actions: yellow starts a repeat timer; escalation offers "ask the clinic to call back"; red offers "I am going to hospital" with a summary screen for staff. Every red or escalation result states whether it was sent and that nobody watches 24 hours.

Greeting: the team's morning or evening drawing for about 2 seconds; sleep screen after the last evening round.

### 6g. Three apps, language, Action Plan (user request 2026-12-02)
- Tabs: Nurse, Doctor, Personal. Each app keeps its own screen state while you switch tabs. No sign-in screen in the prototype (a real app needs staff authentication).
- **Language:** the Nurse and Doctor apps are English only, using clinical terms (PEF, SABA, dyspnoea, bronchodilator reversibility, controller/reliever). Exceptions, both patient-facing: the symptom triage screens in the Nurse app (Thai, as the user asked) and patient-facing text the doctor writes (medicine directions, zone action text), which stay Thai because the patient reads them. Session names Morning/Evening are shown in English and saved as the Thai names the patient sees. Personal, the roster table and the database panel stay Thai.
- **Action Plan, Personal:** a fourth tab "Action Plan". Home screen asks whether the patient is breathless: green "not breathless", yellow "breathless", red "very breathless", each with symptom wording and the PEF range for that patient. Each colour opens a full-colour page with "do the following" (the doctor's zone action text, with medicine names), an emergency-call button, an inhaler how-to page (pMDI, pMDI with spacer, dry-powder inhaler; generic sample steps, to be verified by a doctor or pharmacist), a centre button (green: measure PEF now; yellow: start the repeat timer, default 15 min; red: "I am going to hospital") and a close button. Choosing red alerts the doctor if the patient has linked and consented.
- **Action Plan, Nurse (Thai):** the first screen after identity confirmation. Green goes to the preparation checklist and the measurement. Yellow and red go to action pages that do not allow measurement; red also alerts the physician. The text on those two pages is provisional (the default plan text) until the team supplies the real wording. Open question: should a yellow patient be allowed to continue to a measurement after the nurse has assessed them?

### 6h. Three-colour triage design (user-supplied picture, 2026-12-02)
- The user sent a design picture for the "breathless?" screen: cream background, handwritten-style rounded heading, three rounded cards (teal green "not breathless", yellow "breathless: wakes up coughing at night, chest tightness, wheeze", red "very breathless: cannot speak in sentences, out of breath") with a cartoon character overlapping the edge of each card. The two triage screens now follow it: the Nurse screen titled "ประเมินก่อนเริ่มเป่า" and the Personal "Action Plan" home. A small caption under each card gives that patient's PEF range.
- The picture could not be read from disk, only seen, so the layout, palette and wording were rebuilt and the three characters were drawn as stand-ins. To use the original character art, supply the image files and replace the inline SVGs.
- The colour pages that open after a card is tapped use the same palette (teal-green, pale yellow, coral red).
- The picture's white text on teal and coral is below the usual contrast for small text; large headings are fine, so check small text with real users.

### 6f. "Medicines in use" strip (user request 2026-12-02, after seeing a children's asthma app's home screen)
- Today screen, under the stamp card: heading "Medicines in use" with a "see more" link and a sideways-scrolling row of cards (icon by type, type, name, how to use, quantity). Tapping a card or the link opens a full page (grouped list, who prescribed and when, a reminder to ask the doctor or pharmacist before stopping or changing a medicine). The tab bar stays, Today highlighted.
- The mascot is hidden on Today when medicines are shown, so the strip is visible without scrolling; the start and symptom buttons stay pinned at the bottom.
- No medicines: a short card saying none are listed (no link).
- Only the idea (a medicine row on the home screen) was borrowed; the look is this app's own.

### 6e. Medicines the doctor prescribes (user request 2026-12-02)
- The Doctor app's plan editor has a medicine list (type, name, how to use); no more two free-text boxes.
- Personal: card "Medicines prescribed" on My plan, right under the "what to do now" card, grouped as controller (regular), reliever (when symptoms), other, with who prescribed and when. The drug names and directions also appear inside the zone action steps and the "show this to staff" screen.
- No plan yet: "no medicine list from the doctor yet". Plan without medicines: "the doctor has not listed medicines in this plan".
- Sample medicines (budesonide/formoterol, salbutamol, montelukast) and directions are invented test data, not prescribing advice.

### 6d. Chronic conditions (user request 2026-12-02)
- Asked at registration in both apps. Choices: none, asthma, allergic rhinitis, COPD, hypertension, diabetes, heart disease, reflux, plus free text. "None" excludes the others.
- Personal self-registration requires an answer. Hospital registration may leave it blank (shown as "not yet recorded"); the identity edit page (name, sex, conditions) fills it later.
- Shown on the patient header card (nurse and doctor) and on the "show this to staff" screen in Personal. Sample conditions are invented.

### 6c. Weight, height and age history (user request 2026-12-02)
- Hospital page "Record weight, height, age", opened from the patient record (nurse and doctor), the identity check screen and the result screen when no zone could be given.
- Used when weight or height was measured but is not yet in the hospital history. Fields: weight, height, age, date measured; fill only what was measured, blank fields keep the current value. Ranges: weight 2–300 kg, height 50–220 cm, age 0–120, date not in the future.
- Saves a history row (shown as a table) and updates the current values. Height and age (with sex) give the predicted normal; weight is kept for the record only (not in the formula).
- If the patient's station result of today had no reference value because data was missing, saving gives it the reference and zone (the one place a stored zone changes after the fact).
- Registration needs only a name and sex; birth year, height and weight are optional. A new patient without birth year or height goes to the identity screen, which shows what is missing. Identity edit is now name and sex only.
- Patients can see in Personal what is missing and are told to ask the nurse; they cannot enter body data themselves.

### 6b. "What to do now" card (user request 2026-12-02)
- Shown at the top of My results and My plan. It follows the latest home result of the current plan: zone colour, value, % of normal, the action text for that situation only (green, yellow, below green N days, or red) and the contact number.
- Buttons inside it: red, "I am going to hospital"; yellow, start the repeat timer (or return to it); escalation, ask the clinic to call back.
- If the latest result is from an earlier day, the card says which day and that nothing was measured today; a new result replaces it.
- No home result yet: the card asks for the first blow and the all-zones list stays open.
- Child without a reference value: the card says a doctor must interpret.

### 6a. Stamp card (restored 2026-12-01)
- On the Today screen, not a separate tab. One card = 7 days; one row per round in the plan (default morning and evening; 1 to 6 rows).
- A completed round earns one stamp (Nong Pao face), whatever the value. A small coloured dot shows the zone. Current round: yellow ring. Missed round: dashed with "–". Future: empty circle.
- Symptom measurements earn no stamp; a repeat blow does not add a second stamp.
- Result screen shows "1 stamp earned" except on red or escalation results, so it does not distract from the action.
- Finished screen shows every card and the total. Wording is always "แต้ม".

## 7. Nurse and Doctor apps (English)

No sign-in in the prototype (a real app needs staff authentication).

Every patient row (station, queue, doctor alerts, waiting review, patient list) and the patient header card show the name with the patient code beside it (user decision 2026-12-01; the code is the same 6-digit number used to sign in to Personal, decided 2026-12-02). Nurse can also register a new patient and have the system issue the code. There is no "reissue code" button, because the code is now the patient ID.

### Nurse

| Tab | Content |
|---|---|
| Measure | Patient code search; patients waiting today as one-tap choices; number of open alerts |
| Today's queue | Filter with counts: all, waiting, green, yellow, red, no reference. Waiting patients first (severe-symptom flag), then measured (latest result per patient, reviewed or not) |

Flow: ID → register (new) or confirm identity → **Action Plan triage (Thai, three colours)** → preparation checklist (new mouthpiece, technique taught) → blows with "exclude" for bad technique (3 accepted, up to 5, extra if apart; 8 attempts maximum) or typed value → reliever, symptoms, nurse note → result with nurse action and link code → optional repeat after bronchodilator (% change; adult 20% or more, GINA 2026 without spirometry).

| Zone | Nurse action (placeholder) |
|---|---|
| Green | Queue as usual |
| Yellow | Tell the doctor first; may need assessment |
| Red | Tell the doctor immediately |
| No reference | Doctor interprets |

### Doctor

| Tab | Content |
|---|---|
| Alerts | Open home alerts (red, several days low, severe symptoms, call-back request), new first, then red, severe symptoms, call-back, days low; station results waiting for review, red first |
| Patients | Filter with counts: all, with alerts, waiting review, red, yellow, green, no result. Sorted by open alerts, then zone; shows latest value, source, plan status |

Patient record: home and hospital charts, all results, plan summary, set or edit home plan, message to patient, mark reviewed, acknowledge or mark contacted.

## 8. Sample patients (prototype test data, all invented)

A table under the apps lists the code and opens any patient in either app. "Hospital" opens the record; "Personal" signs the phone in as that patient (patients who have never used the app start at consent). The phone shows only its own patient's home results and returns to that patient's day and round.

| Name (invented) | Patient code (also the app code) | Scenario |
|---|---|---|
| Emma R. | 482913 | Waiting today; green visit a month ago; never used the app |
| Daniel K. | 730154 | Waiting today; never measured |
| Oliver S. | 265831 | Measured, green, waiting for doctor |
| Sophia L. | 918347 | Measured, yellow, waiting |
| James T. | 540276 | Measured, red, waiting |
| Olivia M. | 173598 | Measured (typed value), green, reviewed, plan sent, app not opened |
| Lucas B. | 826419 | Yellow then green after bronchodilator, reviewed |
| Grace H. | 394052 | Red, reviewed, plan sent |
| Mia C. | 651783 | Home, green 6 days, evening round due |
| Ethan W. | 207946 | Home, first yellow today, no alert |
| Chloe P. | 785120 | Home, below green 3 days, new alert |
| Henry D. | 439675 | Home, red today, going to hospital |
| Ava N. | 968204 | Home, several yellow days and call-back request |
| Noah F. | 312857 | Home, severe symptoms, alert acknowledged |
| Lily J. | 574630 | Home, earlier red, contacted, now green, doctor message |
| Liam G. | 840291 | Home, 7-day plan finished |
| Zoe A. | 126748 | Home, no doctor plan (default plan) |
| Leo V. | 693015 | Child aged 10, no reference value |
| Ruby E. | 357482 | Height outside table, unsteady value, yellow |
| Jack O. | 901563 | Severe symptoms at the station, not blown |
| Nora Q. | 246801 | No height or weight in the history; waiting today |
| Theo Z. | 135702 | Has age and height, no weight; waiting today |
| Ivy X. | 579024 | No age, height or weight; waiting today |

## 9. Not built

Real sign-in, server, storage, notifications, Bluetooth, offline sync, audit log, staff roles beyond two, printing or QR code, children's reference equation.

## 10. Open questions

1. Clinician: confirm 80/60, 3 days, 15 minutes, action texts, nurse actions.
2. Which reference for children?
3. Which patient code does the station use (HN or study code)?
4. How does the PRAAN meter send data to an iPad and a phone (existing app code and protocol)?
5. Who watches home alerts, and within what time? Should nurses see them too?
6. May a nurse register patients and issue link codes?
7. Ownership, publisher account, data hosting, Thai FDA status, ethics approval.
8. One 6-digit code is both patient ID and phone sign-in, and it is shown on station lists, so someone who reads it could open that patient's data in the app. Should the real app add a second check (birth year), expire codes after first use, or keep a separate ID?

## Change log

| Date | Change |
|---|---|
| 2026-11-30 | v1 from the single-app prototype |
| 2026-12-01 | v2: two apps, shared database, predicted normal, zone action plan, flexible plan instead of A to I, simpler screens |
| 2026-12-01 | v3: predicted normal fixed as reference; doctor role in Hospital (alerts, review, plan, messages); nurse queue and blow exclusion; Personal repeat timer, hospital summary, account and consent; Hospital restyled to the Personal visual identity; 55 automated click checks passed |
| 2026-12-01 | v4: 20 sample patients covering every state; patient-code table; queue and patient filters; alerts sorted by urgency; prototype link screen accepts the patient code; 55 + 66 automated click checks passed |
| 2026-12-01 | v5: invented English names; link code beside every name in Hospital; stamp card with a row per round restored on Today; 39 + 66 + 55 automated click checks passed |
| 2026-12-02 | v6: My results and My plan open with a "what to do now" card for the latest result; other zones folded; 17 + 39 + 66 + 55 automated click checks passed |
| 2026-12-02 | v7: patient code and link code merged into one 6-digit code; page to record weight, height, age with history; three sample patients with incomplete history; registration needs only name and sex; 210 automated click checks passed |
| 2026-12-02 | v8: weight and chronic conditions on the Personal registration form; conditions in Hospital registration and edit; default wait before repeat changed from 20 to 15 minutes (user); 17 + 17 + 29 + 38 + 71 + 55 automated click checks passed |
| 2026-12-02 | v9: doctor medicine list in the plan editor; Personal shows prescribed medicines under the "what to do now" card; sample plans use named sample medicines; 16 + 17 + 17 + 29 + 38 + 71 + 55 automated click checks passed |
| 2026-12-02 | v10: "Medicines in use" strip on Today and a full page; quantity field in the doctor's medicine list; 17 + 55 + 17 + 17 + 29 + 38 + 71 + 16 automated click checks passed |
| 2026-12-02 | v11: three apps (Nurse, Doctor, Personal); Nurse and Doctor in English; Action Plan tab with three-colour pages and inhaler how-to in Personal; Thai three-colour triage as the first screen of the Nurse measurement flow; plan author shown as English staff name; 44 + 56 + 94 + 38 + 17 + 16 + 17 + 47 automated click checks passed |
| 2026-12-02 | v12: triage screens rebuilt after the picture the user supplied (cream background, three cards with characters, Thai wording from the picture); 8 automated suites passed |
| 2026-12-02 | Files moved: spec, prototype, graphics, tests and tools now live under `PRAAN/` (see `PRAAN/README.md`) |

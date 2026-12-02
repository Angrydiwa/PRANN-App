---
title: "PAOO Design Specification v1 (single app, orders A-I)"
status: deprecated
type: synthesis
tags: [PAOO, PRAAN, peak-flow, design-spec, prototype]
created: 2026-11-30
updated: 2026-11-30
sources: [PAOO prototype version 1796016123-cb17]
related: [PRAAN/design/2026-11-30_paoo-system-status, PRAAN/design/2026-11-29_praan-app-user-flow, PRAAN/research/2026-11-30_praan-order-settings-sources, PRAAN/design/2026-11-30_paoo-real-app-roadmap]
---

# PAOO Design Specification

## 0. How to use this file

- This is the **master record of the design**. Design and test in Claude now; move to GitHub and a real app later.
- When the prototype changes, update this file in the same session and add a line to the change log (section 17).
- It describes what the prototype does. Items tagged **placeholder** are the team's own values and need clinical confirmation. Items under "proposed" are not built.
- Patient-facing wording is Thai. The exact strings live in the prototype source; this file describes them in English.
- Prototype: https://claude.ai/artifact/4NamAhqgAZ5iHsaG548oaK (anyone with the link can view)
- Source copy: `PRAAN/app/praan-stamp-card.html`
- Clinical sources for durations and thresholds: [[PRAAN/research/2026-11-30_praan-order-settings-sources]]

## 1. Product

| Item | Decision |
|---|---|
| App name | PAOO |
| Device | PRAAN digital peak flow meter (the name PRAAN refers to the device only) |
| Mascot | Nong Pao (น้องเป่า), an inhaler character holding the peak flow meter |
| Users | Patients (hospital and home), caregivers, doctors, nurses |
| Main aim (suggested, not confirmed) | Help patients with a doctor's order complete the recording period |
| Visual style | Light colours only, no dark mode (the only dark screen is the sleep screen) |
| Fixed wording | A reward point is "แต้ม" |

## 2. Design principles

1. Show the reason and the appointment date from the first screen.
2. The patient sets reminder times and may link them to a daily routine.
3. A point is earned for completing a round, never for a high or low value. Order H gives no points.
4. Because the mascot is an inhaler, it holds the meter and the copy says "blow into the meter, not an inhaler puff".
5. A missed round uses a concerned face, never an angry one.
6. Missing a round does not reset progress. No back-filling.
7. Diagnostic orders (A to D) do not show personal-best comparison unless the doctor turns it on.
8. Order E, before the doctor confirms a personal best, shows only a percentage of the best value so far, with no zones.
9. Ask about severe symptoms before every blow.
10. Praise consistency of blows, not high values.
11. "Feeling well? Still measure", without scare messaging.

## 3. Doctor order types

Grouping A to I is the team's own; no guideline uses these labels.

| Type | Purpose | Default days | Rounds per day (default times) | Compare with PB by default | Default PB |
|---|---|---|---|---|---|
| A One-off clinic test | Bronchodilator response | 1 (fixed) | Before and after bronchodilator | No | none |
| B Diagnostic diary | Morning-evening variability | 14 | 2 (07:00, 20:00) | No | none |
| C Treatment trial | Before treatment vs after 4 weeks | 28 (fixed) | Blow on first and last day (08:00); other days confirm medicine | No | none |
| D Work diary | Work days vs days off | 18 | 4 (07:00, 11:00, 16:00, 21:00) | No | none |
| E Find personal best | Establish personal best | 14 | 2 (07:00, 20:00) | Yes, provisional | none |
| F Short monitoring with end date | Recovery after an event or change | 7 | 2 (07:00, 20:00) | Yes | 460 (example) |
| G Long-term monitoring | Detect exacerbation early | 30 per period | 2 (07:00, 20:00) | Yes | 460 (example) |
| H Measure when symptomatic | Zone and action during symptoms | 30 | No routine round | Yes | 460 (example) |
| I Symptom-only follow-up | Symptoms and action plan, no meter | 30 | 1 symptom log (20:00) | No | not used |

**Placeholders:** durations and frequency of F, G, I; the whole of order H; the 10-of-14 minimum data rule.

## 4. Doctor settings

| Setting | Rule |
|---|---|
| Number of days | Fixed for A and C. Otherwise 3 to 90 (G, H, I: 3 to 180) |
| Personal best | 60 to 1000 L/min, or blank |
| Green zone from | default 80% of PB |
| Red zone up to | default 50% of PB; must be above 0 and below green; green at most 100 |
| Show comparison to patient | on or off; warning shown if turned on for a diagnostic order |
| Plan text for green, yellow, red | free text; defaults are examples |

Changing the number of days restarts the sample data. Order I disables PB and zone settings; its three texts mean no symptoms, symptoms, severe symptoms.

Default plan texts (translated, examples only):

| Zone | Orders with peak flow | Order I |
|---|---|---|
| Green | Take medicines as usual; measure at the next scheduled time | Continue medicines and keep logging symptoms |
| Yellow | Use reliever per plan; re-measure as the doctor set; contact the clinic | Follow the symptom plan; contact the clinic if more frequent |
| Red | Use inhaler per plan now, then go to hospital or call 1669 | Same |

## 5. Onboarding

| Order | Screens in sequence |
|---|---|
| A | Order summary → consent → blowing technique → Today |
| B to G | Order summary → "why measure when well" → reminder times → consent → blowing technique → Today |
| H | Order summary → consent → blowing technique → Today |
| I | Order summary → reminder times → consent → Today |

- Order summary shows: type, purpose, what to do, points and card plan, result appointment.
- Consent: required checkbox. Optional (not in A): a household helper is reminded when a round is missed, without receiving values.
- Blowing technique: demo video placeholder; sit or stand upright; breathe in fully; seal lips, tongue clear; one hard fast blow. The nurse confirms.

### Reminder times
- All times required and in ascending order (blocking).
- Warning only, **placeholder**: gap under 8 hours with 2 rounds, under 2 hours otherwise.
- Optional routine anchors, 2-round orders: morning (after brushing teeth, before breakfast, before leaving home); evening (before bed, after dinner, on arriving home).

## 6. Measurement flow

| Step | Behaviour |
|---|---|
| 1 Danger check | Severe breathlessness, cannot speak in sentences, inhaler not helping |
| 1a If yes | Emergency screen: do not blow; call 1669 or go to the nearest hospital; states that nobody monitors the app 24 hours a day |
| 2 Connect meter (simulated) | If it fails: troubleshooting list, retry, or type the value |
| 3 Blow | At least 3. If the two highest differ by more than 40 L/min, ask for another, up to 5. Still apart at 5: save and flag as unsteady |
| 3b Manual entry | One value (the highest of 3), 60 to 1000, labelled "typed in"; allowed when the doctor permits |
| 4 Questions | Reliever or bronchodilator before this round (required, not asked in A); location (D); symptoms, multi-select |
| 5 Result | Point earned, value, comparison if allowed, praise if consistent, next step, current card |

- Saved value = highest blow. One record per round; it cannot be overwritten.
- 40 L/min rule: PCRS-UK. Limit of 5 blows and the praise rule (first 3 blows within 40) are **placeholders**.
- Choosing "breathlessness" adds advice to contact the clinic if worse and call 1669 if severe.
- Order I skips steps 2 and 3.

### Symptom list

| Thai in app | English |
|---|---|
| กระสับกระส่าย | Agitation |
| ตื่นกลางคืน | Night waking |
| หายใจลำบาก | Breathlessness |
| ไอ | Cough |
| แน่นหน้าอก | Chest tightness |
| หายใจมีเสียงหวีด | Wheeze |

### Order-specific behaviour
- **A:** after the first measurement, nurse gives the bronchodilator and the patient waits 10 to 15 minutes.
- **C:** day 1 note says to continue medicine if already started. Non-blowing days have a "medicine taken" button that earns the point.
- **D:** work or home is pre-selected from a sample work pattern.
- **H:** "I have symptoms" button. An episode stays open while the value is not green, with "measure again". Doctor is told after 3 or more episodes (**placeholder**).

## 7. Comparison and zones

| Situation | Patient sees |
|---|---|
| Comparison off, diagnostic order | "The app does not compare yet; your doctor will interpret" |
| Comparison on, no PB, order E | Percentage of the best value so far, no zone |
| Comparison on, no PB, other orders | "Doctor has not entered a personal best" |
| Comparison on, PB entered | Percentage of PB, zone, plan text; red adds an emergency button |

- Green: at or above the green cut-off. Yellow: between. Red: at or below the red cut-off.
- Order G trend alert: daily best below 80% of PB on 3 or more consecutive days (team's reading of GINA 2026 p.173).

## 8. Missed rounds and support

- A round passed without recording is "missed" and shows as a dash.
- Today screen then asks an optional reason: forgot, inconvenient, device problem, unwell. "Unwell" adds advice to contact the clinic.
- Day 3: nurse check-in ("going fine" or "please contact me").
- Order H has no routine rounds, so no missed rounds.

## 9. Points and stamp cards

- One completed round = one point.
- One card per 7 days; leftover days form a last card (30 days = 4 cards of 7 + 1 card of 2).
- Today shows the current card; the Cards tab shows all.

## 10. Notifications (drawn lock screen only)

| Condition | Message intent |
|---|---|
| H, episode open | Time to measure again |
| H, no episode | Any symptoms? Open the app and blow |
| I, already logged | Logged today; point earned |
| I, not logged | Any symptoms today? |
| Period finished | You reached the finish; take the meter to the appointment |
| Round already recorded | Point earned |
| Non-blowing day (C) | Have you taken your medicine? |
| Previous round missed | It is fine to have missed; this round still counts |
| Previous round symptom-free, first round of the day, every third day (not A) | Feeling well, still blow |
| Otherwise | Time to blow, 3 times, with the routine anchor |

Blowing reminders say "blow into the meter, not an inhaler puff".

## 11. Greeting screens (about 2 seconds, tap to skip)

| State when opened | Screen |
|---|---|
| First use | Nong Pao introduction |
| Morning round due | Team's drawing "good morning" (`greetings/morning.jpg`) |
| Morning done, evening not due | None for now (deliberately left out) |
| Evening round due | Team's drawing "good evening" (`greetings/evening.jpg`) |
| Evening done | Sleep mode: black, time only, stays until tapped (assumption) |
| A or H | Neutral greeting |
| Order I or non-blowing day | Text screen (the drawings say "time to blow") |
| Period finished | Thank-you screen |

Name, time, temperature, PM2.5 and hospital name are part of the artwork and do not change.

## 12. Tabs

| Tab | Content |
|---|---|
| Today | Day count, appointment countdown, purpose, main button, card, "severe breathlessness now" button |
| Recorded Peak Expiratory Flow (I: symptom log) | Graph by day and round, zone shading and PB line if allowed, daily table |
| Next plan | Next round, current card, end date, appointment, what happens after, zone action table, call 1669 |
| Cards (hidden in H) | All stamp cards |
| Help | Order purpose, why measure when well, technique, chosen times and change button |

## 13. Doctor view

All orders: rounds recorded, daily table with flags (reliever before blow, unsteady, typed in, at work), consistent rounds, reminder times, missed reasons, call-back request.

| Order | Summary values |
|---|---|
| A | Before and after, % change (adult 20% or more, child 15% or more) |
| B | Complete days (minimum 10 of 14, placeholder), mean daily variability (adult above 10%) |
| C | Day 1 and day 28, % change (same thresholds as A), medicine days confirmed |
| D | Complete 4-round days, mean value and variability, work vs off |
| E | Complete days, highest and second highest, waiting for PB confirmation |
| F | Rounds per zone, latest value as % of PB |
| G | Rounds per zone, longest run below 80% of PB, complete days |
| H | Episodes, measurements, values per zone |
| I | Days logged, symptom days, reliever days |

Daily variability = (highest − lowest) ÷ mean of those two × 100, averaged over days.

## 14. Visual assets

| Asset | Location under `PRAAN/graphics/` |
|---|---|
| Mascot (smile, happy, concerned, stamp) | `characters/`, `prototype/img/` |
| Greeting drawings | `greetings/` |
| Notification graphics (8) | `notif-*.png` |
| 30-day stamp cards and A4 print sheet | `card-30days-*.png`, `print-A4-30days.png` |

Fonts: Anuphan (headings), Sarabun (body), Mali (card and speech bubbles).

## 15. Real app only (proposed, not built)

### Registration
Hospital creates an order → QR or invite code → phone verification → PIN → consent → linked to the order. Staff accounts are created by an administrator with two-factor sign-in.

### Draft data model

| Table | Main fields |
|---|---|
| user | id, role, phone or email, created_at, deleted_at |
| patient | id, study_code, birth_year, sex |
| care_link | user_id, patient_id, relation, start_at, end_at |
| invite | code_hash, order_id, expires_at, used_at |
| consent | patient_id, version, given_by, given_at, withdrawn_at |
| order | id, patient_id, created_by, type, days, start_date, reminder_times, personal_best, green_pct, red_pct, show_compare, plan texts, status |
| round | id, order_id, day_no, slot, scheduled_at, recorded_at, best_value, symptoms, reliever_used, location, unsteady |
| blow | id, round_id, seq, value, recorded_at, source (manual or device) |
| missed_round | order_id, day_no, slot, reason |
| symptom_event | id, order_id, occurred_at, best_value, symptoms, start_of_episode |
| audit_log | actor_id, action, table_name, record_id, at |

### Access

| Role | Read | Write |
|---|---|---|
| Patient | Own data | Measurements, reminder times, consent |
| Caregiver | Linked patient | Record on their behalf, marked as such |
| Doctor | Patients in care | Orders, personal best, zone plans |
| Nurse | Patients in care | Invite codes, technique teaching |
| Admin | Accounts | Accounts only, no measurements |
| Researcher | Coded data of consenting participants | Nothing |

Also required: account deletion, consent withdrawal, privacy policy, audit log, offline storage and later sync, server-side permission checks.

### Suggested first release
Order B only: invite → order → manual entry → reminders → stamp card → doctor web view.

## 16. Real or simulated, known issues, open questions

### Simulated in the prototype
Meter connection, peak flow values, notifications, time of day, sending to the doctor, call-back and helper messages. No login, server or storage; refreshing resets everything.

### Known issues (not yet fixed)
1. **Zone edge rounding:** the patient result rounds the percentage before choosing a zone, while the zone table and doctor counts do not. With PB 460, a value of 366 (79.6%) shows green to the patient but counts as yellow for the doctor; 232 (50.4%) shows red but counts as yellow. Proposed: classify on the unrounded value everywhere.
2. The order G trend alert uses a fixed 80% even if the doctor changes the green cut-off.
3. Order C reads day 28; if treatment starts on day 1 the second reading should be day 29 or later.
4. Manual entry stores only one value; a real system should decide whether to require all three.
5. The prototype keeps only the best blow; a real system should keep every blow with a timestamp.
6. Tested by automated clicking only, not on real phones or with users.

### Open questions
1. Can the team get the existing PRAAN app code and Bluetooth protocol?
2. Who owns the app, code, name and artwork?
3. Which legal entity publishes the app?
4. Where may patient data be stored?
5. Who reads incoming results, and how fast?
6. Is it a medical device under Thai FDA rules?
7. When is ethics approval needed?

## 17. Usability test tasks

1. Look at the lock-screen reminder and say what to do (check they do not think it means an inhaler puff).
2. Complete onboarding up to Today.
3. Record one round.
4. Recover from the "unsteady blows" simulation.
5. Say in their own words until when to measure and what the doctor will use it for.
6. Skip a round and say what to do next.
7. Open Recorded PEF and Next plan and describe them.
8. Imagine severe breathlessness and find what the app says to do.

Tasks 1 and 8 are safety tasks: one failure means a design change. First round about 5 to 8 people; ask the advisor about ethics first.

## Change log

| Date | Change |
|---|---|
| 2026-11-30 | First version, written from prototype version 1796016123-cb17 |

# Prototype tests (automated click tests)

Eight browser scripts that click through the PAOO prototype and assert what is on screen. They are plain JavaScript run inside the page, no framework. 2026-12-02: all eight pass (about 330 checks).

| File | Covers |
|---|---|
| `01-main-flow.js` | Nurse measurement, registration, doctor plan and alerts, Personal linking, zones, timer, call-back, delete account, self-care, meter failure |
| `02-three-apps-action-plan.js` | Three apps, English staff UI, Thai triage, Action Plan tab and pages, inhaler how-to |
| `03-roster-all-patients.js` | The 23 sample patients, filters, opening each patient in Nurse, Doctor and Personal |
| `04-ids-names-stamps.js` | One 6-digit ID shown by every name, stamp card behaviour, buttons stay visible |
| `05-now-card.js` | "What to do now" card for green, yellow, escalation, red |
| `06-body-and-conditions.js` | Weight, height, age history, registration, chronic conditions in both apps |
| `07-medicines-editor.js` | Doctor medicine list and what the patient sees |
| `08-medicines-strip.js` | "Medicines in use" strip and page |
| `check-formula.js` + `pef_table.json` | Predicted-PEF equations against the 3,010 table cells (`node check-formula.js ../paoo-two-apps.html`, run from this folder) |

## How to run

1. Serve the app folder: `cd PRAAN/app && python3 -m http.server 8791`
2. Open `http://localhost:8791/paoo-two-apps.html` in a browser.
3. In the browser console run one suite (reload the page before each suite, they change data):
   `fetch('tests/01-main-flow.js').then(r=>r.text()).then(s=>eval(s)).then(console.log)`

The result is `{total, failed, errs, overflow}`. `failed` should be empty.

In a Claude Code session, add a temporary entry to `.claude/launch.json` (python http.server on `PRAAN/app`), use the built-in browser, and remove the entry afterwards.

## Notes

- Sample patients are invented and re-created on every page load; the tests rely on their IDs (for example 482913 Emma R.) and on today's date being used for "waiting today".
- `01-main-flow.js` waits about 2.6 s for the repeat timer to tick.
- If a screen text changes, update the matching assertion; most assertions are on visible text.
- Not covered: real devices, screen readers, Thai fonts on iOS, anything that needs a server.

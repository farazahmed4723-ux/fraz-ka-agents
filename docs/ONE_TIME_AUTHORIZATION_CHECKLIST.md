# One-Time Production Authorization Checklist

Before enabling autonomous `PRODUCTION` operations (where eligible routine emails run without individual email approval), complete every item below in order.

---

## Phase 1: Simulation Verification (`OPERATING_MODE = SIMULATION`)

- [ ] All 13 Google Sheets tabs created and verified via **AI by Faraz → 1. Initialize / Repair 13-Tab Dashboard**.
- [ ] `Dashboard` confirms `Operating Mode = SIMULATION` and `AI Model Integration = DISABLED (Free Rule-Based Mode)`.
- [ ] Ran **Agent 1 — Weekly SEO Audit (Read-Only)** and verified `SEO Research` contains real observations from `https://www.aibyfaraz.com` with **zero fabricated search volumes or rankings**.
- [ ] Configured real CA/US competitor URLs in `COMPETITOR_URLS` and ran **Agent 2 — Competitor Intelligence**, verifying `Evidence URLs` and `Research Date` are populated.
- [ ] Ran **Run Full Pipeline** in `SIMULATION` mode and confirmed in `Activity Logs` that actions are tagged `SIMULATED` and **0 live external emails** were transmitted.

---

## Phase 2: Controlled Test with Faraz's Own Emails (`OPERATING_MODE = CONTROLLED_TEST`)

- [ ] Configured `SENDER_EMAIL` (dedicated Gmail) and `REPORT_RECIPIENT_EMAIL` (Faraz's inbox).
- [ ] Configured `TEST_EMAIL_ALLOWLIST` with **ONLY Faraz's own secondary email addresses** (e.g., `faraz.test@gmail.com,faraz.personal@gmail.com`).
- [ ] Switched mode via **AI by Faraz → Switch Mode: CONTROLLED_TEST**.
- [ ] Submitted a test inquiry using your own allowlisted email through the Express-Consent Google Form.
- [ ] Verified Agent 3 → Agent 4 → Agent 5 delivered a real email ONLY to your test email containing:
  - [ ] Clear identification as **`AI by Faraz Automated Sales Assistant`**
  - [ ] Verified `aibyfaraz.com` portfolio links
  - [ ] Your real Toronto physical/mailing address (`SENDER_PHYSICAL_ADDRESS`)
  - [ ] Clear **UNSUBSCRIBE** instructions
  - [ ] Zero prices, estimates, discounts, or delivery guarantees
- [ ] Replied from your test email asking **"How much does it cost?"** → verified Agent 6 logged a row in `Quotation Requests`, quoted **zero prices**, and explained Faraz reviews requirements personally.
- [ ] Replied from a second test thread with **"Unsubscribe / remove me"** → verified Agent 6 immediately added it to `Suppression List` and sent **zero further emails**.
- [ ] Tested booking a 15-minute discovery call on your Calendar → verified Agent 7 checked real Toronto slots, avoided conflicts, confirmed ONLY after verifying the actual Calendar event, and detected reschedule/cancellation on sync.
- [ ] Tested **Run Agent 7 — Sync Meetings & Send 8 AM Report** → verified you received the 8-section Daily Executive Report in your inbox.
- [ ] Tested **🛑 EMERGENCY STOP** and verified all triggers/agents immediately refused to send emails, then tested **✅ Resume System**.

---

## Phase 3: Legal & Compliance Sign-Off (CASL Canada & CAN-SPAM USA)

- [ ] `SENDER_PHYSICAL_ADDRESS` is set to a valid physical or mailing address in Toronto, Ontario, Canada (required by both CASL and CAN-SPAM).
- [ ] Confirmed that **publicly listed emails alone (`PUBLIC_EMAIL_ONLY`) are automatically blocked** by Agents 4 & 5 and will never receive automated outreach without recorded consent/inquiry evidence.
- [ ] Confirmed that **public procurement / tender notices (`MANUAL_BID_ONLY`)** are routed to `Active Project Requests` for Faraz's manual review and never receive automated bids.
- [ ] Rate limits reviewed (`MAX_OUTREACH_PER_HOUR`, `MAX_OUTREACH_PER_DAY`, `MAX_REPLIES_PER_HOUR`, `MAX_REPLIES_PER_DAY`) so Gmail free quotas are respected.
- [ ] Dedicated Google Sheet sharing permissions are set to **Private / Restricted (Owner only)**.

---

## Phase 4: One-Time Authorization Activation

1. Click **AI by Faraz → Install Autonomous Time Triggers** (installs 15-min Gmail/Calendar monitor, 2-hour Lead Pipeline, 8:00 AM Toronto Daily Report, and Monday Weekly SEO/Competitor Research).
2. Click **AI by Faraz → Complete One-Time Authorization (PRODUCTION)**.
3. Type **`FARAZ AHMED`** to record your one-time owner authorization timestamp in `ScriptProperties`, `Dashboard`, and `Activity Logs`.
4. Eligible routine operations (verified express-consent/active-inquiry outreach, inbox qualification, pricing escalation to `Quotation Requests`, calendar slot sharing, and 8:00 AM Toronto daily reports) will now run autonomously while you sleep or work—without needing individual email approvals!

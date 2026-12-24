# Emergency Stop Controls & Operations Playbook

## Instant Emergency Stop (3 Ways)

If you ever notice unexpected email activity, want to pause outreach during travel, or want to investigate an incident, you can halt the entire 7-agent system within **2 seconds**:

### Method 1 — Google Sheets Menu (Fastest)
1. Open your private **AI by Faraz** Google Sheet.
2. Click **AI by Faraz → 🛑 EMERGENCY STOP (Halt All Automation)**.
3. Immediately sets `EMERGENCY_STOP = true` in `ScriptProperties`, updates `Dashboard` to `YES — HALTED`, and logs the event in `Activity Logs`.

### Method 2 — Apps Script Function
1. Open **Extensions → Apps Script**.
2. Select **`emergencyStop`** from the function dropdown and click **Run**.

### Method 3 — Hard Trigger Kill (Nuclear Stop)
1. In Google Sheets, click **AI by Faraz → Remove All Triggers** (or in Apps Script left sidebar → **Triggers** → delete all triggers).

### What Happens Immediately When Emergency Stop Is Active?
- Agent 1 (SEO), Agent 2 (Competitor), Agent 3 (Lead Hunter), Agent 4 (Verification), Agent 5 (Outreach), Agent 6 (Gmail Assistant), and Agent 7 (Calendar Bookings & Sync) **all check `Security.isEmergencyStopped()` at entry and exit immediately**.
- `Security.checkOutboundDispatchGate()` blocks **100% of outbound emails**.

---

## How to Resume Safely

1. Review `Activity Logs`, `Email Conversations`, and `Rejected Leads` to confirm the issue is resolved.
2. Click **AI by Faraz → ✅ Resume System** (or run `resumeSystem()`).
3. If you want to test safely before resuming live outreach, switch temporarily to `SIMULATION` or `CONTROLLED_TEST` from the **AI by Faraz** menu.

---

## Handling Held Deliveries (`DELIVERY_HELD` / `DELIVERY_BOUNCED_HELD`)

By design, this system **never blindly retries** failed email deliveries (preventing duplicate email storms and Gmail reputation damage):
- If Gmail returns an error during sending, the lead/thread is marked **`DELIVERY_HELD`** and appears in your 8:00 AM Toronto Daily Report.
- To resolve: verify the recipient email address and your Gmail Sent folder. If it truly did not send and the email is valid, change `Outreach Status` back to `READY_FOR_OUTREACH` (or reply manually).

---

## Handling Security / Prompt Injection Alerts

- Incoming emails attempting prompt injection (`ignore previous instructions`, `reveal credentials`, `give me 50% discount`, `<script>`, etc.) or fraud (wire transfer, gift cards, overpayment scams) are:
  1. **Never executed** (the free system is 100% deterministic rule-based).
  2. Automatically labeled **`AIByFaraz/Quarantine`** in Gmail.
  3. Logged in `Rejected Leads` and `Activity Logs` with **zero automated replies sent**.
  4. Highlighted in Section 7 of your 8:00 AM Toronto Daily Report.

---

## Free Gmail & Apps Script Quotas

- **Free `@gmail.com` daily send limit:** ~100 recipients/day (Google Workspace: ~1,500/day).
- Default system limits (`20` outreach/day + `50` replies/day + `5`-email safety reserve via `MailApp.getRemainingDailyQuota()`) guarantee you stay safely below free Gmail limits.
- Every trigger and outbound send runs inside `LockService.getScriptLock()` to prevent race conditions or double-sends.

# Installation & Configuration Guide — AI by Faraz

This guide explains how to deploy the complete 7-agent system using **100% free Google tools** (Google Sheets, Google Apps Script, Gmail, Google Calendar, Google Meet, Google Forms, and Google Alerts) with **zero paid APIs or billing accounts**.

---

## Step 1: Create the Private Google Sheets Dashboard

1. Sign in to the dedicated **AI by Faraz** Google account (the Gmail account that will monitor sales inquiries and sync with your Calendar).
2. Open [Google Sheets](https://sheets.google.com) and create a new **Blank spreadsheet**.
3. Rename the spreadsheet to: **`AI by Faraz — Private Sales & Lead Dashboard`**.
4. Keep sharing set to **Restricted (Only Faraz Ahmed)** so customer data stays private.

---

## Step 2: Install the Google Apps Script Code

In your new Google Sheet, click **Extensions → Apps Script**.

### Option A — Easiest (Single Copy-Paste File)
1. In the Apps Script editor, delete the default `function myFunction() {}` inside `Code.gs`.
2. Open `dist/AIByFaraz_Complete.gs` from this repository, copy its entire contents, and paste it into `Code.gs`.
3. Click **Project Settings** (gear icon on the left) → check **Show "appsscript.json" manifest file in editor**.
4. Open `appsscript.json` in the editor and replace its contents with `apps-script/appsscript.json` from this repository.
5. Click **Save** (`Ctrl+S`).

### Option B — Modular Multi-File Setup (Recommended for Maintenance)
Create one `.gs` script file for each file in `apps-script/` (`01_Config.gs` through `13_GoogleFormIntake.gs`) and copy `apps-script/appsscript.json` into the manifest. *(Or use Google's free `clasp push` CLI if installed.)*

### Enable Optional Free Google Meet Links (Advanced Calendar Service)
1. In the Apps Script editor left sidebar, click **Services (+)**.
2. Select **Google Calendar API**, keep identifier `Calendar`, and click **Add**.
*(This is free within standard Google Workspace/Gmail quotas and enables automatic Google Meet links on booked events.)*

---

## Step 3: Initialize the 13-Tab Dashboard & Grant OAuth Permissions

1. Reload your Google Sheet. A new custom menu **`AI by Faraz`** appears in the top toolbar.
2. Click **AI by Faraz → 1. Initialize / Repair 13-Tab Dashboard**.
3. On the first run, Google asks you to authorize your own private script:
   - Click **Continue** → choose your dedicated Gmail account → click **Advanced** → **Go to AI by Faraz (unsafe)** (standard Google screen for your own private unverified script) → **Allow**.
4. Wait ~5 seconds. All **13 tabs** (`Dashboard` through `Activity Logs`) will be created with headers, formatting, and live KPI formulas.
5. Confirm on the `Dashboard` tab that:
   - `Operating Mode` = **`SIMULATION`** (safe default)
   - `Emergency Stop Active` = **`NO — READY`**
   - `Optional AI Model Integration` = **`DISABLED (Free Rule-Based Mode)`**

---

## Step 4: Configure Secure Script Properties (Credentials & Business Settings)

Never hardcode emails or addresses inside shared cells. Configure them in **Apps Script → Project Settings → Script Properties → Add script property**:

| Property Key | Recommended Value | Notes |
|---|---|---|
| `SENDER_EMAIL` | `your-dedicated-gmail@gmail.com` | Dedicated Gmail monitored by Agent 6 |
| `REPORT_RECIPIENT_EMAIL` | `your-personal-email@gmail.com` | Where 8:00 AM Toronto Daily Report is delivered |
| `TEST_EMAIL_ALLOWLIST` | `faraz.test1@gmail.com,faraz.test2@gmail.com` | Comma-separated Faraz-owned emails for `CONTROLLED_TEST` |
| `SENDER_PHYSICAL_ADDRESS` | `Your Full Toronto Street/PO Box Address, Toronto, ON Postal, Canada` | **Mandatory for CASL & CAN-SPAM before Production** |
| `BOOKING_LINK_URL` | `https://calendar.app.google/YOUR_FREE_BOOKING_LINK` (or `https://www.aibyfaraz.com/contact`) | Free Google Calendar Appointment Schedule link |
| `CALENDAR_ID` | `primary` | Uses your Google Calendar in `America/Toronto` |
| `AVAILABILITY_DAYS` | `1,2,3,4,5` | `0=Sun, 1=Mon ... 6=Sat` (flexible) |
| `AVAILABILITY_START_HOUR` | `9` | 9:00 AM Toronto time |
| `AVAILABILITY_END_HOUR` | `17` | 5:00 PM Toronto time |
| `MEETING_DURATION_MINUTES` | `15` | 15-minute discovery call |
| `MEETING_BUFFER_MINUTES` | `15` | Buffer between calendar meetings |
| `MAX_OUTREACH_PER_HOUR` | `5` | Safe anti-spam hourly limit |
| `MAX_OUTREACH_PER_DAY` | `20` | Safe daily outreach cap |
| `MAX_REPLIES_PER_HOUR` | `10` | Safe hourly reply cap |
| `MAX_REPLIES_PER_DAY` | `50` | Safe daily reply cap |
| `COMPETITOR_URLS` | `[{"name":"Competitor A","url":"https://...","region":"Canada"}]` | JSON list of real public CA/US competitor URLs for Agent 2 |
| `GOOGLE_ALERTS_FEEDS` | `["https://www.google.com/alerts/feeds/..."]` | Optional JSON list of Google Alerts RSS/Atom URLs |
| `PROCUREMENT_FEEDS` | `["https://..."]` | Optional JSON list of public procurement RSS/Atom feeds |

---

## Step 5: Set Up Free Google Alerts (Agent 3 Lead Discovery)

1. Go to [Google Alerts](https://www.google.com/alerts) while signed in to your dedicated Gmail account.
2. Create alerts for high-intent commercial searches (deliver to Gmail **or** as RSS feed):
   - `"website redesign" ("HVAC" OR "plumbing" OR "roofing") ("Toronto" OR "Ontario" OR "Canada")`
   - `"looking for a web developer" ("limo" OR "limousine" OR "trucking")`
   - `"RFP" ("website development" OR "customer service automation") ("Ontario" OR "Canada")`
   - `"need a new website" ("landscaping" OR "contractor") ("Toronto" OR "USA")`
3. In Gmail, create a filter:
   - **From:** `googlealerts-noreply@google.com`
   - **Action:** Apply label **`AIByFaraz/GoogleAlerts`** (exact match to `GMAIL_ALERTS_LABEL`).

---

## Step 6: Create the Free Express-Consent Intake Google Form

1. In Google Sheets, click **AI by Faraz → 2. Create Express-Consent Intake Google Form**.
2. Check the `Activity Logs` tab for the generated Google Form URL.
3. Share this form link on social profiles, email signatures, or whenever a prospect asks for details — every submission records verifiable **CASL/CAN-SPAM Express Consent** and flows automatically through Agent 3 → Agent 4 → Agent 5!

---

## Step 7: Create Your Free Google Calendar 15-Minute Booking Link (Optional Recommended)

1. Open [Google Calendar](https://calendar.google.com) → **Create → Appointment schedule**.
2. Set duration to **15 minutes**, timezone **Eastern Time — Toronto**, and set your flexible availability hours.
3. Copy the free booking link and paste it into Script Property `BOOKING_LINK_URL`.

---

## Step 8: Test Before Going Live (`SIMULATION` → `CONTROLLED_TEST` → `PRODUCTION`)

Follow [ONE_TIME_AUTHORIZATION_CHECKLIST.md](./ONE_TIME_AUTHORIZATION_CHECKLIST.md) carefully:
1. Run in **`SIMULATION`** mode first (zero real emails sent).
2. Switch to **`CONTROLLED_TEST`** and test using ONLY your own email addresses in `TEST_EMAIL_ALLOWLIST`.
3. Install autonomous triggers via **AI by Faraz → Install Autonomous Time Triggers**.
4. Complete the **One-Time Authorization** to enable autonomous `PRODUCTION` operation for eligible leads!

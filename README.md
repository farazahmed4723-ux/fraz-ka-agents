# AI by Faraz — Autonomous Lead Generation & Sales Management System

**Owner:** Faraz Ahmed  
**Website:** https://www.aibyfaraz.com  
**Location:** Toronto, Ontario, Canada (`America/Toronto`, DST-aware)  
**Target Markets:** Canada & USA  
**Technology Stack:** 100% Free Google Stack — Google Apps Script (V8), Google Sheets, Gmail, Google Calendar, Google Meet, Google Forms, Google Alerts (Zero paid APIs, zero paid hosting, zero billing accounts).

---

## System Architecture — 7 Interconnected Agents

| Agent | Module | Role & Key Guardrails |
|---|---|---|
| **Agent 1 — SEO Researcher** | `apps-script/05_Agent1_SEOResearcher.gs` | Read-only audit of `aibyfaraz.com` (never modifies site), technical SEO checks, CA/US commercial keywords & underserved niches, weekly recommendations. **Never invents search volumes or rankings.** |
| **Agent 2 — Competitor Intelligence** | `apps-script/06_Agent2_CompetitorIntel.gs` | Public read-only analysis of competing CA/US agencies (offers, positioning, acquisition methods, weaknesses, sales strategy) with **evidence URLs & research dates**. |
| **Agent 3 — Lead Hunter** | `apps-script/07_Agent3_LeadHunter.gs` | Ingests permitted public sources (Google Alerts via Gmail/RSS, public procurement RSS/notices, Google Forms express-consent intake). Separates `ACTIVE_BUYER` vs `SPECULATIVE_PROSPECT`; flags procurement notices as `MANUAL_BID_ONLY`. |
| **Agent 4 — Lead Verification** | `apps-script/08_Agent4_LeadVerification.gs` | Verifies business identity, live website, and email evidence; cross-checks independent sources; catches duplicates, expired deadlines, invalid/guessed emails, and fraud; splits `UNCERTAIN_REVIEW` leads for Faraz. **Never claims verification without evidence.** |
| **Agent 5 — Outreach Management** | `apps-script/09_Agent5_OutreachManager.gs` | Rule-based personalized outreach with strict **CASL & CAN-SPAM** enforcement. **A publicly available email alone never authorizes automatic outreach.** Enforces rate limits, one-time authorization, no bulk spam, no auto-tender bids, and holds failed deliveries without blind retries. |
| **Agent 6 — Gmail Sales Assistant** | `apps-script/10_Agent6_GmailAssistant.gs` | Monitors dedicated Gmail inbox 24/7 (including overnight). Qualifies requirements, shares verified `aibyfaraz.com` portfolio links, handles opt-outs immediately, skips OOO/auto-replies, quarantines prompt-injection/fraud, and **never quotes prices, estimates, discounts, or delivery guarantees**. Respects written-communication preference. |
| **Agent 7 — Meeting & Reporting Manager** | `apps-script/11_Agent7_MeetingAndReport.gs` | Integrates Google Calendar & Meet for 15-minute discovery calls using real available `America/Toronto` DST slots, prevents double bookings via `LockService`, confirms meetings **only after verifying an actual matching Calendar event**, detects cancellations/rescheduling, and emails Faraz a **Daily 8:00 AM Toronto Executive Report**. |

---

## Central Dashboard — 13 Private Google Sheets Tabs

Automatically created and formatted by running `setupDashboard()` (or clicking **AI by Faraz → 1. Initialize / Repair 13-Tab Dashboard**):

1. `Dashboard` (Live KPI formulas, Operating Mode, Emergency Stop status, Quota monitor)
2. `Lead Discovery`
3. `Verified Leads`
4. `Active Project Requests`
5. `Email Conversations`
6. `Interested Customers`
7. `Confirmed Meetings`
8. `Quotation Requests`
9. `Rejected Leads`
10. `Suppression List`
11. `Competitor Research`
12. `SEO Research`
13. `Activity Logs`

---

## Repository Structure

- `apps-script/` — Complete production Google Apps Script `.gs` source modules + `appsscript.json` manifest
- `dist/AIByFaraz_Complete.gs` — Optional single-file copy-paste bundle generated via `node scripts/bundle-gas.js`
- `test/gas-runtime-mock.js` — Local Google Apps Script V8 runtime simulator for testing exact `.gs` files offline
- `test/run-all.test.js` — Automated test suite (17 test suites covering all 15 required scenarios + extra safety checks)
- `scripts/run-simulation.js` — Full 7-agent simulation demo (zero live emails sent)
- `docs/INSTALLATION_AND_CONFIGURATION.md` — Full English setup guide
- `docs/ROMAN_URDU_SETUP_GUIDE.md` — Simple Roman Urdu setup & operation guide
- `docs/ONE_TIME_AUTHORIZATION_CHECKLIST.md` — Safe rollout from `SIMULATION` → `CONTROLLED_TEST` → `PRODUCTION`
- `docs/EMERGENCY_STOP_AND_OPERATIONS.md` — Emergency Stop, Resume, quota management, and incident handling
- `docs/DEPLOYMENT_READINESS_REPORT.md` — Test evidence, completed vs simulated vs remaining integrations

---

## Quick Local Verification (Requires Node.js 20+)

```powershell
# Run all 17 automated tests against the exact production .gs files
node --test test/run-all.test.js

# Run a full 7-agent SIMULATION demo (0 live emails sent)
node scripts/run-simulation.js

# Rebuild the single-file Apps Script copy-paste bundle
node scripts/bundle-gas.js
```

# Simple Roman Urdu Setup & Operation Guide — AI by Faraz

Assalam-o-Alaikum Faraz bhai! Yeh simple step-by-step Roman Urdu guide hai jis se aap apna poora **7-Agent Autonomous Lead Generation & Sales System** bilkul **FREE Google tools** (Google Sheets, Apps Script, Gmail, Calendar, Meet, Forms, Alerts) par chala sakte hain — bina kisi paid API ya hosting ke.

---

## Step 1: Private Google Sheet Banayein

1. Apne dedicated **AI by Faraz** Gmail account se login karein.
2. Google Sheets kholein aur ek nayi **Blank Spreadsheet** banayein.
3. Sheet ka naam rakhein: **`AI by Faraz — Private Sales & Lead Dashboard`**.
4. Sharing settings **Restricted (sirf aapke liye)** rakhein taake customer ka data safe rahe.

---

## Step 2: Script Code Paste Karein (Sab se Aasan Tarika)

1. Google Sheet ke upar menu mein **Extensions → Apps Script** par click karein.
2. Editor mein jo purana code (`function myFunction()`) likha hai usay delete kar dein.
3. Is project folder mein `dist/AIByFaraz_Complete.gs` file kholein, poora code copy karein aur `Code.gs` mein paste kar dein.
4. Left side par **Project Settings (gear icon)** par click karein aur **"Show appsscript.json manifest file in editor"** ko ON kar dein.
5. Editor mein `appsscript.json` kholein aur us mein `apps-script/appsscript.json` ka code copy-paste kar dein.
6. **Save (`Ctrl + S`)** dabayein.
7. *(Optional Google Meet link ke liye)* Left sidebar mein **Services (+)** par click karein → **Google Calendar API** add kar lein (yeh bilkul free hai).

---

## Step 3: 13-Tab Dashboard Banayein

1. Apni Google Sheet ko refresh (`F5`) karein. Upar menu mein ek naya tab **`AI by Faraz`** nazar aayega.
2. Click karein: **AI by Faraz → 1. Initialize / Repair 13-Tab Dashboard**.
3. Pehli dafa Google permission mangega:
   - **Continue** → apna Gmail select karein → **Advanced** → **Go to AI by Faraz (unsafe)** → **Allow**.
4. 5 second mein aapke saare **13 tabs** (`Dashboard`, `Lead Discovery`, `Verified Leads`, `Active Project Requests`, `Email Conversations`, `Interested Customers`, `Confirmed Meetings`, `Quotation Requests`, `Rejected Leads`, `Suppression List`, `Competitor Research`, `SEO Research`, `Activity Logs`) khud ban jayenge!
5. `Dashboard` tab check karein: default mode **`SIMULATION`** hoga (koi real email nahi jayegi jab tak aap allow na karein).

---

## Step 4: Apni Basic Settings (Script Properties) Set Karein

Apps Script editor mein **Project Settings → Script Properties → Add script property** mein yeh settings add karein:

- **`SENDER_EMAIL`** = Aapka dedicated Gmail address (jahan se assistant reply karega)
- **`REPORT_RECIPIENT_EMAIL`** = Aapka email jahan roz subah **8:00 AM Toronto time** par Daily Report aaye
- **`TEST_EMAIL_ALLOWLIST`** = Aapke apne 1 ya 2 test email addresses (comma laga kar, e.g. `test1@gmail.com,test2@gmail.com`)
- **`SENDER_PHYSICAL_ADDRESS`** = Aapka Toronto ka poora mailing/business address (Canada CASL aur USA CAN-SPAM law ke liye zaroori hai)
- **`BOOKING_LINK_URL`** = Aapka Google Calendar 15-minute Appointment Schedule link (ya `https://www.aibyfaraz.com/contact`)
- **`AVAILABILITY_START_HOUR`** = `9` (subah 9 baje Toronto time — aap apni marzi se badal sakte hain)
- **`AVAILABILITY_END_HOUR`** = `17` (shaam 5 baje Toronto time)
- **`COMPETITOR_URLS`** = Jin Canada/USA agencies ko research karna hai unke URLs JSON format mein

---

## Step 5: Free Google Alerts aur Express-Consent Form Setup

1. **Google Form:** Google Sheet mein click karein **AI by Faraz → 2. Create Express-Consent Intake Google Form**. Form ka link `Activity Logs` tab mein aa jayega. Jo bhi client yeh form bharega, uska CASL/CAN-SPAM express consent record ho kar auto-verify aur follow-up ho jayega.
2. **Google Alerts:** [google.com/alerts](https://www.google.com/alerts) par ja kar `"website redesign" Toronto`, `"HVAC" "new website"`, `"limo website"`, `"RFP website Ontario"` jaise alerts banayein aur Gmail filter bana kar un par **`AIByFaraz/GoogleAlerts`** label laga dein.

---

## Step 6: 3-Stage Safe Launch (Pehle Test, Phir Autonomous Mode)

1. **Stage 1 — SIMULATION (Default):**
   - Click karein **AI by Faraz → Run Full Pipeline**.
   - Koi real email nahi jayegi, sirf sheet mein aur `Activity Logs` mein check karein ke sab sahi chal raha hai.
2. **Stage 2 — CONTROLLED TEST (Sirf Aapke Apne Emails):**
   - Click karein **AI by Faraz → Switch Mode: CONTROLLED_TEST**.
   - Apne test email se Google Form submit karein ya apne dedicated Gmail par ek email bhejein:
     - Price pooch kar dekhein → Assistant **kabhi price nahi batayega**, bolega ke Faraz khud requirements dekh kar quotation denge, aur `Quotation Requests` tab mein entry kar dega.
     - "Unsubscribe" likh kar reply karein → Assistant foran `Suppression List` mein add kar dega aur dobara kabhi email nahi karega.
3. **Stage 3 — One-Time Authorization (Autonomous Production):**
   - Jab test 100% pass ho jaye:
   - Click karein **AI by Faraz → Install Autonomous Time Triggers** (yeh har 15 minute Gmail check, har 2 ghante lead pipeline, roz subah 8 AM Toronto report, aur har Monday weekly SEO/Competitor audit laga dega).
   - Click karein **AI by Faraz → Complete One-Time Authorization (PRODUCTION)** aur confirmation box mein **`FARAZ AHMED`** likh kar OK karein.
   - Ab system raat ko sote waqt aur kaam ke dauran khud eligible routine emails aur meetings handle karega aur roz subah 8 AM Toronto time aap ko report bhejega!

---

## Emergency Stop (Foran Rokne Ka Tarika)

Agar kabhi bhi system ko foran rokna ho:
- Google Sheet mein click karein: **AI by Faraz → 🛑 EMERGENCY STOP (Halt All Automation)**.
- Usi second saari emails, replies, aur agents ruk jayenge!
- Dobara chalane ke liye click karein: **AI by Faraz → ✅ Resume System**.

---

## Zaroori Rules Jo System Khud Follow Karta Hai

- **Koi Price Ya Discount Nahi:** Assistant kabhi price, estimate, discount ya delivery guarantee nahi deta.
- **Public Email Par Auto-Spam Nahi:** Sirf public email milne se system khud outreach nahi bhejta — CASL/CAN-SPAM consent evidence zaroori hai.
- **Tenders Par Auto-Bid Nahi:** Government/public procurement notices sirf `Active Project Requests` mein Faraz ke manual review ke liye aate hain.
- **Double Booking Nahi:** Calendar mein real slot check aur verify kiye baghair koi meeting `CONFIRMED` nahi hoti.
- **Aapki Website Modify Nahi Hoti:** Agent 1 sirf read-only check karta hai.

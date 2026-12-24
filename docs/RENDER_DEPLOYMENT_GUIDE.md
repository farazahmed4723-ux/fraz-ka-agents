# Render Deployment Guide (Hybrid Free Architecture) — AI by Faraz

Yeh guide **Hybrid 100% Free Architecture** ke liye hai:
- **Render (Free Web Service):** Aapka password-protected live **Web Dashboard & Control Panel** (`https://ai-by-faraz-sales-control-panel.onrender.com`).
- **Google Apps Script (Free 24/7 Cloud Engine):** Raat ko sote waqt bhi Gmail, Google Sheets (13 tabs), Google Calendar, Google Meet, Google Forms, aur 8:00 AM Toronto report chalata hai (kabhi sleep nahi hota!).

---

## Step 1: GitHub Repository Par Push Karein

Is folder (`faraz ai agent`) mein git initialize karke apne **private GitHub repo** par push karein:

```powershell
git init
git add .
git commit -m "AI by Faraz 7-Agent Autonomous Sales System + Render Control Panel"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-by-faraz-sales-agent.git
git push -u origin main
```

---

## Step 2: Render Par Free Deploy Karein (1-Click Blueprint)

1. [dashboard.render.com](https://dashboard.render.com) par login karein.
2. **New + → Blueprint** click karein (ya **New + → Web Service**).
3. Apna GitHub repo (`ai-by-faraz-sales-agent`) select karein — Render khud `render.yaml` read kar lega!
   - **Runtime:** Node (`node server/index.js`)
   - **Plan:** Free (`$0/month`)
   - **Health Check Path:** `/health`
4. Render automatically secure `DASHBOARD_PASSWORD` aur `SESSION_SECRET` generate kar dega (aap **Render → Environment** tab mein `DASHBOARD_PASSWORD` dekh ya apni marzi ka password set kar sakte hain).
5. **Apply / Create Web Service** par click karein — ~45 seconds mein aapka live Render URL ready ho jayega!

> **Day-1 Ready:** Jaise hi Render deploy hota hai, aap login karke **Render Simulation Sandbox** mein foran saare 13 tabs, 7 agents, 8 AM report preview, Guardrail Tester, aur Emergency Stop live test kar sakte hain (zero real emails bheje baghair)!

---

## Step 3: Render Dashboard Ko Apni Live Google Sheet Se Connect Karein (Optional — 2 Minutes)

Jab aap apni Google Sheet mein `dist/AIByFaraz_Complete.gs` paste kar chuke hon:

1. Google Apps Script editor mein **Project Settings → Script Properties** mein add karein:
   - `BRIDGE_API_KEY` = koi bhi 24+ character strong secret password (for example: `faraz_bridge_2026_secret_987654`)
2. Apps Script mein upar right side **Deploy → New deployment** click karein:
   - Type: **Web app**
   - Execute as: **Me (`faraz.ahmed5281@gmail.com`)**
   - Who has access: **Anyone** *(safe kyunke `14_WebBridge.gs` har request par exact `BRIDGE_API_KEY` verify karta hai!)*
   - **Deploy** click karein aur **Web App URL** (`https://script.google.com/macros/s/.../exec`) copy karein.
3. Render dashboard → **Environment** tab mein yeh 2 env vars add karke Save karein:
   - `GAS_WEB_APP_URL` = aapka copied Google Apps Script Web App URL
   - `GAS_BRIDGE_TOKEN` = wahi exact `BRIDGE_API_KEY`
4. Render redeploy hoga aur ab badge **`LIVE Google Sheet Bridge`** green dikhayega — ab aap apne Render URL se direct apni live 13-tab Google Sheet control kar sakte hain!

/**
 * server/index.js
 * Zero-dependency Node.js Web Control Panel & Dashboard for Render (Free Tier).
 *
 * HYBRID FREE ARCHITECTURE:
 * - Connects securely to Faraz's 24/7 Google Apps Script backend when
 *   GAS_WEB_APP_URL + GAS_BRIDGE_TOKEN env vars are configured.
 * - Falls back seamlessly to an isolated in-memory SIMULATION engine running the
 *   exact production apps-script/*.gs modules so the Render URL works immediately
 *   on Day 1 without sending any real emails.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { createGasSandbox } = require('../test/gas-runtime-mock');

const PORT = parseInt(process.env.PORT || '3000', 10);
const HOST = process.env.HOST || '0.0.0.0';
const GAS_WEB_APP_URL = (process.env.GAS_WEB_APP_URL || '').trim();
const GAS_BRIDGE_TOKEN = (process.env.GAS_BRIDGE_TOKEN || '').trim();
const BRIDGE_ENABLED = !!(GAS_WEB_APP_URL && GAS_BRIDGE_TOKEN);

const DASHBOARD_PASSWORD = (process.env.DASHBOARD_PASSWORD || '').trim() ||
  (process.env.NODE_ENV === 'production' ? '' : 'faraz-local-dev');

const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const COOKIE_NAME = 'aibyfaraz_session';

const PUBLIC_INDEX = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');

// =========================================================================
// STANDALONE SIMULATION ENGINE (EXACT PRODUCTION .gs MODULES, ZERO EMAILS)
// =========================================================================
let simCtx = null;

function initSimulationSandbox() {
  const ctx = createGasSandbox({ ownEmail: 'faraz.ahmed5281@gmail.com' });
  ctx.env.setupDashboard();
  ctx.env.AppConfig.setMany({
    SENDER_EMAIL: 'faraz.ahmed5281@gmail.com',
    REPORT_RECIPIENT_EMAIL: 'faraz.ahmed5281@gmail.com',
    TEST_EMAIL_ALLOWLIST: 'faraz.ahmed5281@gmail.com',
    COMPETITOR_URLS: JSON.stringify([
      { name: 'GTA Web Studio (Sample)', url: 'https://gta-competitor.example', region: 'Canada' },
      { name: 'Midwest Trades Agency (Sample)', url: 'https://midwest-competitor.example', region: 'USA' }
    ])
  });

  // Safe mock public responses for simulation preview
  ctx.registerUrlMock('https://www.aibyfaraz.com/robots.txt', { status: 200, body: 'User-Agent: *\nAllow: /\nSitemap: https://www.aibyfaraz.com/sitemap.xml' });
  ctx.registerUrlMock('https://www.aibyfaraz.com/sitemap.xml', {
    status: 200,
    body: '<urlset><url><loc>https://www.aibyfaraz.com</loc></url><url><loc>https://www.aibyfaraz.com/ai-front-desk</loc></url><url><loc>https://www.aibyfaraz.com/portfolio/elite-class-limo</loc></url><url><loc>https://www.aibyfaraz.com/portfolio/stn-trucking-ltd</loc></url></urlset>'
  });
  ctx.registerUrlMock('https://www.aibyfaraz.com', {
    status: 200,
    body: '<html><head><title>AI Front Desk & Web Development Toronto | AI by Faraz</title><meta name="description" content="AI Front Desk, website development and business automation for Toronto and GTA businesses."><link rel="canonical" href="https://www.aibyfaraz.com"><meta name="viewport" content="width=device-width"><meta property="og:title" content="AI by Faraz"><script type="application/ld+json">{}</script></head><body><h1>Turn missed calls into new business opportunities.</h1></body></html>'
  });
  ctx.registerUrlMock('https://gta-competitor.example', {
    status: 200,
    body: '<html><head><title>GTA Web Studio</title></head><body><h1>Custom WordPress Websites Toronto</h1><a href="/contact">Contact Us</a></body></html>'
  });
  ctx.registerUrlMock('https://midwest-competitor.example', {
    status: 200,
    body: '<html><head><title>Midwest Trades Agency</title></head><body><h1>Web Design & PPC for Contractors</h1><a href="/book">Schedule a Call</a></body></html>'
  });
  ctx.registerUrlMock('https://yorklimo.example.ca', {
    status: 200,
    body: '<html><title>York Executive Limo</title><body>York Executive Limo Toronto — bookings@yorklimo.example.ca</body></html>'
  });
  ctx.registerUrlMock('https://public-hvac.example.ca', {
    status: 200,
    body: '<html><title>Public HVAC Co</title><body>Public HVAC Co — info@public-hvac.example.ca</body></html>'
  });

  // Seed initial simulation activity so the Render dashboard has live KPIs immediately
  ctx.env.runAgent1WeeklySEO();
  ctx.env.runAgent2CompetitorIntel();
  ctx.addInboxThread({
    id: 'sim-thr-pricing',
    messages: [{
      id: 'sim-msg-1',
      from: 'Jordan Patel <jordan@northplumbing.ca>',
      subject: 'Pricing for plumbing website + AI front desk?',
      body: 'Hi, how much would a plumbing website and after-hours AI front desk cost? I prefer written details by email.'
    }]
  });
  ctx.env.runAutonomousSalesCycle({
    candidates: [
      {
        sourceType: 'GOOGLE_FORM_INBOUND',
        businessName: 'York Executive Limo',
        industry: 'Limousine',
        location: 'Toronto, Canada',
        websiteUrl: 'https://yorklimo.example.ca',
        contactName: 'Tariq',
        contactEmail: 'bookings@yorklimo.example.ca',
        emailSource: 'DIRECT_FORM_SUBMISSION',
        requirementSummary: 'Need limousine website redesign with online airport booking and AI chatbot',
        consentBasis: 'EXPRESS_CONSENT',
        consentEvidence: 'Google Form Express Consent #001',
        evidenceUrl: 'https://yorklimo.example.ca'
      },
      {
        sourceType: 'GOOGLE_ALERT_EMAIL',
        businessName: 'Public HVAC Co',
        industry: 'HVAC',
        location: 'Mississauga, Canada',
        websiteUrl: 'https://public-hvac.example.ca',
        contactEmail: 'info@public-hvac.example.ca',
        emailSource: 'PUBLIC_WEBSITE',
        requirementSummary: 'HVAC contractor in Mississauga',
        consentBasis: 'PUBLIC_EMAIL_ONLY',
        consentEvidence: '',
        evidenceUrl: 'https://public-hvac.example.ca'
      }
    ]
  });

  return ctx;
}

function getSimCtx() {
  if (!simCtx) simCtx = initSimulationSandbox();
  return simCtx;
}

// =========================================================================
// AUTH & COOKIE HELPERS
// =========================================================================
function signSessionToken(payloadStr) {
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payloadStr).digest('hex');
  return Buffer.from(payloadStr).toString('base64url') + '.' + sig;
}

function verifySessionCookie(req) {
  if (!DASHBOARD_PASSWORD) return false;
  const raw = req.headers.cookie || '';
  const match = raw.split(';').map(s => s.trim()).find(s => s.startsWith(COOKIE_NAME + '='));
  if (!match) return false;
  const token = match.slice(COOKIE_NAME.length + 1);
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const payloadStr = Buffer.from(parts[0], 'base64url').toString('utf8');
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payloadStr).digest('hex');
  const a = Buffer.from(parts[1]);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(payloadStr);
    return data && data.exp > Date.now();
  } catch {
    return false;
  }
}

function constantTimeEquals(a, b) {
  const ba = Buffer.from(String(a || ''));
  const bb = Buffer.from(String(b || ''));
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 100000) {
        req.destroy();
        reject(new Error('Request body too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
  });
}

function sendJson(res, statusCode, obj, extraHeaders = {}) {
  const body = JSON.stringify(obj);
  res.writeHead(statusCode, Object.assign({
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    'Cache-Control': 'no-store'
  }, extraHeaders));
  res.end(body);
}

// =========================================================================
// ACTION DISPATCHER (LIVE GAS BRIDGE OR BUILT-IN SIMULATION SANDBOX)
// =========================================================================
async function executeBackendAction(action, params = {}) {
  if (BRIDGE_ENABLED) {
    const resp = await fetch(GAS_WEB_APP_URL, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: GAS_BRIDGE_TOKEN, action, params })
    });
    const text = await resp.text();
    try {
      const parsed = JSON.parse(text);
      parsed.backendSource = 'LIVE_GOOGLE_APPS_SCRIPT_BRIDGE';
      return parsed;
    } catch {
      return { ok: false, error: 'Bridge returned non-JSON response (HTTP ' + resp.status + '). Verify GAS Web App deployment access.' };
    }
  }

  // Standalone Simulation Mode on Render
  const ctx = getSimCtx();
  if (action === 'testGuardrail') {
    const sampleText = String(params.text || '');
    const analysis = ctx.env.AIAdapter.analyzeInboundEmail(params.subject || 'Inquiry', sampleText);
    return {
      ok: true,
      backendSource: 'RENDER_SIMULATION_SANDBOX',
      analysis: JSON.parse(JSON.stringify(analysis))
    };
  }
  if (action === 'resetSimulation') {
    simCtx = initSimulationSandbox();
    const st = JSON.parse(JSON.stringify(simCtx.env.WebBridge.getStatusPayload()));
    st.backendSource = 'RENDER_SIMULATION_SANDBOX';
    return st;
  }

  const rawResult = ctx.env.WebBridge.handleAction(action, params);
  const result = JSON.parse(JSON.stringify(rawResult));
  result.backendSource = 'RENDER_SIMULATION_SANDBOX';
  return result;
}

function createServer() {
  return http.createServer(async (req, res) => {
    const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = urlObj.pathname;

    // 1. Render Health Check (public, no secrets exposed)
    if (pathname === '/health' && req.method === 'GET') {
      return sendJson(res, 200, {
        ok: true,
        service: 'ai-by-faraz-sales-control-panel',
        bridgeConnected: BRIDGE_ENABLED,
        timestamp: new Date().toISOString()
      });
    }

    // 2. Serve Web UI
    if (pathname === '/' && req.method === 'GET') {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'no-referrer'
      });
      res.end(PUBLIC_INDEX);
      return;
    }

    // 3. Auth status & login/logout
    if (pathname === '/api/auth/status' && req.method === 'GET') {
      return sendJson(res, 200, {
        authenticated: verifySessionCookie(req),
        passwordConfigured: !!DASHBOARD_PASSWORD,
        bridgeConnected: BRIDGE_ENABLED
      });
    }

    if (pathname === '/api/auth/login' && req.method === 'POST') {
      if (!DASHBOARD_PASSWORD) {
        return sendJson(res, 503, { ok: false, error: 'DASHBOARD_PASSWORD env var is not configured on Render.' });
      }
      try {
        const body = await readJsonBody(req);
        if (!constantTimeEquals(body.password, DASHBOARD_PASSWORD)) {
          return sendJson(res, 401, { ok: false, error: 'Invalid dashboard password.' });
        }
        const token = signSessionToken(JSON.stringify({ u: 'faraz', exp: Date.now() + 12 * 3600 * 1000 }));
        const secureFlag = process.env.NODE_ENV === 'production' ? '; Secure' : '';
        return sendJson(res, 200, { ok: true }, {
          'Set-Cookie': `${COOKIE_NAME}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=43200${secureFlag}`
        });
      } catch (e) {
        return sendJson(res, 400, { ok: false, error: e.message });
      }
    }

    if (pathname === '/api/auth/logout' && req.method === 'POST') {
      return sendJson(res, 200, { ok: true }, {
        'Set-Cookie': `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`
      });
    }

    // 4. Protected API Routes
    if (pathname.startsWith('/api/')) {
      if (!verifySessionCookie(req)) {
        return sendJson(res, 401, { ok: false, error: 'Unauthorized. Please log in.' });
      }

      try {
        if (pathname === '/api/status' && req.method === 'GET') {
          const data = await executeBackendAction('status');
          return sendJson(res, 200, data);
        }
        if (pathname === '/api/tab' && req.method === 'GET') {
          const tab = urlObj.searchParams.get('name') || 'Verified Leads';
          const limit = urlObj.searchParams.get('limit') || '100';
          const data = await executeBackendAction('tab', { tab, limit });
          return sendJson(res, 200, data);
        }
        if (pathname === '/api/report-preview' && req.method === 'GET') {
          const data = await executeBackendAction('dailyReportPreview');
          return sendJson(res, 200, data);
        }
        if (pathname === '/api/action' && req.method === 'POST') {
          const body = await readJsonBody(req);
          const allowedActions = [
            'emergencyStop', 'resumeSystem', 'setModeSimulation', 'setModeControlledTest',
            'runAgent1WeeklySEO', 'runAgent2CompetitorIntel', 'runAutonomousSalesCycle',
            'runControlledSelfTest', 'runDailyMorningReport', 'testGuardrail', 'resetSimulation'
          ];
          if (!allowedActions.includes(body.action)) {
            return sendJson(res, 400, { ok: false, error: 'Action not allowed: ' + body.action });
          }
          const data = await executeBackendAction(body.action, body.params || {});
          return sendJson(res, 200, data);
        }
      } catch (err) {
        return sendJson(res, 500, { ok: false, error: err.message });
      }
    }

    sendJson(res, 404, { ok: false, error: 'Not found' });
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(PORT, HOST, () => {
    console.log(`AI by Faraz Control Panel listening on http://${HOST}:${PORT}`);
    console.log(`Backend mode: ${BRIDGE_ENABLED ? 'LIVE Google Apps Script Bridge' : 'Built-in 7-Agent SIMULATION Sandbox (0 real emails)'}`);
  });
}

module.exports = { createServer };

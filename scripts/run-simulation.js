/**
 * scripts/run-simulation.js
 * Runs a complete, safe SIMULATION-mode demonstration executing all 7 connected agents
 * against the real production Google Apps Script code, printing the 8:00 AM Toronto report
 * and dashboard KPI summary with zero live emails transmitted.
 */

const { createGasSandbox } = require('../test/gas-runtime-mock');

function main() {
  const ctx = createGasSandbox({ ownEmail: 'assistant@aibyfaraz.com' });
  ctx.env.setupDashboard();
  ctx.env.AppConfig.setMany({
    SENDER_EMAIL: 'assistant@aibyfaraz.com',
    REPORT_RECIPIENT_EMAIL: 'faraz.owner@aibyfaraz.com',
    SENDER_PHYSICAL_ADDRESS: '123 Bay Street, Suite 400, Toronto, ON M5J 2N8, Canada',
    COMPETITOR_URLS: JSON.stringify([
      { name: 'GTA Web Studio (Simulated Sample)', url: 'https://gta-competitor.example', region: 'Canada' },
      { name: 'Midwest Trades Agency (Simulated Sample)', url: 'https://midwest-competitor.example', region: 'USA' }
    ])
  });

  // Register mock HTML for offline simulation demonstration
  ctx.registerUrlMock('https://www.aibyfaraz.com/robots.txt', { status: 200, body: 'User-Agent: *\nAllow: /\nSitemap: https://www.aibyfaraz.com/sitemap.xml' });
  ctx.registerUrlMock('https://www.aibyfaraz.com/sitemap.xml', {
    status: 200,
    body: '<urlset><url><loc>https://www.aibyfaraz.com</loc></url><url><loc>https://www.aibyfaraz.com/ai-front-desk</loc></url><url><loc>https://www.aibyfaraz.com/portfolio/elite-class-limo</loc></url></urlset>'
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

  console.log('=== AI BY FARAZ — FULL 7-AGENT SIMULATION RUN ===');
  console.log('Operating Mode:', ctx.env.AppConfig.getMode());

  const a1 = ctx.env.runAgent1WeeklySEO();
  const a2 = ctx.env.runAgent2CompetitorIntel();

  ctx.addInboxThread({
    id: 'sim-thr-pricing',
    messages: [{
      id: 'sim-msg-1',
      from: 'Jordan Patel <jordan@northplumbing.ca>',
      subject: 'Pricing for plumbing website + AI front desk?',
      body: 'Hi, how much would a plumbing website and after-hours AI front desk cost? I prefer written details by email.'
    }]
  });

  const cycle = ctx.env.runAutonomousSalesCycle({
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

  const dailyReport = ctx.env.runDailyMorningReport();

  console.log('\n--- SUMMARY ---');
  console.log('Agent 1 (SEO):', a1.findingsCount, 'findings');
  console.log('Agent 2 (Competitors):', a2.analyzedCount, 'agencies analyzed');
  console.log('Agent 3 (Lead Hunter):', cycle.agent3.discoveredCount, 'leads discovered');
  console.log('Agent 4 (Verification):', JSON.stringify(cycle.agent4.stats));
  console.log('Agent 5 (Outreach):', JSON.stringify(cycle.agent5.summary));
  console.log('Agent 6 (Gmail Assistant):', cycle.agent6.scanned, 'thread(s) scanned');
  console.log('Live Emails Sent (MUST BE 0 IN SIMULATION):', ctx.gmailState.sentEmails.length + ctx.gmailState.sentReplies.length);

  console.log('\n--- DAILY 8:00 AM TORONTO REPORT PREVIEW ---\n');
  console.log(dailyReport.report.body);
}

main();

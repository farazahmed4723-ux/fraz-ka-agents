/**
 * 12_Orchestrator.gs
 * Top-level Google Apps Script entry points, custom Google Sheets menu,
 * automated trigger installation (all America/Toronto), Emergency Stop / Resume,
 * One-Time Production Authorization, Simulation runner, and Controlled Test runner.
 */

function onOpen() {
  try {
    var ui = SpreadsheetApp.getUi();
    ui.createMenu('AI by Faraz')
      .addItem('1. Initialize / Repair 13-Tab Dashboard', 'setupDashboard')
      .addItem('2. Create Express-Consent Intake Google Form', 'createLeadIntakeForm')
      .addSeparator()
      .addItem('Run Full Pipeline (Agents 3 → 4 → 5 → 6 → 7)', 'runAutonomousSalesCycle')
      .addItem('Run Agent 1 — Weekly SEO Audit (Read-Only)', 'runAgent1WeeklySEO')
      .addItem('Run Agent 2 — Competitor Intelligence', 'runAgent2CompetitorIntel')
      .addItem('Run Agent 6 — Gmail Inbox Monitor Now', 'runAgent6GmailMonitor')
      .addItem('Run Agent 7 — Sync Meetings & Send 8 AM Report', 'runDailyMorningReport')
      .addSeparator()
      .addItem('Install Autonomous Time Triggers', 'installAllTriggers')
      .addItem('Remove All Triggers', 'removeAllTriggers')
      .addSeparator()
      .addItem('Switch Mode: SIMULATION (Safe Default)', 'setModeSimulation')
      .addItem('Switch Mode: CONTROLLED_TEST (Own Emails Only)', 'setModeControlledTest')
      .addItem('Run Controlled Self-Test (To Faraz Email Only)', 'runControlledSelfTest')
      .addItem('Complete One-Time Authorization (PRODUCTION)', 'promptProductionAuthorization')
      .addSeparator()
      .addItem('🛑 EMERGENCY STOP (Halt All Automation)', 'emergencyStopUI')
      .addItem('✅ Resume System', 'resumeSystemUI')
      .addToUi();
  } catch (e) {
    // Non-UI execution context (triggers / headless test)
  }
}

function setupDashboard() {
  return SheetStore.setupAllSheets();
}

function runAgent1WeeklySEO() {
  return Agent1_SEOResearcher.runWeeklyAudit();
}

function runAgent2CompetitorIntel() {
  return Agent2_CompetitorIntel.runCompetitorResearch();
}

function runAgent3LeadHunt(candidates) {
  return Agent3_LeadHunter.runLeadHunt(candidates);
}

function runAgent4Verification(nowDate) {
  return Agent4_LeadVerification.runVerificationBatch(nowDate);
}

function runAgent5Outreach(nowDate) {
  return Agent5_OutreachManager.runOutreachBatch(nowDate);
}

function runAgent6GmailMonitor(nowDate) {
  return Agent6_GmailAssistant.runInboxMonitor(nowDate);
}

function runAgent7MeetingSync(nowDate) {
  return Agent7_MeetingAndReport.syncConfirmedMeetings(nowDate);
}

function runDailyMorningReport(nowDate) {
  return Agent7_MeetingAndReport.sendDailyMorningReport(nowDate);
}

/**
 * Connected end-to-end operational pipeline:
 * Agent 3 (Hunt) -> Agent 4 (Verify) -> Agent 5 (Outreach) -> Agent 6 (Gmail) -> Agent 7 (Meeting Sync)
 */
function runAutonomousSalesCycle(options) {
  var opts = options || {};
  if (Security.isEmergencyStopped()) {
    SheetStore.logActivity('ORCHESTRATOR', 'CYCLE_SKIPPED', 'STOPPED', 'Emergency stop active — full cycle halted.');
    return { skipped: true, reason: 'EMERGENCY_STOP' };
  }

  var a3 = Agent3_LeadHunter.runLeadHunt(opts.candidates);
  var a4 = Agent4_LeadVerification.runVerificationBatch(opts.nowDate);
  var a5 = Agent5_OutreachManager.runOutreachBatch(opts.nowDate);
  var a6 = Agent6_GmailAssistant.runInboxMonitor(opts.nowDate);
  var a7 = Agent7_MeetingAndReport.syncConfirmedMeetings(opts.nowDate);

  SheetStore.refreshDashboardStatus();
  return {
    skipped: false,
    agent3: a3,
    agent4: a4,
    agent5: a5,
    agent6: a6,
    agent7: a7
  };
}

/**
 * Installs free Google Apps Script time-driven triggers for 24/7 autonomous operation:
 * - Every 15 minutes: Agent 6 (Gmail Sales Assistant) + Agent 7 (Calendar Sync)
 * - Every 2 hours: Agent 3 (Lead Hunter) + Agent 4 (Verification) + Agent 5 (Outreach)
 * - Daily at 8:00 AM America/Toronto: Agent 7 (Daily Executive Report)
 * - Weekly (Mondays at 7:00 AM America/Toronto): Agent 1 (SEO Audit) & Agent 2 (Competitor Intel)
 */
function installAllTriggers() {
  removeAllTriggers();

  ScriptApp.newTrigger('runAgent6AndMeetingSyncTrigger')
    .timeBased()
    .everyMinutes(15)
    .create();

  ScriptApp.newTrigger('runLeadPipelineTrigger')
    .timeBased()
    .everyHours(2)
    .create();

  ScriptApp.newTrigger('runDailyMorningReport')
    .timeBased()
    .inTimezone(AppConfig.TIMEZONE)
    .atHour(8)
    .everyDays(1)
    .create();

  ScriptApp.newTrigger('runWeeklyResearchTrigger')
    .timeBased()
    .inTimezone(AppConfig.TIMEZONE)
    .onWeekDay(ScriptApp.WeekDay.MONDAY)
    .atHour(7)
    .create();

  SheetStore.logActivity('ORCHESTRATOR', 'TRIGGERS_INSTALLED', 'OK', 'Installed 15-min Gmail/Calendar, 2-hour Lead Pipeline, 8 AM Toronto Daily Report, and Weekly Monday Research triggers.');
  return { installed: 4 };
}

function removeAllTriggers() {
  var existing = ScriptApp.getProjectTriggers();
  existing.forEach(function (t) {
    ScriptApp.deleteTrigger(t);
  });
  SheetStore.logActivity('ORCHESTRATOR', 'TRIGGERS_REMOVED', 'OK', 'Removed ' + existing.length + ' existing trigger(s).');
  return { removed: existing.length };
}

function runAgent6AndMeetingSyncTrigger() {
  if (Security.isEmergencyStopped()) return;
  Agent6_GmailAssistant.runInboxMonitor();
  Agent7_MeetingAndReport.syncConfirmedMeetings();
}

function runLeadPipelineTrigger() {
  if (Security.isEmergencyStopped()) return;
  Agent3_LeadHunter.runLeadHunt();
  Agent4_LeadVerification.runVerificationBatch();
  Agent5_OutreachManager.runOutreachBatch();
}

function runWeeklyResearchTrigger() {
  if (Security.isEmergencyStopped()) return;
  Agent1_SEOResearcher.runWeeklyAudit();
  Agent2_CompetitorIntel.runCompetitorResearch();
}

// =========================================================================
// OPERATING MODE, ONE-TIME AUTHORIZATION & EMERGENCY STOP CONTROLS
// =========================================================================

function setModeSimulation() {
  AppConfig.set('OPERATING_MODE', AppConfig.OPERATING_MODES.SIMULATION);
  SheetStore.refreshDashboardStatus();
  SheetStore.logActivity('ORCHESTRATOR', 'MODE_CHANGE', 'SIMULATION', 'Switched to SIMULATION mode.');
}

function setModeControlledTest(allowlistCsv) {
  if (allowlistCsv) {
    AppConfig.set('TEST_EMAIL_ALLOWLIST', allowlistCsv);
  }
  AppConfig.set('OPERATING_MODE', AppConfig.OPERATING_MODES.CONTROLLED_TEST);
  SheetStore.refreshDashboardStatus();
  SheetStore.logActivity('ORCHESTRATOR', 'MODE_CHANGE', 'CONTROLLED_TEST', 'Switched to CONTROLLED_TEST mode.');
}

/**
 * Safe end-to-end controlled self-test sending ONLY to Faraz's own allowlisted email.
 * Runs Agent 1 live read-only SEO audit, verifies safety blocks, sends 1 controlled test
 * outreach email + 1 Daily 8 AM Report preview to REPORT_RECIPIENT_EMAIL (allowlisted).
 */
function runControlledSelfTest() {
  var testEmail = Security.normalizeEmail(AppConfig.get('REPORT_RECIPIENT_EMAIL') || AppConfig.get('SENDER_EMAIL'));
  if (!testEmail || !Security.isValidEmailFormat(testEmail)) {
    throw new Error('Configure SENDER_EMAIL and REPORT_RECIPIENT_EMAIL before running Controlled Self-Test.');
  }
  setModeControlledTest(testEmail);
  var seo = Agent1_SEOResearcher.runWeeklyAudit();
  var hunt = Agent3_LeadHunter.runLeadHunt([{
    sourceType: 'GOOGLE_FORM_INBOUND',
    buyerClassification: 'ACTIVE_BUYER',
    businessName: 'AI by Faraz Self-Test Lead',
    industry: 'Limousine',
    location: 'Toronto, Canada',
    websiteUrl: 'https://www.aibyfaraz.com',
    contactName: 'Faraz (Controlled Test)',
    contactEmail: testEmail,
    emailSource: 'DIRECT_FORM_SUBMISSION',
    serviceNeeded: 'Website development',
    requirementSummary: 'Controlled self-test inquiry for website development & AI front desk verification',
    consentBasis: 'EXPRESS_CONSENT',
    consentEvidence: 'Owner Controlled Self-Test @ ' + AppConfig.nowTorontoISO(),
    evidenceUrl: 'https://www.aibyfaraz.com',
    notes: 'Controlled test targeting Faraz own email only'
  }]);
  var verify = Agent4_LeadVerification.runVerificationBatch();
  var outreach = Agent5_OutreachManager.runOutreachBatch();
  var report = Agent7_MeetingAndReport.sendDailyMorningReport();
  SheetStore.refreshDashboardStatus();
  SheetStore.logActivity('ORCHESTRATOR', 'CONTROLLED_SELF_TEST', 'OK', 'Completed controlled self-test to ' + Security.maskEmail(testEmail));
  return { seo: seo, hunt: hunt, verify: verify, outreach: outreach, report: report };
}

function emergencyStop(reason) {
  var res = Security.triggerEmergencyStop(reason || 'Manual emergency stop', 'Faraz Ahmed');
  SheetStore.refreshDashboardStatus();
  return res;
}

function resumeSystem() {
  var res = Security.resumeSystem('Faraz Ahmed');
  SheetStore.refreshDashboardStatus();
  return res;
}

function emergencyStopUI() {
  var res = emergencyStop('Triggered from Google Sheets menu');
  try {
    SpreadsheetApp.getUi().alert('EMERGENCY STOP ACTIVATED.\nAll automated emails, replies, lead hunts, and bookings are halted immediately.\nReason: ' + res.reason);
  } catch (e) {}
  return res;
}

function resumeSystemUI() {
  var res = resumeSystem();
  try {
    SpreadsheetApp.getUi().alert('System resumed at ' + res.timestamp + '.\nCurrent Operating Mode: ' + AppConfig.getMode());
  } catch (e) {}
  return res;
}

function promptProductionAuthorization() {
  var ui = SpreadsheetApp.getUi();
  var resp = ui.prompt(
    'One-Time Production Outreach Authorization',
    'Confirm you completed SIMULATION and CONTROLLED_TEST and verified CASL/CAN-SPAM mailing address.\nType "FARAZ AHMED" to authorize autonomous eligible routine outreach:',
    ui.ButtonSet.OK_CANCEL
  );
  if (resp.getSelectedButton() !== ui.Button.OK) return { authorized: false };
  var typed = String(resp.getResponseText() || '').trim();
  if (typed.toUpperCase() !== 'FARAZ AHMED') {
    ui.alert('Authorization cancelled — exact owner name "FARAZ AHMED" was not entered.');
    return { authorized: false };
  }
  var result = Security.authorizeProductionOutreach(typed);
  SheetStore.refreshDashboardStatus();
  if (!result.authorized) {
    ui.alert('Authorization blocked due to missing prerequisites:\n- ' + result.errors.join('\n- '));
  } else {
    ui.alert('One-Time Authorization recorded at ' + result.timestamp + '.\nSystem is now in PRODUCTION mode for eligible routine operations.');
  }
  return result;
}

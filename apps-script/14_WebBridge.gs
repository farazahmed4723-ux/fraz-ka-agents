/**
 * 14_WebBridge.gs
 * Optional secure JSON Web App bridge so the private Render Web Dashboard
 * can read KPIs/tabs and trigger safe owner actions (e.g. Emergency Stop, Resume,
 * Daily Report preview, Controlled Self-Test) without ever exposing credentials.
 *
 * SECURITY:
 * - Disabled by default until BRIDGE_API_KEY is explicitly set in ScriptProperties.
 * - Requires exact Bearer/token match on every request.
 * - Never allows bypassing One-Time Authorization, CASL/CAN-SPAM, or pricing rules.
 */

var WebBridge = (function () {
  function verifyToken(providedToken) {
    var expected = String(AppConfig.get('BRIDGE_API_KEY') || '').trim();
    if (!expected || expected.length < 16) {
      return { ok: false, error: 'WebBridge is disabled (set a strong BRIDGE_API_KEY >= 16 chars in ScriptProperties).' };
    }
    var given = String(providedToken || '').trim();
    if (given.length !== expected.length) {
      return { ok: false, error: 'Unauthorized bridge token.' };
    }
    // Constant-time comparison
    var diff = 0;
    for (var i = 0; i < expected.length; i++) {
      diff |= expected.charCodeAt(i) ^ given.charCodeAt(i);
    }
    if (diff !== 0) {
      return { ok: false, error: 'Unauthorized bridge token.' };
    }
    return { ok: true };
  }

  function getStatusPayload() {
    var quotas = Security.getQuotaSnapshot();
    var counts = {};
    SheetStore.TAB_ORDER.forEach(function (tab) {
      if (tab === SheetStore.TABS.DASHBOARD) return;
      counts[tab] = SheetStore.readObjects(tab).length;
    });
    return {
      ok: true,
      timestampToronto: AppConfig.nowTorontoISO(),
      business: AppConfig.BUSINESS,
      operatingMode: AppConfig.getMode(),
      emergencyStop: Security.isEmergencyStopped(),
      emergencyStopReason: AppConfig.get('EMERGENCY_STOP_REASON'),
      productionAuthorized: AppConfig.getBool('AUTHORIZED_FOR_PRODUCTION'),
      authorizedBy: AppConfig.get('AUTHORIZED_BY'),
      authorizationTimestamp: AppConfig.get('AUTHORIZATION_TIMESTAMP'),
      aiModelEnabled: AIAdapter.isAIModelEnabled(),
      engineDisclosure: AIAdapter.getEngineDisclosure(),
      quotas: quotas,
      tabCounts: counts,
      tabs: SheetStore.TAB_ORDER
    };
  }

  function getTabPayload(tabName, limit) {
    if (SheetStore.TAB_ORDER.indexOf(tabName) === -1) {
      return { ok: false, error: 'Unknown tab name: ' + tabName };
    }
    if (tabName === SheetStore.TABS.DASHBOARD) {
      return { ok: true, tab: tabName, rows: [getStatusPayload()] };
    }
    var rows = SheetStore.readObjects(tabName);
    var maxRows = Math.min(200, Math.max(1, parseInt(limit, 10) || 100));
    return {
      ok: true,
      tab: tabName,
      total: rows.length,
      rows: rows.slice(-maxRows).reverse()
    };
  }

  function handleAction(action, params) {
    var p = params || {};
    switch (action) {
      case 'status':
        return getStatusPayload();
      case 'tab':
        return getTabPayload(p.tab || SheetStore.TABS.VERIFIED_LEADS, p.limit);
      case 'dailyReportPreview':
        return { ok: true, report: Agent7_MeetingAndReport.generateDailyReportPayload() };
      case 'emergencyStop':
        return { ok: true, result: emergencyStop(p.reason || 'Triggered via Render Web Control Panel') };
      case 'resumeSystem':
        return { ok: true, result: resumeSystem() };
      case 'setModeSimulation':
        setModeSimulation();
        return { ok: true, operatingMode: AppConfig.getMode() };
      case 'setModeControlledTest':
        setModeControlledTest(p.allowlist || '');
        return { ok: true, operatingMode: AppConfig.getMode() };
      case 'runAgent1WeeklySEO':
        return { ok: true, result: runAgent1WeeklySEO() };
      case 'runAgent2CompetitorIntel':
        return { ok: true, result: runAgent2CompetitorIntel() };
      case 'runAutonomousSalesCycle':
        return { ok: true, result: runAutonomousSalesCycle() };
      case 'runControlledSelfTest':
        return { ok: true, result: runControlledSelfTest() };
      case 'runDailyMorningReport':
        return { ok: true, result: runDailyMorningReport() };
      default:
        return { ok: false, error: 'Unsupported action: ' + action };
    }
  }

  function jsonOutput(obj) {
    return ContentService
      .createTextOutput(JSON.stringify(obj))
      .setMimeType(ContentService.MimeType.JSON);
  }

  return {
    verifyToken: verifyToken,
    getStatusPayload: getStatusPayload,
    getTabPayload: getTabPayload,
    handleAction: handleAction,
    jsonOutput: jsonOutput
  };
})();

function doGet(e) {
  var params = (e && e.parameter) ? e.parameter : {};
  var auth = WebBridge.verifyToken(params.token);
  if (!auth.ok) return WebBridge.jsonOutput(auth);
  var action = params.action || 'status';
  if (action !== 'status' && action !== 'tab' && action !== 'dailyReportPreview') {
    return WebBridge.jsonOutput({ ok: false, error: 'Mutating actions require POST.' });
  }
  return WebBridge.jsonOutput(WebBridge.handleAction(action, params));
}

function doPost(e) {
  var body = {};
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : '{}');
  } catch (err) {
    return WebBridge.jsonOutput({ ok: false, error: 'Invalid JSON body.' });
  }
  var auth = WebBridge.verifyToken(body.token);
  if (!auth.ok) return WebBridge.jsonOutput(auth);
  return WebBridge.jsonOutput(WebBridge.handleAction(body.action || 'status', body.params || {}));
}

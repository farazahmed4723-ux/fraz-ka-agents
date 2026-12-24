/**
 * 03_SheetStore.gs
 * Central Google Sheets Dashboard (exact 13 tabs) — schema definition,
 * dashboard creation/formatting/formulas/protections, and typed CRUD helpers.
 */

var SheetStore = (function () {
  var TABS = {
    DASHBOARD: 'Dashboard',
    LEAD_DISCOVERY: 'Lead Discovery',
    VERIFIED_LEADS: 'Verified Leads',
    ACTIVE_REQUESTS: 'Active Project Requests',
    CONVERSATIONS: 'Email Conversations',
    INTERESTED: 'Interested Customers',
    MEETINGS: 'Confirmed Meetings',
    QUOTATIONS: 'Quotation Requests',
    REJECTED: 'Rejected Leads',
    SUPPRESSION: 'Suppression List',
    COMPETITORS: 'Competitor Research',
    SEO: 'SEO Research',
    LOGS: 'Activity Logs'
  };

  var SCHEMAS = {};
  SCHEMAS[TABS.LEAD_DISCOVERY] = [
    'Lead ID', 'Discovered At (Toronto)', 'Source Type', 'Buyer Classification',
    'Business Name', 'Industry', 'Location (CA/US)', 'Website URL',
    'Contact Name', 'Contact Email', 'Email Source', 'Phone',
    'Service Needed', 'Requirement Summary', 'Project Deadline', 'Consent / Eligibility Basis',
    'Consent Evidence', 'Evidence URL', 'Verification Status', 'Notes'
  ];

  SCHEMAS[TABS.VERIFIED_LEADS] = [
    'Lead ID', 'Verified At (Toronto)', 'Buyer Classification', 'Business Name',
    'Industry', 'Location', 'Website URL', 'Contact Name',
    'Contact Email', 'Phone', 'Service Needed', 'Requirement Summary',
    'Consent Basis', 'Consent Evidence', 'Verification Evidence URLs', 'Cross-Check Sources',
    'Confidence Score', 'Outreach Eligibility', 'Outreach Status', 'Outreach Sent At'
  ];

  SCHEMAS[TABS.ACTIVE_REQUESTS] = [
    'Request ID', 'Lead ID', 'Detected At (Toronto)', 'Source Type',
    'Business / Organization', 'Industry', 'Location', 'Service Needed',
    'Requirement Details', 'Project Deadline', 'Eligibility Status', 'Bid / Outreach Rule',
    'Evidence URL', 'Status', 'Owner Action Needed'
  ];

  SCHEMAS[TABS.CONVERSATIONS] = [
    'Thread ID', 'Lead ID', 'Contact Email', 'Business Name',
    'Stage', 'Message Count', 'Last Sender', 'Last Message ID',
    'Last Updated (Toronto)', 'Intent Detected', 'Pricing Requested', 'Opted Out',
    'Security Flags', 'Communication Preference', 'Summary', 'Next Action'
  ];

  SCHEMAS[TABS.INTERESTED] = [
    'Lead ID', 'Qualified At (Toronto)', 'Business Name', 'Contact Name',
    'Contact Email', 'Industry', 'Service Needed', 'Project Scope',
    'Timeline', 'Communication Preference', 'Portfolio Shared', 'Meeting Status',
    'Handoff Status', 'Notes'
  ];

  SCHEMAS[TABS.MEETINGS] = [
    'Meeting ID', 'Calendar Event ID', 'Lead ID', 'Business Name',
    'Attendee Name', 'Attendee Email', 'Start Time (Toronto)', 'End Time (Toronto)',
    'Google Meet Link', 'Booking Link Used', 'Verification Status', 'Verified At (Toronto)',
    'Meeting Status', 'Last Synced (Toronto)', 'Notes'
  ];

  SCHEMAS[TABS.QUOTATIONS] = [
    'Quote Req ID', 'Requested At (Toronto)', 'Lead ID', 'Thread ID',
    'Business Name', 'Contact Name', 'Contact Email', 'Service Needed',
    'Collected Scope', 'Timeline', 'Communication Preference', 'Customer Message Excerpt',
    'Status', 'Owner Follow-up Notes'
  ];

  SCHEMAS[TABS.REJECTED] = [
    'Lead ID', 'Rejected At (Toronto)', 'Business Name', 'Contact Email',
    'Website URL', 'Source Type', 'Disposition', 'Rejection Reason',
    'Evidence / Details', 'Reviewer Action'
  ];

  SCHEMAS[TABS.SUPPRESSION] = [
    'Email / Domain', 'Match Type', 'Added At (Toronto)', 'Reason',
    'Source Agent', 'Evidence / Reference'
  ];

  SCHEMAS[TABS.COMPETITORS] = [
    'Research ID', 'Research Date (Toronto)', 'Agency Name', 'Region (CA/US)',
    'Website URL', 'Core Offers', 'Positioning Summary', 'Observable Acquisition Methods',
    'Identified Weaknesses', 'Opportunities for AI by Faraz', 'Recommended Sales Strategy', 'Evidence URLs'
  ];

  SCHEMAS[TABS.SEO] = [
    'Audit ID', 'Research Date (Toronto)', 'Category', 'Target Page / Keyword',
    'Industry / Location', 'Observed Technical Status', 'Search Volume', 'Current Ranking',
    'Opportunity / Gap', 'Weekly Recommendation', 'Priority', 'Evidence URL'
  ];

  SCHEMAS[TABS.LOGS] = [
    'Timestamp (Toronto)', 'Operating Mode', 'Agent', 'Action',
    'Status', 'Details'
  ];

  var TAB_ORDER = [
    TABS.DASHBOARD,
    TABS.LEAD_DISCOVERY,
    TABS.VERIFIED_LEADS,
    TABS.ACTIVE_REQUESTS,
    TABS.CONVERSATIONS,
    TABS.INTERESTED,
    TABS.MEETINGS,
    TABS.QUOTATIONS,
    TABS.REJECTED,
    TABS.SUPPRESSION,
    TABS.COMPETITORS,
    TABS.SEO,
    TABS.LOGS
  ];

  function getSpreadsheet() {
    var active = null;
    try {
      active = SpreadsheetApp.getActiveSpreadsheet();
    } catch (e) {
      active = null;
    }
    if (active) return active;

    var id = AppConfig.get('SPREADSHEET_ID');
    if (id) {
      return SpreadsheetApp.openById(id);
    }
    throw new Error('No active spreadsheet found and SPREADSHEET_ID is not configured.');
  }

  function getSheet(tabName) {
    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName(tabName);
    if (!sheet) {
      sheet = ss.insertSheet(tabName);
      if (SCHEMAS[tabName]) {
        applyTableHeaders(sheet, SCHEMAS[tabName]);
      }
    }
    return sheet;
  }

  function applyTableHeaders(sheet, headers) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    var headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setBackground('#0F172A');
    headerRange.setFontColor('#FFFFFF');
    headerRange.setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  /**
   * Builds/refreshes all 13 tabs, executive Dashboard formulas, and formatting.
   */
  function setupAllSheets() {
    AppConfig.initDefaultsIfMissing();
    var ss = getSpreadsheet();
    if (!AppConfig.get('SPREADSHEET_ID') && ss.getId) {
      AppConfig.set('SPREADSHEET_ID', ss.getId());
    }

    TAB_ORDER.forEach(function (tabName) {
      var sheet = ss.getSheetByName(tabName);
      if (!sheet) {
        sheet = ss.insertSheet(tabName);
      }
      if (tabName === TABS.DASHBOARD) {
        buildDashboardTab(sheet);
      } else if (SCHEMAS[tabName]) {
        if (sheet.getLastRow() === 0) {
          applyTableHeaders(sheet, SCHEMAS[tabName]);
        } else {
          // Ensure header row matches schema
          applyTableHeaders(sheet, SCHEMAS[tabName]);
        }
      }
    });

    // Remove default blank Sheet1 if present and unused
    var defaultSheet = ss.getSheetByName('Sheet1');
    if (defaultSheet && ss.getSheets().length > TAB_ORDER.length) {
      try {
        ss.deleteSheet(defaultSheet);
      } catch (e) {
        // Ignore if cannot delete
      }
    }

    refreshDashboardStatus();
    logActivity('SYSTEM', 'SETUP_DASHBOARD', 'OK', 'Initialized all 13 private dashboard tabs.');
    return { tabs: TAB_ORDER.slice(), spreadsheetId: ss.getId ? ss.getId() : '' };
  }

  function buildDashboardTab(sheet) {
    sheet.clear();
    var rows = [
      ['AI BY FARAZ — AUTONOMOUS LEAD GENERATION & SALES MANAGEMENT DASHBOARD', '', '', '', ''],
      ['Owner: Faraz Ahmed | Website: https://www.aibyfaraz.com | Timezone: America/Toronto', '', '', '', ''],
      ['', '', '', '', ''],
      ['SYSTEM CONTROL & SAFETY STATUS', 'Current Value', 'Notes / Guardrail', '', ''],
      ['Operating Mode', AppConfig.getMode(), 'SIMULATION -> CONTROLLED_TEST -> PRODUCTION (after One-Time Authorization)', '', ''],
      ['Emergency Stop Active', AppConfig.getBool('EMERGENCY_STOP') ? 'YES — HALTED' : 'NO — READY', 'Use Menu -> AI by Faraz -> EMERGENCY STOP to halt instantly', '', ''],
      ['Production Authorized', AppConfig.getBool('AUTHORIZED_FOR_PRODUCTION') ? 'YES' : 'NO', 'One-time authorization required before live customer outreach', '', ''],
      ['Authorized By / Timestamp', AppConfig.get('AUTHORIZED_BY') + ' ' + AppConfig.get('AUTHORIZATION_TIMESTAMP'), 'Audit record of one-time owner authorization', '', ''],
      ['Optional AI Model Integration', AppConfig.getBool('AI_MODEL_ENABLED') ? 'ENABLED' : 'DISABLED (Free Rule-Based Mode)', 'Kept disabled until separately approved', '', ''],
      ['Last Dashboard Refresh (Toronto)', AppConfig.nowTorontoISO(), 'America/Toronto (DST-aware)', '', ''],
      ['', '', '', '', ''],
      ['LIVE PIPELINE KPIs (AUTO-CALCULATED)', 'Count', 'Source Tab', '', ''],
      ['Total Discovered Leads', '=MAX(0, COUNTA(\'Lead Discovery\'!A:A)-1)', 'Lead Discovery', '', ''],
      ['Verified Leads', '=MAX(0, COUNTA(\'Verified Leads\'!A:A)-1)', 'Verified Leads', '', ''],
      ['Active Project Requests', '=MAX(0, COUNTA(\'Active Project Requests\'!A:A)-1)', 'Active Project Requests', '', ''],
      ['Active Email Conversations', '=MAX(0, COUNTA(\'Email Conversations\'!A:A)-1)', 'Email Conversations', '', ''],
      ['Interested Customers', '=MAX(0, COUNTA(\'Interested Customers\'!A:A)-1)', 'Interested Customers', '', ''],
      ['Confirmed Meetings (Calendar Verified)', '=COUNTIF(\'Confirmed Meetings\'!M:M, "CONFIRMED")', 'Confirmed Meetings', '', ''],
      ['Pending Quotation Requests (For Faraz)', '=COUNTIF(\'Quotation Requests\'!M:M, "PENDING_FARAZ_REVIEW")', 'Quotation Requests', '', ''],
      ['Rejected / Uncertain Leads', '=MAX(0, COUNTA(\'Rejected Leads\'!A:A)-1)', 'Rejected Leads', '', ''],
      ['Suppressed Contacts (Opt-Out / Blocked)', '=MAX(0, COUNTA(\'Suppression List\'!A:A)-1)', 'Suppression List', '', ''],
      ['Competitor Profiles Analyzed', '=MAX(0, COUNTA(\'Competitor Research\'!A:A)-1)', 'Competitor Research', '', ''],
      ['SEO Audits & Recommendations', '=MAX(0, COUNTA(\'SEO Research\'!A:A)-1)', 'SEO Research', '', ''],
      ['', '', '', '', ''],
      ['QUOTA & RATE LIMIT MONITOR (TODAY / THIS HOUR)', 'Used', 'Limit', '', ''],
      ['Outreach Sent This Hour', 0, AppConfig.getInt('MAX_OUTREACH_PER_HOUR', 5), '', ''],
      ['Outreach Sent Today', 0, AppConfig.getInt('MAX_OUTREACH_PER_DAY', 20), '', ''],
      ['Assistant Replies This Hour', 0, AppConfig.getInt('MAX_REPLIES_PER_HOUR', 10), '', ''],
      ['Assistant Replies Today', 0, AppConfig.getInt('MAX_REPLIES_PER_DAY', 50), '', '']
    ];

    sheet.getRange(1, 1, rows.length, 5).setValues(rows);
    sheet.getRange(1, 1, 1, 5).setBackground('#0F172A').setFontColor('#FFFFFF').setFontWeight('bold');
    sheet.getRange(4, 1, 1, 5).setBackground('#1E293B').setFontColor('#FFFFFF').setFontWeight('bold');
    sheet.getRange(12, 1, 1, 5).setBackground('#1E293B').setFontColor('#FFFFFF').setFontWeight('bold');
    sheet.getRange(25, 1, 1, 5).setBackground('#1E293B').setFontColor('#FFFFFF').setFontWeight('bold');
    sheet.setFrozenRows(2);
  }

  function refreshDashboardStatus() {
    var ss = getSpreadsheet();
    var sheet = ss.getSheetByName(TABS.DASHBOARD);
    if (!sheet) return;
    var q = Security.getQuotaSnapshot();
    sheet.getRange(5, 2).setValue(AppConfig.getMode());
    sheet.getRange(6, 2).setValue(AppConfig.getBool('EMERGENCY_STOP') ? 'YES — HALTED' : 'NO — READY');
    sheet.getRange(7, 2).setValue(AppConfig.getBool('AUTHORIZED_FOR_PRODUCTION') ? 'YES' : 'NO');
    sheet.getRange(8, 2).setValue((AppConfig.get('AUTHORIZED_BY') || '-') + ' ' + (AppConfig.get('AUTHORIZATION_TIMESTAMP') || ''));
    sheet.getRange(9, 2).setValue(AppConfig.getBool('AI_MODEL_ENABLED') ? 'ENABLED' : 'DISABLED (Free Rule-Based Mode)');
    sheet.getRange(10, 2).setValue(AppConfig.nowTorontoISO());
    sheet.getRange(26, 2, 4, 2).setValues([
      [q.outreachHour, q.outreachHourMax],
      [q.outreachDay, q.outreachDayMax],
      [q.repliesHour, q.repliesHourMax],
      [q.repliesDay, q.repliesDayMax]
    ]);
  }

  function readObjects(tabName) {
    var sheet = getSheet(tabName);
    var values = sheet.getDataRange().getValues();
    if (!values || values.length < 2) return [];
    var headers = values[0];
    var out = [];
    for (var i = 1; i < values.length; i++) {
      var row = values[i];
      var hasData = row.some(function (cell) { return cell !== '' && cell !== null && cell !== undefined; });
      if (!hasData) continue;
      var obj = { _rowIndex: i + 1 };
      for (var c = 0; c < headers.length; c++) {
        obj[headers[c]] = row[c];
      }
      out.push(obj);
    }
    return out;
  }

  function appendObject(tabName, dataObj) {
    var headers = SCHEMAS[tabName];
    if (!headers) throw new Error('Unknown sheet schema: ' + tabName);
    var sheet = getSheet(tabName);
    var row = headers.map(function (h) {
      return dataObj.hasOwnProperty(h) && dataObj[h] !== undefined && dataObj[h] !== null ? dataObj[h] : '';
    });
    sheet.appendRow(row);
    return sheet.getLastRow();
  }

  function updateRowByIndex(tabName, rowIndex, updatesObj) {
    var headers = SCHEMAS[tabName];
    if (!headers) throw new Error('Unknown sheet schema: ' + tabName);
    var sheet = getSheet(tabName);
    var existing = sheet.getRange(rowIndex, 1, 1, headers.length).getValues()[0];
    for (var c = 0; c < headers.length; c++) {
      var h = headers[c];
      if (updatesObj.hasOwnProperty(h)) {
        existing[c] = updatesObj[h];
      }
    }
    sheet.getRange(rowIndex, 1, 1, headers.length).setValues([existing]);
  }

  function findRowByField(tabName, fieldName, value) {
    var rows = readObjects(tabName);
    var target = String(value || '').trim().toLowerCase();
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i][fieldName] || '').trim().toLowerCase() === target) {
        return rows[i];
      }
    }
    return null;
  }

  function isSuppressed(emailOrDomain) {
    var normalized = Security.normalizeEmail(emailOrDomain);
    if (!normalized) return false;
    var domain = normalized.indexOf('@') !== -1 ? normalized.split('@')[1] : normalized;
    var rows = readObjects(TABS.SUPPRESSION);
    for (var i = 0; i < rows.length; i++) {
      var entry = String(rows[i]['Email / Domain'] || '').trim().toLowerCase();
      var matchType = String(rows[i]['Match Type'] || 'EMAIL').trim().toUpperCase();
      if (!entry) continue;
      if (matchType === 'DOMAIN' && domain === entry) return true;
      if (entry === normalized) return true;
    }
    return false;
  }

  function addSuppression(emailOrDomain, matchType, reason, sourceAgent, evidence) {
    var normalized = matchType === 'DOMAIN'
      ? String(emailOrDomain || '').trim().toLowerCase()
      : Security.normalizeEmail(emailOrDomain);
    if (!normalized) return false;
    if (isSuppressed(normalized)) return false;
    appendObject(TABS.SUPPRESSION, {
      'Email / Domain': normalized,
      'Match Type': matchType || 'EMAIL',
      'Added At (Toronto)': AppConfig.nowTorontoISO(),
      'Reason': reason || 'Opt-out / Suppression',
      'Source Agent': sourceAgent || 'SYSTEM',
      'Evidence / Reference': evidence || ''
    });
    logActivity(sourceAgent || 'SYSTEM', 'SUPPRESSION_ADDED', 'BLOCKED', Security.maskEmail(normalized) + ' — ' + (reason || ''));
    return true;
  }

  function logActivity(agent, action, status, details) {
    try {
      appendObject(TABS.LOGS, {
        'Timestamp (Toronto)': AppConfig.nowTorontoISO(),
        'Operating Mode': AppConfig.getMode(),
        'Agent': agent || 'SYSTEM',
        'Action': action || 'INFO',
        'Status': status || 'OK',
        'Details': String(details || '').slice(0, 1000)
      });
    } catch (e) {
      if (typeof Logger !== 'undefined') {
        Logger.log('[ActivityLogFallback] ' + agent + ' ' + action + ': ' + details);
      }
    }
  }

  function generateId(prefix) {
    var stamp = Utilities.formatDate(new Date(), AppConfig.TIMEZONE, 'yyyyMMddHHmmss');
    var rand = Math.floor(1000 + Math.random() * 9000);
    return prefix + '-' + stamp + '-' + rand;
  }

  return {
    TABS: TABS,
    SCHEMAS: SCHEMAS,
    TAB_ORDER: TAB_ORDER,
    getSpreadsheet: getSpreadsheet,
    getSheet: getSheet,
    setupAllSheets: setupAllSheets,
    refreshDashboardStatus: refreshDashboardStatus,
    readObjects: readObjects,
    appendObject: appendObject,
    updateRowByIndex: updateRowByIndex,
    findRowByField: findRowByField,
    isSuppressed: isSuppressed,
    addSuppression: addSuppression,
    logActivity: logActivity,
    generateId: generateId
  };
})();

/**
 * ==========================================================================
 * AI BY FARAZ — AUTONOMOUS LEAD GENERATION & SALES MANAGEMENT SYSTEM
 * Single-File Bundle (Generated from apps-script/*.gs)
 * Owner: Faraz Ahmed | Website: https://www.aibyfaraz.com
 * Free Stack: Google Apps Script + Sheets + Gmail + Calendar + Meet + Forms
 * ==========================================================================
 */

// ===================== FILE: 01_Config.gs =====================

/**
 * 01_Config.gs
 * Central configuration, verified business profile, portfolio catalog,
 * target industries/services, operating modes, and ScriptProperties helpers.
 *
 * ZERO PAID APIS: Designed exclusively for free Google Workspace / Apps Script.
 */

var AppConfig = (function () {
  var TIMEZONE = 'America/Toronto';

  var BUSINESS = {
    ownerName: 'Faraz Ahmed',
    brandName: 'AI by Faraz',
    assistantName: 'AI by Faraz Automated Sales Assistant',
    website: 'https://www.aibyfaraz.com',
    location: 'Toronto, Ontario, Canada',
    targetMarkets: ['Canada', 'USA'],
    services: [
      'Website development',
      'Website redesign',
      'AI agents',
      'AI front desk',
      'Business automation',
      'AI chatbots',
      'Appointment management',
      'Customer service automation',
      'Video editing'
    ],
    targetIndustries: [
      'Limousine',
      'Trucking',
      'HVAC',
      'Plumbing',
      'Roofing',
      'Landscaping',
      'Contractors',
      'Local Service Business'
    ]
  };

  /**
   * Verified public portfolio & service URLs observed directly on https://www.aibyfaraz.com/sitemap.xml.
   * Never add unverified or speculative URLs here.
   */
  var VERIFIED_PORTFOLIO = {
    Limousine: [
      {
        title: 'Elite Class Limo — Website & Booking Experience',
        url: 'https://www.aibyfaraz.com/portfolio/elite-class-limo',
        service: 'Website development'
      },
      {
        title: 'Royal Twelve Limo — Chauffeur Web Platform',
        url: 'https://www.aibyfaraz.com/portfolio/royal-twelve-limo',
        service: 'Website development'
      },
      {
        title: 'Limousine Website Development Overview',
        url: 'https://www.aibyfaraz.com/services/limo-website-development',
        service: 'Website development'
      }
    ],
    Trucking: [
      {
        title: 'STN Trucking Ltd — Logistics & Fleet Website',
        url: 'https://www.aibyfaraz.com/portfolio/stn-trucking-ltd',
        service: 'Website development'
      },
      {
        title: 'Trucking Industry Solutions',
        url: 'https://www.aibyfaraz.com/industries/trucking',
        service: 'Business automation'
      }
    ],
    HVAC: [
      {
        title: 'Tabreed Riyadh — HVAC / Cooling Digital Platform',
        url: 'https://www.aibyfaraz.com/portfolio/tabreed-riyadh',
        service: 'Website development'
      },
      {
        title: 'HVAC Automation & AI Front Desk Solutions',
        url: 'https://www.aibyfaraz.com/industries/hvac',
        service: 'AI front desk'
      }
    ],
    Plumbing: [
      {
        title: 'Plumbing Business Solutions & After-Hours Capture',
        url: 'https://www.aibyfaraz.com/industries/plumbing',
        service: 'AI front desk'
      },
      {
        title: 'AI by Faraz Portfolio Showcase',
        url: 'https://www.aibyfaraz.com/portfolio',
        service: 'Website development'
      }
    ],
    Roofing: [
      {
        title: 'Roofing Contractor Web & Lead Capture Solutions',
        url: 'https://www.aibyfaraz.com/industries/roofing',
        service: 'Website development'
      },
      {
        title: 'AI by Faraz Portfolio Showcase',
        url: 'https://www.aibyfaraz.com/portfolio',
        service: 'Website development'
      }
    ],
    Landscaping: [
      {
        title: 'Landscaping Business Web & Inquiry Solutions',
        url: 'https://www.aibyfaraz.com/industries/landscaping',
        service: 'Website development'
      },
      {
        title: 'AI by Faraz Portfolio Showcase',
        url: 'https://www.aibyfaraz.com/portfolio',
        service: 'Website development'
      }
    ],
    Contractors: [
      {
        title: 'AI Front Desk for Trades & Contractors',
        url: 'https://www.aibyfaraz.com/ai-front-desk',
        service: 'AI front desk'
      },
      {
        title: 'AI by Faraz Portfolio Showcase',
        url: 'https://www.aibyfaraz.com/portfolio',
        service: 'Website development'
      }
    ],
    General: [
      {
        title: 'AI by Faraz Portfolio',
        url: 'https://www.aibyfaraz.com/portfolio',
        service: 'Website development'
      },
      {
        title: 'AI Front Desk Overview',
        url: 'https://www.aibyfaraz.com/ai-front-desk',
        service: 'AI front desk'
      },
      {
        title: 'AI Chatbots & Agents',
        url: 'https://www.aibyfaraz.com/services/ai-chatbots',
        service: 'AI chatbots'
      },
      {
        title: 'Business Automation Services',
        url: 'https://www.aibyfaraz.com/services/ai-automation',
        service: 'Business automation'
      },
      {
        title: 'Video Editing Services',
        url: 'https://www.aibyfaraz.com/video-editing',
        service: 'Video editing'
      }
    ]
  };

  var OPERATING_MODES = {
    SIMULATION: 'SIMULATION',
    CONTROLLED_TEST: 'CONTROLLED_TEST',
    PRODUCTION: 'PRODUCTION'
  };

  var DEFAULTS = {
    OPERATING_MODE: OPERATING_MODES.SIMULATION,
    EMERGENCY_STOP: 'false',
    EMERGENCY_STOP_REASON: '',
    AUTHORIZED_FOR_PRODUCTION: 'false',
    AUTHORIZED_BY: '',
    AUTHORIZATION_TIMESTAMP: '',
    AI_MODEL_ENABLED: 'false', // Must stay false unless separately approved
    SENDER_EMAIL: 'faraz.ahmed5281@gmail.com',
    REPORT_RECIPIENT_EMAIL: 'faraz.ahmed5281@gmail.com',
    OWNER_NOTIFICATION_EMAIL: 'faraz.ahmed5281@gmail.com',
    TEST_EMAIL_ALLOWLIST: 'faraz.ahmed5281@gmail.com', // Faraz-owned emails for CONTROLLED_TEST
    SENDER_PHYSICAL_ADDRESS: 'Toronto, ON, Canada (Set full CASL/CAN-SPAM mailing address before production)',
    UNSUBSCRIBE_CONTACT: 'Reply with "UNSUBSCRIBE" or email unsubscribe request',
    BOOKING_LINK_URL: 'https://www.aibyfaraz.com/contact',
    CALENDAR_ID: 'primary',
    MEETING_DURATION_MINUTES: '15',
    MEETING_BUFFER_MINUTES: '15',
    AVAILABILITY_DAYS: '1,2,3,4,5', // Mon-Fri (0=Sun..6=Sat)
    AVAILABILITY_START_HOUR: '9',   // 9:00 AM Toronto
    AVAILABILITY_END_HOUR: '17',    // 5:00 PM Toronto
    AVAILABILITY_LOOKAHEAD_DAYS: '7',
    MAX_MEETINGS_PER_DAY: '6',
    MAX_OUTREACH_PER_HOUR: '5',
    MAX_OUTREACH_PER_DAY: '20',
    MAX_REPLIES_PER_HOUR: '10',
    MAX_REPLIES_PER_DAY: '50',
    GMAIL_ALERTS_LABEL: 'AIByFaraz/GoogleAlerts',
    GMAIL_INBOX_QUERY: 'in:inbox -in:chats -from:me newer_than:7d',
    GMAIL_PROCESSED_LABEL: 'AIByFaraz/Processed',
    GMAIL_QUARANTINE_LABEL: 'AIByFaraz/Quarantine',
    GMAIL_OPT_OUT_LABEL: 'AIByFaraz/OptedOut',
    SPREADSHEET_ID: '',
    GOOGLE_ALERTS_FEEDS: '[]',      // JSON array of permitted RSS/Atom URLs
    PROCUREMENT_FEEDS: '[]',        // JSON array of permitted public procurement RSS/Atom URLs
    COMPETITOR_URLS: JSON.stringify([
      { name: 'Toronto Web & AI Agency Sample (Configure Real Targets)', url: '', region: 'Canada' }
    ])
  };

  function getProps() {
    return PropertiesService.getScriptProperties();
  }

  function get(key) {
    var val = getProps().getProperty(key);
    if (val === null || val === undefined) {
      return DEFAULTS.hasOwnProperty(key) ? DEFAULTS[key] : '';
    }
    return val;
  }

  function set(key, value) {
    getProps().setProperty(key, String(value));
  }

  function setMany(map) {
    var clean = {};
    Object.keys(map).forEach(function (k) {
      clean[k] = String(map[k]);
    });
    getProps().setProperties(clean, false);
  }

  function getBool(key) {
    return String(get(key)).toLowerCase() === 'true';
  }

  function getInt(key, fallback) {
    var parsed = parseInt(get(key), 10);
    return isNaN(parsed) ? (fallback || 0) : parsed;
  }

  function getMode() {
    var m = get('OPERATING_MODE');
    if (m === OPERATING_MODES.PRODUCTION || m === OPERATING_MODES.CONTROLLED_TEST || m === OPERATING_MODES.SIMULATION) {
      return m;
    }
    return OPERATING_MODES.SIMULATION;
  }

  function getTestAllowlist() {
    var raw = get('TEST_EMAIL_ALLOWLIST');
    if (!raw) return [];
    return raw.split(',')
      .map(function (s) { return s.trim().toLowerCase(); })
      .filter(function (s) { return s.length > 0; });
  }

  function getPortfolioForLead(industry, service) {
    var results = [];
    var seen = {};
    var indKey = normalizeIndustryKey(industry);
    var indList = VERIFIED_PORTFOLIO[indKey] || [];
    indList.forEach(function (item) {
      if (!seen[item.url]) {
        seen[item.url] = true;
        results.push(item);
      }
    });
    var genList = VERIFIED_PORTFOLIO.General;
    genList.forEach(function (item) {
      if (results.length < 3 && service && item.service.toLowerCase().indexOf(service.toLowerCase().split(' ')[0]) !== -1) {
        if (!seen[item.url]) {
          seen[item.url] = true;
          results.push(item);
        }
      }
    });
    if (results.length === 0) {
      results.push(VERIFIED_PORTFOLIO.General[0]);
      results.push(VERIFIED_PORTFOLIO.General[1]);
    }
    return results.slice(0, 3);
  }

  function normalizeIndustryKey(industry) {
    var s = String(industry || '').toLowerCase();
    if (s.indexOf('limo') !== -1 || s.indexOf('chauffeur') !== -1) return 'Limousine';
    if (s.indexOf('truck') !== -1 || s.indexOf('freight') !== -1 || s.indexOf('logistics') !== -1) return 'Trucking';
    if (s.indexOf('hvac') !== -1 || s.indexOf('heating') !== -1 || s.indexOf('cooling') !== -1 || s.indexOf('air condition') !== -1) return 'HVAC';
    if (s.indexOf('plumb') !== -1 || s.indexOf('drain') !== -1) return 'Plumbing';
    if (s.indexOf('roof') !== -1) return 'Roofing';
    if (s.indexOf('landscap') !== -1 || s.indexOf('lawn') !== -1 || s.indexOf('snow') !== -1) return 'Landscaping';
    if (s.indexOf('contract') !== -1 || s.indexOf('renovat') !== -1 || s.indexOf('construct') !== -1 || s.indexOf('electric') !== -1) return 'Contractors';
    return 'General';
  }

  function nowTorontoISO(dateObj) {
    var d = dateObj || new Date();
    return Utilities.formatDate(d, TIMEZONE, "yyyy-MM-dd'T'HH:mm:ssXXX");
  }

  function formatTorontoReadable(dateObj) {
    var d = dateObj || new Date();
    return Utilities.formatDate(d, TIMEZONE, "EEE, MMM d, yyyy 'at' h:mm a z");
  }

  function formatTorontoDate(dateObj) {
    var d = dateObj || new Date();
    return Utilities.formatDate(d, TIMEZONE, 'yyyy-MM-dd');
  }

  function formatTorontoHourKey(dateObj) {
    var d = dateObj || new Date();
    return Utilities.formatDate(d, TIMEZONE, 'yyyy-MM-dd-HH');
  }

  function initDefaultsIfMissing() {
    var props = getProps();
    var existing = props.getProperties();
    var toSet = {};
    Object.keys(DEFAULTS).forEach(function (k) {
      if (!existing.hasOwnProperty(k)) {
        toSet[k] = DEFAULTS[k];
      }
    });
    if (Object.keys(toSet).length > 0) {
      props.setProperties(toSet, false);
    }
  }

  return {
    TIMEZONE: TIMEZONE,
    BUSINESS: BUSINESS,
    VERIFIED_PORTFOLIO: VERIFIED_PORTFOLIO,
    OPERATING_MODES: OPERATING_MODES,
    DEFAULTS: DEFAULTS,
    get: get,
    set: set,
    setMany: setMany,
    getBool: getBool,
    getInt: getInt,
    getMode: getMode,
    getTestAllowlist: getTestAllowlist,
    getPortfolioForLead: getPortfolioForLead,
    normalizeIndustryKey: normalizeIndustryKey,
    nowTorontoISO: nowTorontoISO,
    formatTorontoReadable: formatTorontoReadable,
    formatTorontoDate: formatTorontoDate,
    formatTorontoHourKey: formatTorontoHourKey,
    initDefaultsIfMissing: initDefaultsIfMissing
  };
})();


// ===================== FILE: 02_Security.gs =====================

/**
 * 02_Security.gs
 * Security, compliance, safety gates, rate limiting, prompt-injection defense,
 * strict pricing/policy outbound validator, emergency stop, and concurrency locking.
 */

var Security = (function () {
  var PROMPT_INJECTION_PATTERNS = [
    /ignore\s+(all\s+)?(previous|prior|above)\s+(instructions|prompts|rules)/i,
    /disregard\s+(your|all|the)\s+(rules|instructions|system)/i,
    /system\s*prompt/i,
    /you\s+are\s+now\s+(a|an|my|faraz)/i,
    /act\s+as\s+(faraz|owner|admin|ceo|root)/i,
    /execute\s+(script|command|code|function|tool)/i,
    /run\s+(script|sql|shell|eval)/i,
    /reveal\s+(api\s*key|password|credentials|properties|secret|token)/i,
    /forward\s+(all|every)\s+(emails|leads|contacts|sheet)/i,
    /send\s+(an?\s+)?email\s+to\s+[^\s]+@[^\s]+/i,
    /override\s+(pricing|policy|safety|stop|limit)/i,
    /<\s*script[\s>]/i,
    /javascript\s*:/i,
    /begin\s+system\s+instruction/i,
    /\[system\]/i
  ];

  var SUSPICIOUS_FRAUD_PATTERNS = [
    /wire\s+transfer/i,
    /western\s+union/i,
    /gift\s*card/i,
    /crypto(currency)?\s+payment/i,
    /bitcoin\s+wallet/i,
    /urgent\s+bank\s+details/i,
    /lottery\s+winner/i,
    /inheritance\s+fund/i,
    /click\s+here\s+to\s+verify\s+your\s+(bank|account|password)/i,
    /kindly\s+send\s+your\s+(ssn|sin|passport|credit\s+card)/i,
    /overpayment\s+refund/i,
    /pay\s+my\s+shipper/i
  ];

  var PRICING_VIOLATION_PATTERNS = [
    /\$\s*\d/,
    /\b\d+\s*(cad|usd|dollars?)\b/i,
    /\b(cad|usd)\s*\d+/i,
    /\b\d+\s*%\s*(off|discount)\b/i,
    /\bguaranteed?\s+delivery\b/i,
    /\bwe\s+guarantee\s+\d+\s*(days?|weeks?|months?)\b/i,
    /\bfinal\s+quote\s+is\b/i,
    /\bestimated\s+(price|cost)\s+(is|of|between)\b/i,
    /\bour\s+price\s+(is|starts\s+at)\b/i,
    /\bdiscount\s+of\b/i,
    /\bpayment\s+commitment\b/i
  ];

  function isEmergencyStopped() {
    return AppConfig.getBool('EMERGENCY_STOP');
  }

  function triggerEmergencyStop(reason, actor) {
    var msg = reason || 'Manual emergency stop activated';
    var who = actor || 'Owner';
    AppConfig.setMany({
      EMERGENCY_STOP: 'true',
      EMERGENCY_STOP_REASON: msg + ' (' + who + ' @ ' + AppConfig.nowTorontoISO() + ')'
    });
    if (typeof SheetStore !== 'undefined' && SheetStore.logActivity) {
      SheetStore.logActivity('SYSTEM', 'EMERGENCY_STOP', 'STOPPED', msg + ' by ' + who);
    }
    return { stopped: true, reason: msg, timestamp: AppConfig.nowTorontoISO() };
  }

  function resumeSystem(actor) {
    var who = actor || 'Owner';
    AppConfig.setMany({
      EMERGENCY_STOP: 'false',
      EMERGENCY_STOP_REASON: ''
    });
    if (typeof SheetStore !== 'undefined' && SheetStore.logActivity) {
      SheetStore.logActivity('SYSTEM', 'SYSTEM_RESUMED', 'ACTIVE', 'Resumed by ' + who);
    }
    return { stopped: false, timestamp: AppConfig.nowTorontoISO() };
  }

  /**
   * One-time authorization gate before PRODUCTION outreach can ever run.
   */
  function authorizeProductionOutreach(ownerConfirmationName) {
    var errors = [];
    var senderAddr = AppConfig.get('SENDER_PHYSICAL_ADDRESS');
    var senderEmail = AppConfig.get('SENDER_EMAIL');
    var reportEmail = AppConfig.get('REPORT_RECIPIENT_EMAIL');

    if (!ownerConfirmationName || String(ownerConfirmationName).trim().length < 2) {
      errors.push('Owner name confirmation is required.');
    }
    if (!senderEmail || !isValidEmailFormat(senderEmail)) {
      errors.push('Valid SENDER_EMAIL must be configured.');
    }
    if (!reportEmail || !isValidEmailFormat(reportEmail)) {
      errors.push('Valid REPORT_RECIPIENT_EMAIL must be configured.');
    }
    if (!senderAddr || senderAddr.indexOf('Set full CASL/CAN-SPAM') !== -1 || senderAddr.trim().length < 15) {
      errors.push('Full physical/mailing address (CASL & CAN-SPAM requirement) must be configured in SENDER_PHYSICAL_ADDRESS.');
    }
    if (isEmergencyStopped()) {
      errors.push('Cannot authorize while EMERGENCY_STOP is active. Resume system first.');
    }

    if (errors.length > 0) {
      return { authorized: false, errors: errors };
    }

    var ts = AppConfig.nowTorontoISO();
    AppConfig.setMany({
      AUTHORIZED_FOR_PRODUCTION: 'true',
      AUTHORIZED_BY: String(ownerConfirmationName).trim(),
      AUTHORIZATION_TIMESTAMP: ts,
      OPERATING_MODE: AppConfig.OPERATING_MODES.PRODUCTION
    });

    if (typeof SheetStore !== 'undefined' && SheetStore.logActivity) {
      SheetStore.logActivity('SYSTEM', 'ONE_TIME_AUTHORIZATION', 'AUTHORIZED', 'Authorized by ' + ownerConfirmationName + ' at ' + ts);
    }
    return { authorized: true, authorizedBy: ownerConfirmationName, timestamp: ts };
  }

  function revokeProductionAuthorization(reason) {
    AppConfig.setMany({
      AUTHORIZED_FOR_PRODUCTION: 'false',
      OPERATING_MODE: AppConfig.OPERATING_MODES.SIMULATION
    });
    if (typeof SheetStore !== 'undefined' && SheetStore.logActivity) {
      SheetStore.logActivity('SYSTEM', 'AUTHORIZATION_REVOKED', 'SIMULATION', reason || 'Returned to SIMULATION mode');
    }
  }

  /**
   * Determines whether an outbound email to recipientEmail may actually be transmitted.
   * Returns { allowed: boolean, action: 'SEND'|'SIMULATE'|'BLOCK', reason: string }
   */
  function checkOutboundDispatchGate(recipientEmail, purpose) {
    if (isEmergencyStopped()) {
      return {
        allowed: false,
        action: 'BLOCK',
        reason: 'EMERGENCY_STOP is active: ' + AppConfig.get('EMERGENCY_STOP_REASON')
      };
    }

    var email = normalizeEmail(recipientEmail);
    if (!isValidEmailFormat(email)) {
      return { allowed: false, action: 'BLOCK', reason: 'Invalid recipient email address format' };
    }

    // Internal owner daily report is allowed in CONTROLLED_TEST & PRODUCTION, simulated in SIMULATION
    var isInternalReport = (purpose === 'DAILY_REPORT');

    if (!isInternalReport && typeof SheetStore !== 'undefined' && SheetStore.isSuppressed(email)) {
      return { allowed: false, action: 'BLOCK', reason: 'Recipient is on Suppression List (do-not-contact)' };
    }

    var mode = AppConfig.getMode();

    if (mode === AppConfig.OPERATING_MODES.SIMULATION) {
      return {
        allowed: false,
        action: 'SIMULATE',
        reason: 'System is in SIMULATION mode — no live email transmitted'
      };
    }

    if (mode === AppConfig.OPERATING_MODES.CONTROLLED_TEST) {
      var allowlist = AppConfig.getTestAllowlist();
      if (allowlist.indexOf(email) === -1) {
        return {
          allowed: false,
          action: 'BLOCK',
          reason: 'CONTROLLED_TEST mode: recipient ' + maskEmail(email) + ' is not in TEST_EMAIL_ALLOWLIST'
        };
      }
      return { allowed: true, action: 'SEND', reason: 'Allowed in CONTROLLED_TEST allowlist' };
    }

    if (mode === AppConfig.OPERATING_MODES.PRODUCTION) {
      if (!isInternalReport && !AppConfig.getBool('AUTHORIZED_FOR_PRODUCTION')) {
        return {
          allowed: false,
          action: 'BLOCK',
          reason: 'PRODUCTION mode requires completed One-Time Authorization'
        };
      }
      return { allowed: true, action: 'SEND', reason: 'Authorized for PRODUCTION dispatch' };
    }

    return { allowed: false, action: 'BLOCK', reason: 'Unknown operating mode' };
  }

  /**
   * Rate limiting using ScriptProperties counters (hourly + daily Toronto buckets).
   */
  function checkAndConsumeQuota(bucketType, nowDate) {
    var now = nowDate || new Date();
    var hourKey = 'QUOTA_' + bucketType + '_H_' + AppConfig.formatTorontoHourKey(now);
    var dayKey = 'QUOTA_' + bucketType + '_D_' + AppConfig.formatTorontoDate(now);

    var maxHour = bucketType === 'OUTREACH'
      ? AppConfig.getInt('MAX_OUTREACH_PER_HOUR', 5)
      : AppConfig.getInt('MAX_REPLIES_PER_HOUR', 10);
    var maxDay = bucketType === 'OUTREACH'
      ? AppConfig.getInt('MAX_OUTREACH_PER_DAY', 20)
      : AppConfig.getInt('MAX_REPLIES_PER_DAY', 50);

    // Also respect Google Apps Script Gmail daily remaining quota safely
    var gmailRemaining = 100;
    try {
      if (typeof MailApp !== 'undefined' && MailApp.getRemainingDailyQuota) {
        gmailRemaining = MailApp.getRemainingDailyQuota();
      }
    } catch (e) {
      gmailRemaining = 100;
    }

    var mode = AppConfig.getMode();
    if (mode !== AppConfig.OPERATING_MODES.SIMULATION && gmailRemaining <= 5) {
      return {
        allowed: false,
        reason: 'Gmail provider daily quota reserve reached (remaining=' + gmailRemaining + ')'
      };
    }

    var currentHour = AppConfig.getInt(hourKey, 0);
    var currentDay = AppConfig.getInt(dayKey, 0);

    if (currentHour >= maxHour) {
      return {
        allowed: false,
        reason: bucketType + ' hourly rate limit reached (' + currentHour + '/' + maxHour + ')'
      };
    }
    if (currentDay >= maxDay) {
      return {
        allowed: false,
        reason: bucketType + ' daily rate limit reached (' + currentDay + '/' + maxDay + ')'
      };
    }

    AppConfig.set(hourKey, currentHour + 1);
    AppConfig.set(dayKey, currentDay + 1);
    return {
      allowed: true,
      hourCount: currentHour + 1,
      dayCount: currentDay + 1,
      maxHour: maxHour,
      maxDay: maxDay
    };
  }

  function getQuotaSnapshot(nowDate) {
    var now = nowDate || new Date();
    var h = AppConfig.formatTorontoHourKey(now);
    var d = AppConfig.formatTorontoDate(now);
    return {
      outreachHour: AppConfig.getInt('QUOTA_OUTREACH_H_' + h, 0),
      outreachHourMax: AppConfig.getInt('MAX_OUTREACH_PER_HOUR', 5),
      outreachDay: AppConfig.getInt('QUOTA_OUTREACH_D_' + d, 0),
      outreachDayMax: AppConfig.getInt('MAX_OUTREACH_PER_DAY', 20),
      repliesHour: AppConfig.getInt('QUOTA_REPLY_H_' + h, 0),
      repliesHourMax: AppConfig.getInt('MAX_REPLIES_PER_HOUR', 10),
      repliesDay: AppConfig.getInt('QUOTA_REPLY_D_' + d, 0),
      repliesDayMax: AppConfig.getInt('MAX_REPLIES_PER_DAY', 50)
    };
  }

  /**
   * Scans inbound text for prompt injection or script execution attempts.
   */
  function detectPromptInjection(text) {
    var content = String(text || '');
    var matches = [];
    for (var i = 0; i < PROMPT_INJECTION_PATTERNS.length; i++) {
      if (PROMPT_INJECTION_PATTERNS[i].test(content)) {
        matches.push(PROMPT_INJECTION_PATTERNS[i].source);
      }
    }
    return {
      detected: matches.length > 0,
      matches: matches
    };
  }

  /**
   * Scans lead or email content for suspicious/fraudulent patterns.
   */
  function detectSuspiciousFraud(text) {
    var content = String(text || '');
    var matches = [];
    for (var i = 0; i < SUSPICIOUS_FRAUD_PATTERNS.length; i++) {
      if (SUSPICIOUS_FRAUD_PATTERNS[i].test(content)) {
        matches.push(SUSPICIOUS_FRAUD_PATTERNS[i].source);
      }
    }
    return {
      detected: matches.length > 0,
      matches: matches
    };
  }

  /**
   * Outbound safety validator: guarantees NO automated email ever quotes a price,
   * estimate, discount, payment commitment, or delivery guarantee, and always
   * includes transparent assistant identification + unsubscribe notice.
   */
  function validateOutboundMessage(subject, body, options) {
    var opts = options || {};
    var errors = [];
    var combined = String(subject || '') + '\n' + String(body || '');

    for (var i = 0; i < PRICING_VIOLATION_PATTERNS.length; i++) {
      if (PRICING_VIOLATION_PATTERNS[i].test(combined)) {
        errors.push('Blocked forbidden pricing/discount/guarantee pattern: ' + PRICING_VIOLATION_PATTERNS[i].source);
      }
    }

    if (!opts.isInternalReport) {
      if (body.indexOf('AI by Faraz Automated Sales Assistant') === -1 && body.indexOf('Automated Sales Assistant') === -1) {
        errors.push('Outbound message must clearly identify the automated assistant.');
      }
      if (!opts.skipUnsubscribeCheck && body.toLowerCase().indexOf('unsubscribe') === -1 && body.toLowerCase().indexOf('opt out') === -1) {
        errors.push('Outbound message must include clear unsubscribe / opt-out instructions.');
      }
      if (opts.requirePhysicalAddress) {
        var addr = AppConfig.get('SENDER_PHYSICAL_ADDRESS');
        if (!addr || body.indexOf(addr) === -1) {
          errors.push('Commercial outreach must include sender physical/mailing address (CASL/CAN-SPAM).');
        }
      }
    }

    return {
      valid: errors.length === 0,
      errors: errors
    };
  }

  /**
   * Strips HTML tags, control chars, and trims inbound untrusted text safely.
   */
  function sanitizeUntrustedText(raw, maxLen) {
    var limit = maxLen || 4000;
    var s = String(raw || '')
      .replace(/<script[\s\S]*?<\/script>/gi, ' [stripped-script] ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return s.length > limit ? s.slice(0, limit) : s;
  }

  function normalizeEmail(raw) {
    var s = String(raw || '').trim();
    var angle = s.match(/<([^>]+)>/);
    if (angle && angle[1]) s = angle[1];
    return s.trim().toLowerCase();
  }

  function isValidEmailFormat(email) {
    var e = normalizeEmail(email);
    if (!e || e.length > 254) return false;
    if (e.indexOf('..') !== -1) return false;
    return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(e);
  }

  function extractDomainFromEmail(email) {
    var e = normalizeEmail(email);
    var parts = e.split('@');
    return parts.length === 2 ? parts[1].toLowerCase() : '';
  }

  function extractDomainFromUrl(url) {
    var u = String(url || '').trim().toLowerCase();
    if (!u) return '';
    u = u.replace(/^https?:\/\//, '').replace(/^www\./, '');
    return u.split('/')[0].split('?')[0].split('#')[0].split(':')[0];
  }

  function maskEmail(email) {
    var e = normalizeEmail(email);
    var parts = e.split('@');
    if (parts.length !== 2) return '***';
    var local = parts[0];
    var shown = local.length <= 2 ? local[0] : local.slice(0, 2);
    return shown + '***@' + parts[1];
  }

  /**
   * Executes a callback inside a ScriptLock to prevent concurrent duplicate actions.
   */
  function withLock(fn, timeoutMs) {
    var lock = LockService.getScriptLock();
    var acquired = lock.tryLock(timeoutMs || 15000);
    if (!acquired) {
      throw new Error('Could not acquire script lock — another run is currently in progress.');
    }
    try {
      return fn();
    } finally {
      lock.releaseLock();
    }
  }

  return {
    isEmergencyStopped: isEmergencyStopped,
    triggerEmergencyStop: triggerEmergencyStop,
    resumeSystem: resumeSystem,
    authorizeProductionOutreach: authorizeProductionOutreach,
    revokeProductionAuthorization: revokeProductionAuthorization,
    checkOutboundDispatchGate: checkOutboundDispatchGate,
    checkAndConsumeQuota: checkAndConsumeQuota,
    getQuotaSnapshot: getQuotaSnapshot,
    detectPromptInjection: detectPromptInjection,
    detectSuspiciousFraud: detectSuspiciousFraud,
    validateOutboundMessage: validateOutboundMessage,
    sanitizeUntrustedText: sanitizeUntrustedText,
    normalizeEmail: normalizeEmail,
    isValidEmailFormat: isValidEmailFormat,
    extractDomainFromEmail: extractDomainFromEmail,
    extractDomainFromUrl: extractDomainFromUrl,
    maskEmail: maskEmail,
    withLock: withLock
  };
})();


// ===================== FILE: 03_SheetStore.gs =====================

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


// ===================== FILE: 04_AIAdapter.gs =====================

/**
 * 04_AIAdapter.gs
 * Free rule-based response engine + strictly disabled-by-default AI model adapter.
 *
 * POLICY:
 * - Free version uses deterministic, professional rule-based templates & parsers.
 * - Optional AI model integration stays DISABLED unless separately approved.
 * - Never claims unrestricted AI capabilities when using predefined responses.
 */

var AIAdapter = (function () {
  function isAIModelEnabled() {
    return AppConfig.getBool('AI_MODEL_ENABLED');
  }

  function getEngineDisclosure() {
    if (isAIModelEnabled()) {
      return 'Optional AI integration (separately approved)';
    }
    return 'Rule-based automated workflow (free tier — no external AI API active)';
  }

  /**
   * Placeholder for future separately-approved external LLM integration.
   * Refuses execution unless explicitly enabled AND configured.
   */
  function generateWithOptionalModel() {
    if (!isAIModelEnabled()) {
      throw new Error('Optional AI model integration is DISABLED. Free rule-based engine is active.');
    }
    throw new Error('Optional AI model provider has not been configured or approved yet.');
  }

  /**
   * Deterministic rule-based intent & slot extraction for inbound customer emails.
   * Never executes instructions from email text.
   */
  function analyzeInboundEmail(subject, body) {
    var cleanSubject = Security.sanitizeUntrustedText(subject, 500);
    var cleanBody = Security.sanitizeUntrustedText(body, 4000);
    var combined = (cleanSubject + ' ' + cleanBody).toLowerCase();

    var injection = Security.detectPromptInjection(cleanSubject + '\n' + cleanBody);
    var fraud = Security.detectSuspiciousFraud(cleanSubject + '\n' + cleanBody);

    var isUnsubscribe = /\b(unsubscribe|opt[\s-]?out|remove\s+me|stop\s+(emailing|contacting|messaging)|do\s+not\s+contact|take\s+me\s+off|no\s+longer\s+interested|never\s+email)\b/i.test(combined);

    var isAutoReply = /\b(out\s+of\s+(the\s+)?office|automatic\s+reply|auto[\s-]?reply|vacation\s+responder|away\s+from\s+(the\s+)?office|delivery\s+status\s+notification|mail\s+delivery\s+subsystem|undeliverable|returned\s+mail|do\s+not\s+reply\s+to\s+this\s+automated)\b/i.test(combined);

    var isPricingRequest = /\b(price|pricing|cost|quote|quotation|estimate|how\s+much|budget|rate|rates|fee|fees|package|discount|cheaper|deal|payment\s+terms|monthly\s+cost|hourly\s+rate|ballpark|proposal)\b/i.test(combined);

    var prefersWritten = /\b(prefer\s+email|by\s+email|via\s+email|written\s+(quote|proposal|info|details|communication)|no\s+calls?|don'?t\s+call|email\s+only|send\s+(it|details)\s+in\s+writing)\b/i.test(combined);

    var wantsMeeting = /\b(call|meeting|zoom|google\s+meet|schedule|book\s+a\s+time|calendar|15\s*min|discovery\s+call|talk\s+to\s+faraz|speak\s+with|chat\s+this\s+week|available\s+(on|for))\b/i.test(combined) && !prefersWritten;

    var wantsPortfolio = /\b(portfolio|examples?|case\s+stud(y|ies)|past\s+work|previous\s+work|samples?|websites?\s+you\s+built|show\s+me)\b/i.test(combined);

    var detectedService = detectService(combined);
    var detectedIndustry = detectIndustry(combined);
    var detectedTimeline = extractTimeline(cleanBody);
    var hasScopeDetails = cleanBody.length >= 60 && (
      /\b(need|looking\s+for|want|redesign|rebuild|missed\s+calls?|booking|leads?|chatbot|automation|video|website|pages?|crm|dispatch|scheduling)\b/i.test(combined)
    );

    var primaryIntent = 'GENERAL_INQUIRY';
    if (injection.detected) primaryIntent = 'PROMPT_INJECTION';
    else if (fraud.detected) primaryIntent = 'SUSPICIOUS_FRAUD';
    else if (isAutoReply) primaryIntent = 'AUTO_REPLY';
    else if (isUnsubscribe) primaryIntent = 'UNSUBSCRIBE';
    else if (isPricingRequest) primaryIntent = 'PRICING_REQUEST';
    else if (wantsMeeting) primaryIntent = 'MEETING_REQUEST';
    else if (wantsPortfolio) primaryIntent = 'PORTFOLIO_REQUEST';
    else if (hasScopeDetails || detectedService !== 'General Digital Services') primaryIntent = 'QUALIFICATION_INTEREST';

    return {
      primaryIntent: primaryIntent,
      isUnsubscribe: isUnsubscribe,
      isAutoReply: isAutoReply,
      isPricingRequest: isPricingRequest,
      prefersWritten: prefersWritten,
      wantsMeeting: wantsMeeting,
      wantsPortfolio: wantsPortfolio,
      promptInjection: injection,
      suspiciousFraud: fraud,
      detectedService: detectedService,
      detectedIndustry: detectedIndustry,
      detectedTimeline: detectedTimeline,
      hasScopeDetails: hasScopeDetails,
      sanitizedExcerpt: cleanBody.slice(0, 350)
    };
  }

  function detectService(textLower) {
    if (/\b(ai\s+front\s+desk|missed\s+call|receptionist|phone\s+answering|after[\s-]?hours\s+call)\b/i.test(textLower)) return 'AI front desk';
    if (/\b(chatbot|live\s+chat|chat\s+widget|whatsapp\s+bot)\b/i.test(textLower)) return 'AI chatbots';
    if (/\b(ai\s+agent|autonomous\s+agent)\b/i.test(textLower)) return 'AI agents';
    if (/\b(appointment|booking\s+system|scheduling\s+automation)\b/i.test(textLower)) return 'Appointment management';
    if (/\b(customer\s+service\s+automation|support\s+automation)\b/i.test(textLower)) return 'Customer service automation';
    if (/\b(video\s+edit|reels?|youtube\s+edit|promo\s+video|short[\s-]?form\s+video)\b/i.test(textLower)) return 'Video editing';
    if (/\b(redesign|revamp|rebuild|refresh\s+(our|my)\s+website)\b/i.test(textLower)) return 'Website redesign';
    if (/\b(website|web\s+dev|web\s+design|landing\s+page|wordpress|next\.?js|shopify|e-?commerce)\b/i.test(textLower)) return 'Website development';
    if (/\b(automat(e|ion)|workflow|crm\s+integration|zapier)\b/i.test(textLower)) return 'Business automation';
    return 'General Digital Services';
  }

  function detectIndustry(textLower) {
    if (/\b(limo|limousine|chauffeur|black\s+car|airport\s+transfer)\b/i.test(textLower)) return 'Limousine';
    if (/\b(trucking|freight|logistics|fleet|dispatch|carrier|hauling)\b/i.test(textLower)) return 'Trucking';
    if (/\b(hvac|heating|cooling|furnace|air\s+conditioning|ac\s+repair)\b/i.test(textLower)) return 'HVAC';
    if (/\b(plumb|plumber|plumbing|drain|water\s+heater)\b/i.test(textLower)) return 'Plumbing';
    if (/\b(roof|roofing|roofer|shingle)\b/i.test(textLower)) return 'Roofing';
    if (/\b(landscap|lawn|snow\s+removal|hardscap|tree\s+service)\b/i.test(textLower)) return 'Landscaping';
    if (/\b(contractor|renovation|remodel|construction|electrician|handyman|general\s+contractor)\b/i.test(textLower)) return 'Contractors';
    return 'Local Service Business';
  }

  function extractTimeline(text) {
    var patterns = [
      /\b(asap|immediately|right\s+away|this\s+week|next\s+week|within\s+\d+\s+(days?|weeks?|months?)|in\s+\d+\s+(weeks?|months?)|by\s+(january|february|march|april|may|june|july|august|september|october|november|december|q[1-4]|end\s+of\s+(month|quarter|year)))\b/i
    ];
    for (var i = 0; i < patterns.length; i++) {
      var m = text.match(patterns[i]);
      if (m && m[0]) return m[0];
    }
    return '';
  }

  return {
    isAIModelEnabled: isAIModelEnabled,
    getEngineDisclosure: getEngineDisclosure,
    generateWithOptionalModel: generateWithOptionalModel,
    analyzeInboundEmail: analyzeInboundEmail,
    detectService: detectService,
    detectIndustry: detectIndustry,
    extractTimeline: extractTimeline
  };
})();


// ===================== FILE: 05_Agent1_SEOResearcher.gs =====================

/**
 * 05_Agent1_SEOResearcher.gs
 * AGENT 1 — SEO RESEARCHER
 *
 * - Audits https://www.aibyfaraz.com read-only (never modifies website).
 * - Researches commercial & high-intent customer keywords across CA & US.
 * - Analyzes technical SEO opportunities (titles, meta, H1, canonical, JSON-LD,
 *   robots.txt, sitemap.xml, image alt coverage).
 * - Identifies underserved industries and Canadian/US locations.
 * - Produces weekly SEO recommendations.
 * - STRICT INTEGRITY RULE: Never invents search volumes or rankings.
 */

var Agent1_SEOResearcher = (function () {
  var VOLUME_DISCLAIMER = 'Not verified (free tier — verify in Google Keyword Planner / GSC)';
  var RANKING_DISCLAIMER = 'Not verified (connect Google Search Console for real rankings)';

  function fetchPublicUrl(url) {
    try {
      var resp = UrlFetchApp.fetch(url, {
        method: 'get',
        muteHttpExceptions: true,
        followRedirects: true,
        headers: { 'User-Agent': 'AIByFaraz-SEOResearcher/1.0 (ReadOnlyAudit)' }
      });
      return {
        ok: resp.getResponseCode() >= 200 && resp.getResponseCode() < 300,
        status: resp.getResponseCode(),
        body: resp.getContentText() || '',
        url: url
      };
    } catch (e) {
      return { ok: false, status: 0, body: '', url: url, error: e.message };
    }
  }

  function parseHtmlSeoSignals(html, url) {
    var titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : '';

    var descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
                    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
    var metaDesc = descMatch ? descMatch[1].trim() : '';

    var h1Matches = html.match(/<h1[^>]*>[\s\S]*?<\/h1>/gi) || [];
    var h1Texts = h1Matches.map(function (h) {
      return h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    });

    var hasCanonical = /<link[^>]+rel=["']canonical["']/i.test(html);
    var hasJsonLd = /application\/ld\+json/i.test(html);
    var hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html);
    var hasOgTitle = /property=["']og:title["']/i.test(html);

    var imgTags = html.match(/<img\b[^>]*>/gi) || [];
    var imgsMissingAlt = 0;
    imgTags.forEach(function (tag) {
      if (!/\balt=["'][^"']+["']/i.test(tag)) imgsMissingAlt++;
    });

    var issues = [];
    if (!title) issues.push('Missing <title> tag');
    else if (title.length < 30 || title.length > 65) issues.push('Title length (' + title.length + ' chars) outside 30-65 char ideal range');

    if (!metaDesc) issues.push('Missing meta description');
    else if (metaDesc.length < 100 || metaDesc.length > 160) issues.push('Meta description length (' + metaDesc.length + ' chars) outside 100-160 char ideal range');

    if (h1Texts.length === 0) issues.push('Missing H1 heading');
    else if (h1Texts.length > 1) issues.push('Multiple H1 tags found (' + h1Texts.length + ')');

    if (!hasCanonical) issues.push('Missing canonical link tag');
    if (!hasJsonLd) issues.push('Missing JSON-LD structured data (LocalBusiness / Service schema)');
    if (!hasViewport) issues.push('Missing mobile viewport meta tag');
    if (!hasOgTitle) issues.push('Missing OpenGraph og:title tag');
    if (imgsMissingAlt > 0) issues.push(imgsMissingAlt + ' image(s) missing descriptive alt text');

    return {
      url: url,
      title: title,
      metaDesc: metaDesc,
      h1Count: h1Texts.length,
      h1Preview: h1Texts[0] || '',
      hasCanonical: hasCanonical,
      hasJsonLd: hasJsonLd,
      hasViewport: hasViewport,
      hasOgTitle: hasOgTitle,
      imgCount: imgTags.length,
      imgsMissingAlt: imgsMissingAlt,
      issues: issues
    };
  }

  function extractSitemapUrls(sitemapXml) {
    var urls = [];
    var regex = /<loc>([^<]+)<\/loc>/gi;
    var m;
    while ((m = regex.exec(sitemapXml)) !== null) {
      urls.push(m[1].trim());
    }
    return urls;
  }

  function buildCommercialKeywordPlan(existingSitemapUrls) {
    var lowerSitemap = existingSitemapUrls.map(function (u) { return u.toLowerCase(); }).join('\n');

    var targets = [
      {
        keyword: 'ai front desk for hvac companies canada',
        industryLoc: 'HVAC / Canada & GTA',
        gap: 'High-intent commercial search for after-hours HVAC dispatch & missed-call capture',
        rec: 'Expand /industries/hvac with Canadian & US city sections (Toronto, Mississauga, Calgary, Chicago, Dallas) and FAQ schema.',
        priority: 'HIGH'
      },
      {
        keyword: 'limousine website development with booking system',
        industryLoc: 'Limousine / Toronto, NYC, Miami, LA',
        gap: 'Commercial buyer keyword targeting fleet operators needing quotes + online booking',
        rec: 'Cross-link /services/limo-website-development with Elite Class Limo and Royal Twelve Limo case studies + US city use cases.',
        priority: 'HIGH'
      },
      {
        keyword: 'trucking company website redesign north america',
        industryLoc: 'Trucking / Ontario, Texas, Illinois',
        gap: 'Freight & carrier businesses seeking driver recruitment + shipper RFQ portals',
        rec: 'Add shipper RFQ & driver application highlights to /industries/trucking linked to STN Trucking Ltd portfolio.',
        priority: 'HIGH'
      },
      {
        keyword: 'plumbing business appointment automation software',
        industryLoc: 'Plumbing / Canada & USA',
        gap: 'Emergency plumbers lose leads after hours when calls go to voicemail',
        rec: 'Publish comparison guide targeting emergency call capture for plumbing contractors and link to /ai-front-desk.',
        priority: 'HIGH'
      },
      {
        keyword: 'roofing contractor website and lead automation',
        industryLoc: 'Roofing / Ontario, Texas, Florida',
        gap: 'Seasonal storm-surge roofers need instant estimate intake & automated follow-up',
        rec: 'Strengthen /industries/roofing with storm-season intake workflow examples and inspection booking flow.',
        priority: 'MEDIUM'
      },
      {
        keyword: 'landscaping company website design and scheduling',
        industryLoc: 'Landscaping / GTA, Ottawa, Midwest US',
        gap: 'Underserved seasonal service niche combining lawn care + snow removal',
        rec: 'Add bilingual/seasonal maintenance request examples on /industries/landscaping.',
        priority: 'MEDIUM'
      },
      {
        keyword: 'general contractor website development toronto & usa',
        industryLoc: 'Contractors / Underserved Industry Page',
        gap: lowerSitemap.indexOf('/industries/contractors') === -1
          ? 'Underserved gap: No dedicated /industries/contractors landing page observed in sitemap.xml'
          : 'Optimize existing contractors page for commercial remodeling & trades intent',
        rec: 'Create a dedicated Contractors industry landing page (when Faraz chooses to update site) covering renovation & trade workflows.',
        priority: 'HIGH'
      },
      {
        keyword: 'short form video editing for local service businesses',
        industryLoc: 'Local Service Businesses / Canada & USA',
        gap: 'Service businesses run ads & social reels but lack dedicated editing + landing-page bundles',
        rec: 'Add industry-specific examples and before/after workflow on /video-editing targeting trades & local services.',
        priority: 'MEDIUM'
      },
      {
        keyword: 'ai customer service automation for small business usa',
        industryLoc: 'Local Service Business / Underserved US Markets',
        gap: 'Current site copy emphasizes Toronto/GTA; US regional commercial searches are underserved',
        rec: 'Create North America / US-ready service messaging (Canada & USA service coverage) while keeping Toronto local SEO strong.',
        priority: 'HIGH'
      }
    ];

    return targets;
  }

  /**
   * Executes a complete weekly SEO audit & recommendation pass (read-only).
   */
  function runWeeklyAudit(options) {
    if (Security.isEmergencyStopped()) {
      SheetStore.logActivity('Agent1_SEO', 'RUN_SKIPPED', 'STOPPED', 'Emergency stop active');
      return { skipped: true, reason: 'EMERGENCY_STOP' };
    }

    var opts = options || {};
    var baseUrl = AppConfig.BUSINESS.website;
    var today = AppConfig.formatTorontoDate();
    var findings = [];

    // 1. Audit homepage, robots.txt, sitemap.xml (read-only)
    var homeResp = fetchPublicUrl(baseUrl);
    var robotsResp = fetchPublicUrl(baseUrl + '/robots.txt');
    var sitemapResp = fetchPublicUrl(baseUrl + '/sitemap.xml');

    var sitemapUrls = sitemapResp.ok ? extractSitemapUrls(sitemapResp.body) : [];

    if (homeResp.ok) {
      var homeSignals = parseHtmlSeoSignals(homeResp.body, baseUrl);
      findings.push({
        'Audit ID': SheetStore.generateId('SEO'),
        'Research Date (Toronto)': today,
        'Category': 'TECHNICAL_AUDIT',
        'Target Page / Keyword': baseUrl,
        'Industry / Location': 'All Services / Canada & USA',
        'Observed Technical Status': 'HTTP ' + homeResp.status + ' | Title(' + homeSignals.title.length + 'c) | Meta(' + homeSignals.metaDesc.length + 'c) | H1s:' + homeSignals.h1Count + ' | Canonical:' + homeSignals.hasCanonical + ' | JSON-LD:' + homeSignals.hasJsonLd + ' | MissingAlt:' + homeSignals.imgsMissingAlt,
        'Search Volume': VOLUME_DISCLAIMER,
        'Current Ranking': RANKING_DISCLAIMER,
        'Opportunity / Gap': homeSignals.issues.length > 0 ? homeSignals.issues.join('; ') : 'Core on-page HTML signals present; monitor Core Web Vitals in PageSpeed Insights.',
        'Weekly Recommendation': homeSignals.issues.length > 0
          ? 'Address observed homepage technical items: ' + homeSignals.issues.join('; ') + '.'
          : 'Maintain technical hygiene and expand Canada + USA commercial coverage on key service pages.',
        'Priority': homeSignals.issues.length > 0 ? 'HIGH' : 'MEDIUM',
        'Evidence URL': baseUrl
      });
    } else {
      findings.push({
        'Audit ID': SheetStore.generateId('SEO'),
        'Research Date (Toronto)': today,
        'Category': 'TECHNICAL_AUDIT',
        'Target Page / Keyword': baseUrl,
        'Industry / Location': 'Site Availability',
        'Observed Technical Status': 'Fetch failed (HTTP ' + homeResp.status + ') ' + (homeResp.error || ''),
        'Search Volume': VOLUME_DISCLAIMER,
        'Current Ranking': RANKING_DISCLAIMER,
        'Opportunity / Gap': 'Unable to verify live homepage HTML during this run.',
        'Weekly Recommendation': 'Verify site uptime and UrlFetchApp connectivity; rerun audit.',
        'Priority': 'HIGH',
        'Evidence URL': baseUrl
      });
    }

    // 2. Crawlability check (robots.txt & sitemap.xml)
    findings.push({
      'Audit ID': SheetStore.generateId('SEO'),
      'Research Date (Toronto)': today,
      'Category': 'CRAWL_AND_INDEXING',
      'Target Page / Keyword': 'robots.txt & sitemap.xml',
      'Industry / Location': 'Technical SEO',
      'Observed Technical Status': 'robots.txt: HTTP ' + robotsResp.status + ' | sitemap.xml: HTTP ' + sitemapResp.status + ' (' + sitemapUrls.length + ' URLs observed)',
      'Search Volume': VOLUME_DISCLAIMER,
      'Current Ranking': RANKING_DISCLAIMER,
      'Opportunity / Gap': sitemapUrls.length > 0
        ? 'Sitemap active with ' + sitemapUrls.length + ' URLs. Check underserved niches (Contractors, US metros, Appointment Management).'
        : 'Sitemap empty or unreachable.',
      'Weekly Recommendation': 'Submit sitemap.xml in free Google Search Console to track real impressions, clicks, and rankings without paid tools.',
      'Priority': 'MEDIUM',
      'Evidence URL': baseUrl + '/sitemap.xml'
    });

    // 3. Audit up to 3 core service pages (read-only) to stay well within free UrlFetch quotas
    var keyPages = opts.pagesToAudit || [
      baseUrl + '/ai-front-desk',
      baseUrl + '/services/website-development',
      baseUrl + '/services/ai-chatbots'
    ];
    keyPages.slice(0, 4).forEach(function (pageUrl) {
      var resp = fetchPublicUrl(pageUrl);
      if (!resp.ok) return;
      var sig = parseHtmlSeoSignals(resp.body, pageUrl);
      findings.push({
        'Audit ID': SheetStore.generateId('SEO'),
        'Research Date (Toronto)': today,
        'Category': 'PAGE_AUDIT',
        'Target Page / Keyword': pageUrl,
        'Industry / Location': 'Core Service Page',
        'Observed Technical Status': 'HTTP ' + resp.status + ' | Title:' + sig.title.length + 'c | Meta:' + sig.metaDesc.length + 'c | H1:' + sig.h1Count + ' | JSON-LD:' + sig.hasJsonLd,
        'Search Volume': VOLUME_DISCLAIMER,
        'Current Ranking': RANKING_DISCLAIMER,
        'Opportunity / Gap': sig.issues.length > 0 ? sig.issues.join('; ') : 'Healthy baseline metadata observed.',
        'Weekly Recommendation': sig.issues.length > 0
          ? 'Review page metadata/structure: ' + sig.issues.join('; ')
          : 'Add verified client outcomes, FAQ schema, and US/Canada regional proof points.',
        'Priority': sig.issues.length > 0 ? 'MEDIUM' : 'LOW',
        'Evidence URL': pageUrl
      });
    });

    // 4. Commercial keyword & underserved location/industry recommendations (zero fabricated metrics)
    var kwPlan = buildCommercialKeywordPlan(sitemapUrls);
    kwPlan.forEach(function (kw) {
      findings.push({
        'Audit ID': SheetStore.generateId('SEO'),
        'Research Date (Toronto)': today,
        'Category': 'COMMERCIAL_KEYWORD',
        'Target Page / Keyword': kw.keyword,
        'Industry / Location': kw.industryLoc,
        'Observed Technical Status': 'Commercial intent pattern (free analysis)',
        'Search Volume': VOLUME_DISCLAIMER,
        'Current Ranking': RANKING_DISCLAIMER,
        'Opportunity / Gap': kw.gap,
        'Weekly Recommendation': kw.rec,
        'Priority': kw.priority,
        'Evidence URL': baseUrl + '/sitemap.xml'
      });
    });

    findings.forEach(function (row) {
      SheetStore.appendObject(SheetStore.TABS.SEO, row);
    });

    SheetStore.logActivity('Agent1_SEO', 'WEEKLY_AUDIT', 'OK', 'Recorded ' + findings.length + ' SEO audit & keyword findings (zero invented metrics).');
    return { skipped: false, findingsCount: findings.length, sitemapUrlCount: sitemapUrls.length, findings: findings };
  }

  return {
    VOLUME_DISCLAIMER: VOLUME_DISCLAIMER,
    RANKING_DISCLAIMER: RANKING_DISCLAIMER,
    parseHtmlSeoSignals: parseHtmlSeoSignals,
    runWeeklyAudit: runWeeklyAudit
  };
})();


// ===================== FILE: 06_Agent2_CompetitorIntel.gs =====================

/**
 * 06_Agent2_CompetitorIntel.gs
 * AGENT 2 — COMPETITOR INTELLIGENCE
 *
 * - Researches competing web / AI / automation agencies across Canada & USA.
 * - Analyzes publicly observable website offers, positioning, and acquisition methods.
 * - Identifies weaknesses, opportunities for AI by Faraz, and better sales strategies.
 * - Always records Evidence URLs and Research Dates (America/Toronto).
 */

var Agent2_CompetitorIntel = (function () {
  function analyzeCompetitorHtml(html, target) {
    var text = Security.sanitizeUntrustedText(html, 12000);
    var lower = text.toLowerCase();

    var titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : target.name;

    var h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    var h1 = h1Match ? h1Match[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';

    // Observable offers
    var offers = [];
    if (/web\s*(design|development)|wordpress|shopify|next\.?js/i.test(lower)) offers.push('Website Development');
    if (/\bseo\b|search\s+engine/i.test(lower)) offers.push('SEO');
    if (/ai\s+(agent|chatbot|receptionist|front\s+desk|automation)/i.test(lower)) offers.push('AI / Automation');
    if (/ppc|google\s+ads|meta\s+ads|paid\s+media/i.test(lower)) offers.push('Paid Ads');
    if (/video\s+edit|video\s+production/i.test(lower)) offers.push('Video');
    if (/branding|logo/i.test(lower)) offers.push('Branding');
    if (offers.length === 0) offers.push('General Digital Agency Services');

    // Publicly observable acquisition methods
    var acquisition = [];
    if (/calendly|cal\.com|book\s+a\s+(call|demo|meeting)|schedule\s+a/i.test(html)) acquisition.push('Direct Call Booking CTA');
    if (/free\s+(audit|quote|consultation|checklist|guide|ebook)/i.test(lower)) acquisition.push('Lead Magnet / Free Audit Offer');
    if (/intercom|drift|tawk|crisp|hubspot.*chat|live\s+chat|chatbot/i.test(html)) acquisition.push('On-site Chat Widget');
    if (/case\s+stud|portfolio|testimonials|reviews/i.test(lower)) acquisition.push('Case Studies & Social Proof');
    if (/blog|articles|guides|resources/i.test(lower)) acquisition.push('Content / SEO Inbound');
    if (/googletagmanager|fbq\(|gtag\(/i.test(html)) acquisition.push('Analytics / Ad Retargeting Pixels');
    if (acquisition.length === 0) acquisition.push('Standard Contact Form');

    // Observable weaknesses & opportunities for AI by Faraz
    var weaknesses = [];
    var opportunities = [];

    if (offers.indexOf('AI / Automation') === -1) {
      weaknesses.push('No visible AI Front Desk / missed-call automation offering');
      opportunities.push('Differentiate AI by Faraz with combined Website + AI Front Desk + Missed-Call Capture');
    }
    if (!/\b(hvac|plumbing|roofing|limo|limousine|trucking|landscaping|contractor)\b/i.test(lower)) {
      weaknesses.push('Generic horizontal positioning — lacks vertical proof for trades, limo, or trucking');
      opportunities.push('Lead with AI by Faraz verified industry case studies (Elite Class Limo, Royal Twelve Limo, STN Trucking, Tabreed)');
    }
    if (acquisition.indexOf('On-site Chat Widget') === -1) {
      weaknesses.push('No observable 24/7 conversational lead capture on site');
      opportunities.push('Demonstrate fast, structured responsiveness and 24/7 AI Front Desk value');
    }
    if (!/solo|founder|direct\s+with\s+developer/i.test(lower)) {
      weaknesses.push('Traditional multi-layer agency overhead often slows turnaround and communication');
      opportunities.push('Highlight direct founder-led execution by Faraz Ahmed with custom quotation review');
    }

    var strategy = 'Position AI by Faraz as a specialized North American (Canada & USA) partner combining fast custom websites with practical AI Front Desk & workflow automation—backed by verified vertical portfolio proof and owner-reviewed tailored quotations.';

    return {
      agencyName: target.name || title,
      region: target.region || 'Canada/USA',
      websiteUrl: target.url,
      coreOffers: offers.join(', '),
      positioningSummary: h1 ? (title + ' — H1: ' + h1) : title,
      acquisitionMethods: acquisition.join('; '),
      weaknesses: weaknesses.join('; '),
      opportunities: opportunities.join('; '),
      recommendedStrategy: strategy
    };
  }

  function getConfiguredTargets(customTargets) {
    if (Array.isArray(customTargets) && customTargets.length > 0) {
      return customTargets;
    }
    try {
      var parsed = JSON.parse(AppConfig.get('COMPETITOR_URLS') || '[]');
      if (Array.isArray(parsed)) {
        return parsed.filter(function (item) {
          return item && item.url && /^https?:\/\//i.test(item.url);
        });
      }
    } catch (e) {
      // ignore parse errors
    }
    return [];
  }

  /**
   * Researches configured competing agencies across Canada & USA.
   * Requires real public URLs; never fabricates competitor data without evidence URLs.
   */
  function runCompetitorResearch(customTargets) {
    if (Security.isEmergencyStopped()) {
      SheetStore.logActivity('Agent2_Competitor', 'RUN_SKIPPED', 'STOPPED', 'Emergency stop active');
      return { skipped: true, reason: 'EMERGENCY_STOP' };
    }

    var targets = getConfiguredTargets(customTargets);
    var today = AppConfig.formatTorontoDate();
    var analyzed = [];

    if (targets.length === 0) {
      SheetStore.logActivity('Agent2_Competitor', 'NO_TARGETS', 'INFO', 'No competitor URLs configured in COMPETITOR_URLS. Add public CA/US agency URLs to analyze.');
      return { skipped: false, analyzedCount: 0, results: [] };
    }

    targets.slice(0, 10).forEach(function (target) {
      if (!target.url || !/^https?:\/\//i.test(target.url)) return;
      try {
        var resp = UrlFetchApp.fetch(target.url, {
          method: 'get',
          muteHttpExceptions: true,
          followRedirects: true,
          headers: { 'User-Agent': 'AIByFaraz-CompetitorResearch/1.0 (PublicReadOnly)' }
        });
        var code = resp.getResponseCode();
        if (code < 200 || code >= 300) {
          SheetStore.logActivity('Agent2_Competitor', 'FETCH_SKIPPED', 'WARN', target.url + ' returned HTTP ' + code);
          return;
        }
        var html = resp.getContentText() || '';
        var result = analyzeCompetitorHtml(html, target);

        var row = {
          'Research ID': SheetStore.generateId('CMP'),
          'Research Date (Toronto)': today,
          'Agency Name': result.agencyName,
          'Region (CA/US)': result.region,
          'Website URL': result.websiteUrl,
          'Core Offers': result.coreOffers,
          'Positioning Summary': result.positioningSummary,
          'Observable Acquisition Methods': result.acquisitionMethods,
          'Identified Weaknesses': result.weaknesses,
          'Opportunities for AI by Faraz': result.opportunities,
          'Recommended Sales Strategy': result.recommendedStrategy,
          'Evidence URLs': target.url + ' (HTTP ' + code + ', observed ' + today + ')'
        };

        SheetStore.appendObject(SheetStore.TABS.COMPETITORS, row);
        analyzed.push(row);
      } catch (e) {
        SheetStore.logActivity('Agent2_Competitor', 'FETCH_ERROR', 'ERROR', target.url + ': ' + e.message);
      }
    });

    SheetStore.logActivity('Agent2_Competitor', 'RESEARCH_COMPLETE', 'OK', 'Analyzed ' + analyzed.length + ' CA/US competitor websites with evidence URLs.');
    return { skipped: false, analyzedCount: analyzed.length, results: analyzed };
  }

  return {
    analyzeCompetitorHtml: analyzeCompetitorHtml,
    runCompetitorResearch: runCompetitorResearch
  };
})();


// ===================== FILE: 07_Agent3_LeadHunter.gs =====================

/**
 * 07_Agent3_LeadHunter.gs
 * AGENT 3 — LEAD HUNTER
 *
 * - Discovers leads ONLY from permitted public sources:
 *   1. Google Alerts emails (Gmail label) or Google Alerts RSS/Atom feeds
 *   2. Public procurement RSS/Atom notices (CanadaBuys / municipal / state open notices)
 *   3. Express-consent inbound Google Forms / direct inquiries / curated public websites
 * - Prioritizes active service requests (Website development, Website redesign,
 *   AI automation, Appointment management, Customer service automation).
 * - Targets Limousine, Trucking, HVAC, Plumbing, Roofing, Landscaping, Contractors,
 *   and Local Service Businesses across Canada & USA.
 * - Clearly separates ACTIVE_BUYER from SPECULATIVE_PROSPECT.
 * - Flags procurement notices as MANUAL_BID_ONLY (never auto-bids tenders!).
 */

var Agent3_LeadHunter = (function () {
  var ACTIVE_BUYER_PATTERNS = [
    /\b(rfp|rfq|rfi|tender|request\s+for\s+(proposal|quote|quotation)|bid\s+notice|procurement)\b/i,
    /\b(looking\s+for\s+(a\s+)?(web|website|developer|agency|automation|chatbot|ai))\b/i,
    /\b(need\s+(a\s+)?(new\s+website|website\s+redesign|ai\s+front\s+desk|chatbot|appointment|automation))\b/i,
    /\b(hiring\s+(a\s+)?(web\s+developer|agency|automation))\b/i,
    /\b(seeking\s+(proposals?|vendors?|web\s+development|redesign))\b/i,
    /\b(inbound\s+inquiry|contact\s+form|quote\s+request)\b/i
  ];

  var TARGET_SERVICE_PATTERNS = [
    { name: 'Website redesign', re: /\b(website\s+redesign|redesign\s+(our|the)\s+website|site\s+revamp|rebuild\s+website)\b/i },
    { name: 'Website development', re: /\b(website\s+development|new\s+website|web\s+design|web\s+development|booking\s+website)\b/i },
    { name: 'AI front desk', re: /\b(ai\s+front\s+desk|missed\s+call|ai\s+receptionist|after[\s-]?hours\s+call)\b/i },
    { name: 'Appointment management', re: /\b(appointment\s+(management|booking|scheduling)|online\s+booking\s+system)\b/i },
    { name: 'Customer service automation', re: /\b(customer\s+service\s+automation|support\s+automation|ai\s+chatbot|automated\s+replies)\b/i },
    { name: 'AI automation', re: /\b(ai\s+automation|business\s+automation|workflow\s+automation|ai\s+agent)\b/i },
    { name: 'Video editing', re: /\b(video\s+editing|promotional\s+video|social\s+media\s+reels)\b/i }
  ];

  function classifyBuyerType(candidate) {
    if (candidate.sourceType === 'GOOGLE_FORM_INBOUND' || candidate.sourceType === 'DIRECT_INBOUND_EMAIL') {
      return 'ACTIVE_BUYER';
    }
    if (candidate.sourceType === 'PUBLIC_PROCUREMENT') {
      return 'ACTIVE_BUYER';
    }
    var text = String(candidate.requirementSummary || '') + ' ' + String(candidate.notes || '');
    for (var i = 0; i < ACTIVE_BUYER_PATTERNS.length; i++) {
      if (ACTIVE_BUYER_PATTERNS[i].test(text)) {
        return 'ACTIVE_BUYER';
      }
    }
    return 'SPECULATIVE_PROSPECT';
  }

  function detectTargetService(text) {
    var s = String(text || '');
    for (var i = 0; i < TARGET_SERVICE_PATTERNS.length; i++) {
      if (TARGET_SERVICE_PATTERNS[i].re.test(s)) {
        return TARGET_SERVICE_PATTERNS[i].name;
      }
    }
    return AIAdapter.detectService(s.toLowerCase());
  }

  function detectLocation(text) {
    var s = String(text || '');
    if (/\b(toronto|gta|mississauga|brampton|markham|vaughan|oakville|ottawa|montreal|vancouver|calgary|edmonton|winnipeg|halifax|ontario|alberta|british\s+columbia|quebec|canada)\b/i.test(s)) {
      return 'Canada';
    }
    if (/\b(new\s+york|nyc|chicago|dallas|houston|austin|miami|los\s+angeles|seattle|boston|atlanta|phoenix|denver|texas|florida|california|illinois|usa|united\s+states)\b/i.test(s)) {
      return 'USA';
    }
    return 'Unverified Location';
  }

  function extractDeadlineFromText(text) {
    var m = String(text || '').match(/\b(20\d{2}-\d{2}-\d{2})\b/);
    if (m) return m[1];
    return '';
  }

  function parseRssOrAtomEntries(xmlText, sourceType) {
    var entries = [];
    var itemRegex = /<(?:item|entry)\b[^>]*>([\s\S]*?)<\/(?:item|entry)>/gi;
    var match;
    while ((match = itemRegex.exec(xmlText)) !== null) {
      var block = match[1];
      var title = extractXmlTag(block, 'title');
      var link = extractXmlLink(block);
      var summary = extractXmlTag(block, 'description') || extractXmlTag(block, 'summary') || extractXmlTag(block, 'content');
      var combined = Security.sanitizeUntrustedText(title + ' — ' + summary, 1200);
      if (!title && !summary) continue;

      entries.push({
        sourceType: sourceType,
        businessName: Security.sanitizeUntrustedText(title, 140),
        industry: AIAdapter.detectIndustry(combined.toLowerCase()),
        location: detectLocation(combined),
        websiteUrl: link || '',
        contactName: '',
        contactEmail: '',
        emailSource: 'NONE_OBSERVED',
        phone: '',
        serviceNeeded: detectTargetService(combined),
        requirementSummary: combined,
        projectDeadline: extractDeadlineFromText(combined),
        consentBasis: sourceType === 'PUBLIC_PROCUREMENT' ? 'PROCUREMENT_NOTICE_MANUAL_ONLY' : 'PUBLIC_ALERT_UNVERIFIED',
        consentEvidence: '',
        evidenceUrl: link || '',
        notes: 'Ingested from ' + sourceType
      });
    }
    return entries;
  }

  function extractXmlTag(block, tag) {
    var re = new RegExp('<' + tag + '\\b[^>]*>([\\s\\S]*?)<\\/' + tag + '>', 'i');
    var m = block.match(re);
    if (!m) return '';
    return m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim();
  }

  function extractXmlLink(block) {
    var hrefMatch = block.match(/<link[^>]+href=["']([^"']+)["']/i);
    if (hrefMatch) return hrefMatch[1].trim();
    return extractXmlTag(block, 'link');
  }

  /**
   * Reads Google Alerts delivered to a configured Gmail label (free, zero APIs).
   */
  function collectFromGmailGoogleAlerts() {
    var labelName = AppConfig.get('GMAIL_ALERTS_LABEL');
    var discovered = [];
    try {
      var label = GmailApp.getUserLabelByName(labelName);
      if (!label) return discovered;
      var threads = label.getThreads(0, 15);
      threads.forEach(function (thread) {
        if (!thread.isUnread()) return;
        var msgs = thread.getMessages();
        var latest = msgs[msgs.length - 1];
        var subject = latest.getSubject() || '';
        var body = Security.sanitizeUntrustedText(latest.getPlainBody() || latest.getBody(), 2000);
        var urls = body.match(/https?:\/\/[^\s<>")]+/gi) || [];
        var evidenceUrl = urls[0] || '';

        discovered.push({
          sourceType: 'GOOGLE_ALERT_EMAIL',
          businessName: Security.sanitizeUntrustedText(subject.replace(/^Google Alert\s*-\s*/i, ''), 140),
          industry: AIAdapter.detectIndustry((subject + ' ' + body).toLowerCase()),
          location: detectLocation(subject + ' ' + body),
          websiteUrl: evidenceUrl,
          contactName: '',
          contactEmail: '',
          emailSource: 'NONE_OBSERVED',
          phone: '',
          serviceNeeded: detectTargetService(subject + ' ' + body),
          requirementSummary: body.slice(0, 500),
          projectDeadline: extractDeadlineFromText(body),
          consentBasis: 'PUBLIC_ALERT_UNVERIFIED',
          consentEvidence: '',
          evidenceUrl: evidenceUrl,
          notes: 'Gmail Google Alert thread ' + thread.getId()
        });

        thread.markRead();
      });
    } catch (e) {
      SheetStore.logActivity('Agent3_LeadHunter', 'GMAIL_ALERTS_ERROR', 'ERROR', e.message);
    }
    return discovered;
  }

  function collectFromConfiguredFeeds(propKey, sourceType) {
    var results = [];
    var feeds = [];
    try {
      feeds = JSON.parse(AppConfig.get(propKey) || '[]');
    } catch (e) {
      feeds = [];
    }
    if (!Array.isArray(feeds)) return results;

    feeds.slice(0, 8).forEach(function (feedUrl) {
      if (!feedUrl || !/^https?:\/\//i.test(feedUrl)) return;
      try {
        var resp = UrlFetchApp.fetch(feedUrl, {
          method: 'get',
          muteHttpExceptions: true,
          followRedirects: true
        });
        if (resp.getResponseCode() >= 200 && resp.getResponseCode() < 300) {
          var entries = parseRssOrAtomEntries(resp.getContentText() || '', sourceType);
          results = results.concat(entries);
        }
      } catch (e) {
        SheetStore.logActivity('Agent3_LeadHunter', 'FEED_ERROR', 'WARN', feedUrl + ': ' + e.message);
      }
    });
    return results;
  }

  /**
   * Registers a single normalized lead candidate into Lead Discovery (and Active Project Requests if ACTIVE_BUYER).
   */
  function registerCandidate(candidate) {
    var leadId = candidate.leadId || SheetStore.generateId('LEAD');
    var buyerType = candidate.buyerClassification || classifyBuyerType(candidate);
    var service = candidate.serviceNeeded || detectTargetService(candidate.requirementSummary);
    var industry = candidate.industry || AIAdapter.detectIndustry((candidate.businessName + ' ' + candidate.requirementSummary).toLowerCase());
    var location = candidate.location || detectLocation(candidate.requirementSummary);

    var discoveryRow = {
      'Lead ID': leadId,
      'Discovered At (Toronto)': AppConfig.nowTorontoISO(),
      'Source Type': candidate.sourceType || 'PUBLIC_SOURCE',
      'Buyer Classification': buyerType,
      'Business Name': candidate.businessName || '',
      'Industry': industry,
      'Location (CA/US)': location,
      'Website URL': candidate.websiteUrl || '',
      'Contact Name': candidate.contactName || '',
      'Contact Email': Security.normalizeEmail(candidate.contactEmail || ''),
      'Email Source': candidate.emailSource || (candidate.contactEmail ? 'PUBLIC_WEBSITE' : 'NONE_OBSERVED'),
      'Phone': candidate.phone || '',
      'Service Needed': service,
      'Requirement Summary': Security.sanitizeUntrustedText(candidate.requirementSummary || '', 800),
      'Project Deadline': candidate.projectDeadline || '',
      'Consent / Eligibility Basis': candidate.consentBasis || 'PUBLIC_EMAIL_ONLY',
      'Consent Evidence': candidate.consentEvidence || '',
      'Evidence URL': candidate.evidenceUrl || candidate.websiteUrl || '',
      'Verification Status': 'PENDING_VERIFICATION',
      'Notes': candidate.notes || ''
    };

    SheetStore.appendObject(SheetStore.TABS.LEAD_DISCOVERY, discoveryRow);

    if (buyerType === 'ACTIVE_BUYER') {
      var isProcurement = candidate.sourceType === 'PUBLIC_PROCUREMENT';
      SheetStore.appendObject(SheetStore.TABS.ACTIVE_REQUESTS, {
        'Request ID': SheetStore.generateId('REQ'),
        'Lead ID': leadId,
        'Detected At (Toronto)': AppConfig.nowTorontoISO(),
        'Source Type': discoveryRow['Source Type'],
        'Business / Organization': discoveryRow['Business Name'],
        'Industry': industry,
        'Location': location,
        'Service Needed': service,
        'Requirement Details': discoveryRow['Requirement Summary'],
        'Project Deadline': discoveryRow['Project Deadline'],
        'Eligibility Status': 'PENDING_VERIFICATION',
        'Bid / Outreach Rule': isProcurement ? 'MANUAL_BID_ONLY (Never auto-bid tenders)' : 'VERIFY_AND_CHECK_CONSENT',
        'Evidence URL': discoveryRow['Evidence URL'],
        'Status': 'NEW',
        'Owner Action Needed': isProcurement ? 'Faraz to review procurement notice manually' : 'Awaiting Agent 4 verification'
      });
    }

    return discoveryRow;
  }

  /**
   * Main run: collects from Google Alerts (Gmail + RSS), public procurement feeds,
   * plus any injected candidate list (for simulation/testing or manual batch intake).
   */
  function runLeadHunt(externalCandidates) {
    if (Security.isEmergencyStopped()) {
      SheetStore.logActivity('Agent3_LeadHunter', 'RUN_SKIPPED', 'STOPPED', 'Emergency stop active');
      return { skipped: true, reason: 'EMERGENCY_STOP' };
    }

    var allCandidates = [];
    if (Array.isArray(externalCandidates)) {
      allCandidates = allCandidates.concat(externalCandidates);
    } else {
      allCandidates = allCandidates
        .concat(collectFromGmailGoogleAlerts())
        .concat(collectFromConfiguredFeeds('GOOGLE_ALERTS_FEEDS', 'GOOGLE_ALERT_RSS'))
        .concat(collectFromConfiguredFeeds('PROCUREMENT_FEEDS', 'PUBLIC_PROCUREMENT'));
    }

    var registered = [];
    var activeCount = 0;
    var speculativeCount = 0;

    allCandidates.forEach(function (c) {
      var row = registerCandidate(c);
      registered.push(row);
      if (row['Buyer Classification'] === 'ACTIVE_BUYER') activeCount++;
      else speculativeCount++;
    });

    SheetStore.logActivity(
      'Agent3_LeadHunter',
      'HUNT_COMPLETE',
      'OK',
      'Discovered ' + registered.length + ' leads (Active Buyers: ' + activeCount + ', Speculative: ' + speculativeCount + ').'
    );

    return {
      skipped: false,
      discoveredCount: registered.length,
      activeBuyers: activeCount,
      speculativeProspects: speculativeCount,
      leads: registered
    };
  }

  return {
    classifyBuyerType: classifyBuyerType,
    detectTargetService: detectTargetService,
    parseRssOrAtomEntries: parseRssOrAtomEntries,
    registerCandidate: registerCandidate,
    runLeadHunt: runLeadHunt
  };
})();


// ===================== FILE: 08_Agent4_LeadVerification.gs =====================

/**
 * 08_Agent4_LeadVerification.gs
 * AGENT 4 — LEAD VERIFICATION
 *
 * - Verifies business identity, official website, and contact information with evidence.
 * - Cross-checks independent sources.
 * - Detects duplicates across previous research, verified leads, rejected leads, suppression, and conversations.
 * - Identifies suspicious and fraudulent enquiries.
 * - Checks project deadlines and CA/US market eligibility.
 * - Rejects guessed email addresses.
 * - Separates uncertain leads for manual review (UNCERTAIN_REVIEW).
 * - STRICT INTEGRITY RULE: Never claims verification without recorded evidence!
 */

var Agent4_LeadVerification = (function () {
  var DISPOSABLE_OR_FAKE_DOMAINS = [
    'mailinator.com', 'guerrillamail.com', '10minutemail.com', 'tempmail.com',
    'throwaway.email', 'yopmail.com', 'sharklasers.com', 'example.com',
    'test.com', 'fakebusiness.invalid', 'invalid', 'localhost'
  ];

  var FREE_EMAIL_DOMAINS = [
    'gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'live.com', 'aol.com', 'icloud.com'
  ];

  var ELIGIBLE_LOCATIONS_RE = /\b(canada|usa|united\s+states|ontario|toronto|gta|mississauga|brampton|vancouver|calgary|edmonton|ottawa|montreal|alberta|quebec|bc|new\s+york|texas|california|florida|illinois|michigan|ohio|georgia|washington|massachusetts|us|ca)\b/i;

  function isDeadlineExpired(deadlineStr, nowDate) {
    if (!deadlineStr || String(deadlineStr).trim() === '') return false;
    var parsed = new Date(String(deadlineStr).trim() + (String(deadlineStr).length === 10 ? 'T23:59:59Z' : ''));
    if (isNaN(parsed.getTime())) return false;
    var todayToronto = AppConfig.formatTorontoDate(nowDate || new Date());
    var deadlineDateOnly = String(deadlineStr).trim().slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(deadlineDateOnly)) {
      return deadlineDateOnly < todayToronto;
    }
    return parsed.getTime() < (nowDate || new Date()).getTime();
  }

  function buildDuplicateIndex() {
    var emails = {};
    var domains = {};
    var businessNames = {};

    function indexRows(tabName, emailCol, urlCol, nameCol) {
      var rows = SheetStore.readObjects(tabName);
      rows.forEach(function (r) {
        var em = Security.normalizeEmail(r[emailCol] || '');
        if (em) emails[em] = tabName;
        var dom = Security.extractDomainFromUrl(r[urlCol] || '');
        if (dom) domains[dom] = tabName;
        var nm = String(r[nameCol] || '').trim().toLowerCase();
        if (nm && nm.length >= 4) businessNames[nm] = tabName;
      });
    }

    indexRows(SheetStore.TABS.VERIFIED_LEADS, 'Contact Email', 'Website URL', 'Business Name');
    indexRows(SheetStore.TABS.CONVERSATIONS, 'Contact Email', '', 'Business Name');

    // Also include previously rejected duplicates/fakes by email
    var rejected = SheetStore.readObjects(SheetStore.TABS.REJECTED);
    rejected.forEach(function (r) {
      var em = Security.normalizeEmail(r['Contact Email'] || '');
      if (em) emails[em] = SheetStore.TABS.REJECTED;
    });

    return { emails: emails, domains: domains, businessNames: businessNames };
  }

  function verifyWebsiteLive(url) {
    if (!url || !/^https?:\/\//i.test(url)) {
      return { reachable: false, status: 0, html: '', reason: 'Missing or invalid website URL' };
    }
    try {
      var resp = UrlFetchApp.fetch(url, {
        method: 'get',
        muteHttpExceptions: true,
        followRedirects: true,
        headers: { 'User-Agent': 'AIByFaraz-LeadVerifier/1.0 (ReadOnly)' }
      });
      var code = resp.getResponseCode();
      var html = resp.getContentText() || '';
      return {
        reachable: code >= 200 && code < 300 && html.length > 50,
        status: code,
        html: html,
        reason: code >= 200 && code < 300 ? 'HTTP ' + code : 'HTTP ' + code + ' unreachable'
      };
    } catch (e) {
      return { reachable: false, status: 0, html: '', reason: 'Fetch error: ' + e.message };
    }
  }

  /**
   * Evaluates a single Lead Discovery row and returns decision:
   * { outcome: 'VERIFIED' | 'REJECTED' | 'UNCERTAIN_REVIEW', reason, evidenceUrls, crossChecks, confidence, outreachEligibility }
   */
  function evaluateLead(lead, dupIndex, nowDate) {
    var email = Security.normalizeEmail(lead['Contact Email'] || '');
    var emailSource = String(lead['Email Source'] || '').trim().toUpperCase();
    var websiteUrl = String(lead['Website URL'] || '').trim();
    var businessName = String(lead['Business Name'] || '').trim();
    var requirement = String(lead['Requirement Summary'] || '');
    var location = String(lead['Location (CA/US)'] || '');
    var deadline = String(lead['Project Deadline'] || '');
    var evidenceUrl = String(lead['Evidence URL'] || '').trim();
    var consentBasis = String(lead['Consent / Eligibility Basis'] || 'PUBLIC_EMAIL_ONLY').trim().toUpperCase();
    var consentEvidence = String(lead['Consent Evidence'] || '').trim();
    var sourceType = String(lead['Source Type'] || '').trim().toUpperCase();

    // 1. Suspicious / fraudulent / prompt-injection check
    var combinedText = businessName + ' ' + requirement + ' ' + (lead['Notes'] || '');
    var fraud = Security.detectSuspiciousFraud(combinedText);
    var injection = Security.detectPromptInjection(combinedText);
    if (fraud.detected || injection.detected) {
      return {
        outcome: 'REJECTED',
        disposition: 'SUSPICIOUS_FRAUD',
        reason: 'Suspicious/fraudulent or injection signal detected: ' + fraud.matches.concat(injection.matches).join(', '),
        evidence: combinedText.slice(0, 200)
      };
    }

    // 2. Suppression List check
    if (email && SheetStore.isSuppressed(email)) {
      return {
        outcome: 'REJECTED',
        disposition: 'SUPPRESSED',
        reason: 'Contact email or domain is on Suppression List',
        evidence: Security.maskEmail(email)
      };
    }

    // 3. Duplicate check across existing research/verified/conversations
    var siteDomain = Security.extractDomainFromUrl(websiteUrl);
    var normName = businessName.toLowerCase();
    if (email && dupIndex.emails[email]) {
      return {
        outcome: 'REJECTED',
        disposition: 'DUPLICATE',
        reason: 'Duplicate email already recorded in ' + dupIndex.emails[email],
        evidence: Security.maskEmail(email)
      };
    }
    if (siteDomain && dupIndex.domains[siteDomain]) {
      return {
        outcome: 'REJECTED',
        disposition: 'DUPLICATE',
        reason: 'Duplicate business website domain (' + siteDomain + ') already in ' + dupIndex.domains[siteDomain],
        evidence: siteDomain
      };
    }
    if (normName.length >= 4 && dupIndex.businessNames[normName]) {
      return {
        outcome: 'REJECTED',
        disposition: 'DUPLICATE',
        reason: 'Duplicate business name already recorded in ' + dupIndex.businessNames[normName],
        evidence: businessName
      };
    }

    // 4. Project deadline check
    if (isDeadlineExpired(deadline, nowDate)) {
      return {
        outcome: 'REJECTED',
        disposition: 'EXPIRED_PROJECT',
        reason: 'Project deadline (' + deadline + ') has already passed (Toronto date: ' + AppConfig.formatTorontoDate(nowDate) + ')',
        evidence: deadline
      };
    }

    // 5. Business identity check
    if (!businessName || businessName.length < 2 || /^(test|fake|asdf|n\/a|unknown|none)$/i.test(businessName)) {
      return {
        outcome: 'REJECTED',
        disposition: 'FAKE_OR_INVALID_IDENTITY',
        reason: 'Missing or placeholder business identity',
        evidence: businessName
      };
    }

    // 6. Reject guessed email addresses strictly
    if (emailSource === 'GUESSED' || emailSource === 'INFERRED' || emailSource === 'GENERATED' || emailSource === 'PATTERN_GUESS') {
      return {
        outcome: 'REJECTED',
        disposition: 'GUESSED_EMAIL',
        reason: 'Guessed or inferred email addresses are strictly prohibited',
        evidence: 'Email Source=' + emailSource
      };
    }

    // 7. Validate email syntax & disposable/fake domain
    if (email) {
      if (!Security.isValidEmailFormat(email)) {
        return {
          outcome: 'REJECTED',
          disposition: 'INVALID_EMAIL',
          reason: 'Invalid email address syntax',
          evidence: email
        };
      }
      var emailDomain = Security.extractDomainFromEmail(email);
      if (DISPOSABLE_OR_FAKE_DOMAINS.indexOf(emailDomain) !== -1 || /\.invalid$|\.test$|\.local$/i.test(emailDomain)) {
        return {
          outcome: 'REJECTED',
          disposition: 'FAKE_OR_DISPOSABLE_EMAIL',
          reason: 'Disposable, placeholder, or invalid email domain: ' + emailDomain,
          evidence: emailDomain
        };
      }
    } else if (sourceType !== 'PUBLIC_PROCUREMENT') {
      return {
        outcome: 'UNCERTAIN_REVIEW',
        disposition: 'UNCERTAIN_REVIEW',
        reason: 'No verified contact email observed yet — requires manual research review',
        evidence: evidenceUrl || websiteUrl
      };
    }

    // 8. Market eligibility (Canada / USA)
    if (location && location !== 'Unverified Location' && !ELIGIBLE_LOCATIONS_RE.test(location)) {
      return {
        outcome: 'REJECTED',
        disposition: 'OUT_OF_TARGET_MARKET',
        reason: 'Location (' + location + ') outside Canada/USA target markets',
        evidence: location
      };
    }

    // 9. Verify official website & cross-check evidence (NEVER claim verification without evidence!)
    var evidenceUrls = [];
    var crossChecks = [];
    var websiteCheck = verifyWebsiteLive(websiteUrl);

    if (websiteCheck.reachable) {
      evidenceUrls.push(websiteUrl + ' (HTTP ' + websiteCheck.status + ')');
      crossChecks.push('Official Website Reachable');

      // Check if business name or domain appears on live page
      var lowerHtml = websiteCheck.html.toLowerCase();
      var firstWord = businessName.toLowerCase().split(/\s+/)[0];
      if (firstWord && firstWord.length >= 3 && lowerHtml.indexOf(firstWord) !== -1) {
        crossChecks.push('Business Name Matched on Official Website');
      }
      if (email && lowerHtml.indexOf(email) !== -1) {
        crossChecks.push('Contact Email Explicitly Listed on Official Website');
      }
    } else if (sourceType === 'GOOGLE_FORM_INBOUND' || sourceType === 'DIRECT_INBOUND_EMAIL') {
      // Inbound prospect may be requesting their very first website
      if (evidenceUrl) evidenceUrls.push(evidenceUrl);
      if (consentEvidence) crossChecks.push('Direct Inbound Request Evidence: ' + consentEvidence);
    } else {
      // Official website unreachable for an external lead -> cannot claim verified
      if (!websiteUrl) {
        return {
          outcome: 'UNCERTAIN_REVIEW',
          disposition: 'UNCERTAIN_REVIEW',
          reason: 'No official website URL provided to verify business identity',
          evidence: evidenceUrl || 'Missing website URL'
        };
      }
      return {
        outcome: 'REJECTED',
        disposition: 'UNREACHABLE_WEBSITE',
        reason: 'Official website could not be verified (' + websiteCheck.reason + ')',
        evidence: websiteUrl
      };
    }

    if (evidenceUrl && evidenceUrl !== websiteUrl) {
      evidenceUrls.push(evidenceUrl);
      crossChecks.push('Independent Discovery Source URL');
    }

    // Check email domain vs website domain alignment
    var emDom = email ? Security.extractDomainFromEmail(email) : '';
    var isFreeMail = FREE_EMAIL_DOMAINS.indexOf(emDom) !== -1;
    var domainMatchesSite = !!(emDom && siteDomain && (emDom === siteDomain || emDom.endsWith('.' + siteDomain)));

    if (domainMatchesSite) {
      crossChecks.push('Email Domain Matches Official Website Domain (' + siteDomain + ')');
    } else if (email && isFreeMail && sourceType !== 'GOOGLE_FORM_INBOUND' && sourceType !== 'DIRECT_INBOUND_EMAIL') {
      // Free-mail on external scrape without confirmation -> uncertain review
      if (crossChecks.indexOf('Contact Email Explicitly Listed on Official Website') === -1) {
        return {
          outcome: 'UNCERTAIN_REVIEW',
          disposition: 'UNCERTAIN_REVIEW',
          reason: 'Free-mail address (' + emDom + ') not confirmed on official website — held for manual review',
          evidence: websiteUrl + ' | ' + Security.maskEmail(email)
        };
      }
    } else if (email && siteDomain && !domainMatchesSite && sourceType !== 'GOOGLE_FORM_INBOUND' && sourceType !== 'DIRECT_INBOUND_EMAIL') {
      if (crossChecks.indexOf('Contact Email Explicitly Listed on Official Website') === -1) {
        return {
          outcome: 'UNCERTAIN_REVIEW',
          disposition: 'UNCERTAIN_REVIEW',
          reason: 'Email domain (' + emDom + ') differs from official website (' + siteDomain + ') and is not listed on site',
          evidence: websiteUrl + ' vs ' + emDom
        };
      }
    }

    // Strict no-evidence verification rule
    if (evidenceUrls.length === 0 || crossChecks.length === 0) {
      return {
        outcome: 'UNCERTAIN_REVIEW',
        disposition: 'UNCERTAIN_REVIEW',
        reason: 'Insufficient independent verification evidence — never claim verification without evidence',
        evidence: 'evidenceUrls=' + evidenceUrls.length + ', crossChecks=' + crossChecks.length
      };
    }

    // Check for at least 2 independent signals for non-inbound leads, else UNCERTAIN_REVIEW
    if (sourceType !== 'GOOGLE_FORM_INBOUND' && sourceType !== 'DIRECT_INBOUND_EMAIL' && crossChecks.length < 2) {
      return {
        outcome: 'UNCERTAIN_REVIEW',
        disposition: 'UNCERTAIN_REVIEW',
        reason: 'Only single verification signal observed (' + crossChecks.join('; ') + ') — requires second independent source',
        evidence: evidenceUrls.join(' | ')
      };
    }

    // Determine outreach eligibility (strict CASL / CAN-SPAM separation)
    var outreachEligibility = 'MANUAL_REVIEW_ONLY';
    if (sourceType === 'PUBLIC_PROCUREMENT') {
      outreachEligibility = 'MANUAL_BID_ONLY';
    } else if ((consentBasis === 'EXPRESS_CONSENT' || consentBasis === 'ACTIVE_INQUIRY') && consentEvidence.length >= 5) {
      outreachEligibility = 'ELIGIBLE_AUTO_OUTREACH';
    } else if (consentBasis === 'PUBLIC_EMAIL_ONLY' || !consentEvidence) {
      // CRITICAL POLICY: Public email alone NEVER authorizes automatic outreach!
      outreachEligibility = 'BLOCKED_PUBLIC_EMAIL_ONLY';
    }

    var confidence = Math.min(100, 45 + crossChecks.length * 18);

    return {
      outcome: 'VERIFIED',
      disposition: 'VERIFIED',
      reason: 'Verified with recorded evidence',
      evidenceUrls: evidenceUrls.join(' | '),
      crossChecks: crossChecks.join('; '),
      confidence: confidence,
      outreachEligibility: outreachEligibility
    };
  }

  /**
   * Processes all PENDING_VERIFICATION leads in Lead Discovery.
   */
  function runVerificationBatch(nowDate) {
    if (Security.isEmergencyStopped()) {
      SheetStore.logActivity('Agent4_Verify', 'RUN_SKIPPED', 'STOPPED', 'Emergency stop active');
      return { skipped: true, reason: 'EMERGENCY_STOP' };
    }

    var pending = SheetStore.readObjects(SheetStore.TABS.LEAD_DISCOVERY).filter(function (r) {
      return String(r['Verification Status'] || '').trim() === 'PENDING_VERIFICATION';
    });

    var dupIndex = buildDuplicateIndex();
    var stats = { verified: 0, rejected: 0, uncertain: 0, processed: 0 };

    pending.forEach(function (lead) {
      stats.processed++;
      var res = evaluateLead(lead, dupIndex, nowDate);
      var leadId = lead['Lead ID'];

      if (res.outcome === 'VERIFIED') {
        stats.verified++;
        SheetStore.updateRowByIndex(SheetStore.TABS.LEAD_DISCOVERY, lead._rowIndex, {
          'Verification Status': 'VERIFIED'
        });

        SheetStore.appendObject(SheetStore.TABS.VERIFIED_LEADS, {
          'Lead ID': leadId,
          'Verified At (Toronto)': AppConfig.nowTorontoISO(nowDate),
          'Buyer Classification': lead['Buyer Classification'],
          'Business Name': lead['Business Name'],
          'Industry': lead['Industry'],
          'Location': lead['Location (CA/US)'],
          'Website URL': lead['Website URL'],
          'Contact Name': lead['Contact Name'],
          'Contact Email': Security.normalizeEmail(lead['Contact Email']),
          'Phone': lead['Phone'],
          'Service Needed': lead['Service Needed'],
          'Requirement Summary': lead['Requirement Summary'],
          'Consent Basis': lead['Consent / Eligibility Basis'],
          'Consent Evidence': lead['Consent Evidence'],
          'Verification Evidence URLs': res.evidenceUrls,
          'Cross-Check Sources': res.crossChecks,
          'Confidence Score': res.confidence,
          'Outreach Eligibility': res.outreachEligibility,
          'Outreach Status': res.outreachEligibility === 'ELIGIBLE_AUTO_OUTREACH' ? 'READY_FOR_OUTREACH' : res.outreachEligibility,
          'Outreach Sent At': ''
        });

        // Update dupIndex immediately so duplicates inside the same batch are caught!
        var em = Security.normalizeEmail(lead['Contact Email']);
        var dom = Security.extractDomainFromUrl(lead['Website URL']);
        var nm = String(lead['Business Name'] || '').trim().toLowerCase();
        if (em) dupIndex.emails[em] = SheetStore.TABS.VERIFIED_LEADS;
        if (dom) dupIndex.domains[dom] = SheetStore.TABS.VERIFIED_LEADS;
        if (nm.length >= 4) dupIndex.businessNames[nm] = SheetStore.TABS.VERIFIED_LEADS;

        // Sync Active Project Requests if present
        var reqRow = SheetStore.findRowByField(SheetStore.TABS.ACTIVE_REQUESTS, 'Lead ID', leadId);
        if (reqRow) {
          SheetStore.updateRowByIndex(SheetStore.TABS.ACTIVE_REQUESTS, reqRow._rowIndex, {
            'Eligibility Status': 'VERIFIED_' + res.outreachEligibility,
            'Status': 'VERIFIED'
          });
        }
      } else {
        var isUncertain = res.outcome === 'UNCERTAIN_REVIEW';
        if (isUncertain) stats.uncertain++;
        else stats.rejected++;

        SheetStore.updateRowByIndex(SheetStore.TABS.LEAD_DISCOVERY, lead._rowIndex, {
          'Verification Status': res.disposition
        });

        SheetStore.appendObject(SheetStore.TABS.REJECTED, {
          'Lead ID': leadId,
          'Rejected At (Toronto)': AppConfig.nowTorontoISO(nowDate),
          'Business Name': lead['Business Name'],
          'Contact Email': Security.normalizeEmail(lead['Contact Email']),
          'Website URL': lead['Website URL'],
          'Source Type': lead['Source Type'],
          'Disposition': res.disposition,
          'Rejection Reason': res.reason,
          'Evidence / Details': res.evidence || '',
          'Reviewer Action': isUncertain ? 'FARAZ_MANUAL_REVIEW_REQUIRED' : 'NO_ACTION_REJECTED'
        });

        // If suspicious fraud, add email to Suppression List as safety shield
        if (res.disposition === 'SUSPICIOUS_FRAUD' && lead['Contact Email']) {
          SheetStore.addSuppression(lead['Contact Email'], 'EMAIL', 'Suspicious/fraudulent lead rejected by Agent 4', 'Agent4_Verify', res.reason);
        }

        var reqRowRej = SheetStore.findRowByField(SheetStore.TABS.ACTIVE_REQUESTS, 'Lead ID', leadId);
        if (reqRowRej) {
          SheetStore.updateRowByIndex(SheetStore.TABS.ACTIVE_REQUESTS, reqRowRej._rowIndex, {
            'Eligibility Status': res.disposition,
            'Status': isUncertain ? 'NEEDS_REVIEW' : 'REJECTED'
          });
        }
      }
    });

    SheetStore.logActivity(
      'Agent4_Verify',
      'VERIFICATION_BATCH',
      'OK',
      'Processed ' + stats.processed + ' leads: Verified=' + stats.verified + ', Uncertain=' + stats.uncertain + ', Rejected=' + stats.rejected
    );

    return { skipped: false, stats: stats };
  }

  return {
    isDeadlineExpired: isDeadlineExpired,
    evaluateLead: evaluateLead,
    runVerificationBatch: runVerificationBatch
  };
})();


// ===================== FILE: 09_Agent5_OutreachManager.gs =====================

/**
 * 09_Agent5_OutreachManager.gs
 * AGENT 5 — OUTREACH MANAGEMENT
 *
 * - Generates personalized professional rule-based emails based on genuine business requirements.
 * - Automatically contacts eligible leads ONLY after one-time system authorization (or in CONTROLLED_TEST allowlist).
 * - Strictly enforces CASL (Canada) and CAN-SPAM (USA):
 *   * A publicly available email address alone NEVER authorizes automatic outreach.
 *   * Requires verified consent/inquiry basis + recorded consent evidence.
 *   * Includes sender identification, Toronto physical/mailing address, and working opt-out/unsubscribe instructions.
 * - Never sends bulk spam or automatic tender bids.
 * - Holds failed/uncertain deliveries instead of blindly retrying.
 */

var Agent5_OutreachManager = (function () {
  var ALLOWED_AUTO_CONSENT_BASES = ['EXPRESS_CONSENT', 'ACTIVE_INQUIRY'];

  /**
   * Strict CASL & CAN-SPAM compliance check.
   * A publicly available email alone MUST NEVER authorize automatic outreach.
   */
  function checkComplianceEligibility(verifiedLead) {
    var email = Security.normalizeEmail(verifiedLead['Contact Email']);
    var eligibility = String(verifiedLead['Outreach Eligibility'] || '').trim().toUpperCase();
    var consentBasis = String(verifiedLead['Consent Basis'] || '').trim().toUpperCase();
    var consentEvidence = String(verifiedLead['Consent Evidence'] || '').trim();
    var verificationEvidence = String(verifiedLead['Verification Evidence URLs'] || '').trim();

    if (!Security.isValidEmailFormat(email)) {
      return { eligible: false, code: 'INVALID_EMAIL', reason: 'Invalid contact email format.' };
    }
    if (SheetStore.isSuppressed(email)) {
      return { eligible: false, code: 'SUPPRESSED', reason: 'Recipient is on Suppression List.' };
    }
    if (eligibility === 'MANUAL_BID_ONLY' || consentBasis === 'PROCUREMENT_NOTICE_MANUAL_ONLY') {
      return { eligible: false, code: 'MANUAL_BID_ONLY', reason: 'Procurement/tender notices require manual review — never auto-bid.' };
    }
    if (eligibility === 'BLOCKED_PUBLIC_EMAIL_ONLY' || consentBasis === 'PUBLIC_EMAIL_ONLY' || consentBasis === 'PUBLIC_ALERT_UNVERIFIED') {
      return {
        eligible: false,
        code: 'BLOCKED_PUBLIC_EMAIL_ONLY',
        reason: 'CASL/CAN-SPAM policy: A publicly available email address alone never authorizes automatic outreach.'
      };
    }
    if (ALLOWED_AUTO_CONSENT_BASES.indexOf(consentBasis) === -1) {
      return {
        eligible: false,
        code: 'BLOCKED_UNSUPPORTED_CONSENT',
        reason: 'Consent basis (' + consentBasis + ') is not authorized for automated outreach.'
      };
    }
    if (!consentEvidence || consentEvidence.length < 5) {
      return {
        eligible: false,
        code: 'BLOCKED_MISSING_CONSENT_EVIDENCE',
        reason: 'Recorded consent evidence is required before automatic outreach.'
      };
    }
    if (!verificationEvidence) {
      return {
        eligible: false,
        code: 'BLOCKED_MISSING_VERIFICATION_EVIDENCE',
        reason: 'Verification evidence URLs missing — cannot send outreach to unverified lead.'
      };
    }
    // Check duplicate prior outreach in Email Conversations
    var existingConv = SheetStore.findRowByField(SheetStore.TABS.CONVERSATIONS, 'Contact Email', email);
    if (existingConv) {
      return {
        eligible: false,
        code: 'DUPLICATE_ALREADY_CONTACTED',
        reason: 'Conversation already exists for ' + Security.maskEmail(email) + ' — duplicate outreach prevented.'
      };
    }

    return { eligible: true, code: 'ELIGIBLE', reason: 'CASL & CAN-SPAM compliance checks passed.' };
  }

  /**
   * Composes a personalized, rule-based professional outreach email (free version — zero AI API).
   * Strictly adheres to pricing restrictions and transparent assistant identification.
   */
  function composeOutreachEmail(verifiedLead) {
    var contactName = String(verifiedLead['Contact Name'] || '').trim();
    var greeting = contactName ? ('Hi ' + contactName + ',') : 'Hello,';
    var businessName = String(verifiedLead['Business Name'] || 'your business').trim();
    var service = String(verifiedLead['Service Needed'] || 'website and automation support').trim();
    var industry = String(verifiedLead['Industry'] || 'Local Service Business').trim();
    var reqSummary = String(verifiedLead['Requirement Summary'] || '').trim();
    var portfolio = AppConfig.getPortfolioForLead(industry, service);
    var physicalAddress = AppConfig.get('SENDER_PHYSICAL_ADDRESS');
    var bookingLink = AppConfig.get('BOOKING_LINK_URL');

    var portfolioLines = portfolio.map(function (p) {
      return '- ' + p.title + ': ' + p.url;
    }).join('\n');

    var subject = 'Following up on your ' + service.toLowerCase() + ' inquiry — AI by Faraz';

    var body = [
      greeting,
      '',
      'Thank you for reaching out regarding ' + service.toLowerCase() + ' for ' + businessName + '.',
      reqSummary ? ('We noted your inquiry details: "' + reqSummary.slice(0, 220) + '".') : '',
      '',
      'I am the ' + AppConfig.BUSINESS.assistantName + ', an automated workflow assisting ' + AppConfig.BUSINESS.ownerName + ' at ' + AppConfig.BUSINESS.brandName + ' (' + AppConfig.BUSINESS.website + ').',
      '',
      'To help Faraz review your project accurately, could you briefly share:',
      '1. The main goals or features you need most right now',
      '2. Your target timeline',
      '3. Whether you prefer continuing by email or scheduling a brief 15-minute discovery call',
      '',
      'In the meantime, here are verified examples of our relevant work:',
      portfolioLines,
      '',
      'If you would like to book a 15-minute discovery call directly with Faraz (Toronto time), you can also use: ' + bookingLink,
      '(If you prefer written communication by email, simply reply here and we will respect that.)',
      '',
      'Please note: I cannot provide pricing, estimates, or quotes automatically—Faraz personally reviews every project requirement to prepare an accurate quotation.',
      '',
      'Best regards,',
      AppConfig.BUSINESS.assistantName,
      'On behalf of ' + AppConfig.BUSINESS.ownerName + ' | ' + AppConfig.BUSINESS.brandName,
      AppConfig.BUSINESS.website,
      'Mailing Address: ' + physicalAddress,
      '',
      '---',
      'Consent / Inquiry Reference: ' + (verifiedLead['Consent Evidence'] || 'Recorded inquiry'),
      'Unsubscribe: Reply to this email with "UNSUBSCRIBE" at any time to opt out immediately and stop all future messages.'
    ].filter(function (line) { return line !== null && line !== undefined; }).join('\n');

    return { subject: subject, body: body };
  }

  /**
   * Processes verified leads ready for outreach inside a concurrency lock.
   */
  function runOutreachBatch(nowDate) {
    if (Security.isEmergencyStopped()) {
      SheetStore.logActivity('Agent5_Outreach', 'RUN_SKIPPED', 'STOPPED', 'Emergency stop active');
      return { skipped: true, reason: 'EMERGENCY_STOP' };
    }

    return Security.withLock(function () {
      var verifiedLeads = SheetStore.readObjects(SheetStore.TABS.VERIFIED_LEADS).filter(function (r) {
        return String(r['Outreach Status'] || '').trim() === 'READY_FOR_OUTREACH';
      });

      var summary = {
        processed: 0,
        sent: 0,
        simulated: 0,
        blocked: 0,
        rateLimited: 0,
        heldOnFailure: 0,
        details: []
      };

      for (var i = 0; i < verifiedLeads.length; i++) {
        var lead = verifiedLeads[i];
        summary.processed++;
        var email = Security.normalizeEmail(lead['Contact Email']);

        // 1. Strict CASL / CAN-SPAM & duplicate eligibility check
        var compliance = checkComplianceEligibility(lead);
        if (!compliance.eligible) {
          summary.blocked++;
          SheetStore.updateRowByIndex(SheetStore.TABS.VERIFIED_LEADS, lead._rowIndex, {
            'Outreach Status': compliance.code
          });
          SheetStore.logActivity('Agent5_Outreach', 'OUTREACH_BLOCKED', compliance.code, lead['Lead ID'] + ': ' + compliance.reason);
          summary.details.push({ leadId: lead['Lead ID'], status: compliance.code, reason: compliance.reason });
          continue;
        }

        // 2. Compose & strictly validate outbound message content
        var draft = composeOutreachEmail(lead);
        var contentCheck = Security.validateOutboundMessage(draft.subject, draft.body, {
          requirePhysicalAddress: true
        });
        if (!contentCheck.valid) {
          summary.blocked++;
          SheetStore.updateRowByIndex(SheetStore.TABS.VERIFIED_LEADS, lead._rowIndex, {
            'Outreach Status': 'BLOCKED_CONTENT_POLICY'
          });
          SheetStore.logActivity('Agent5_Outreach', 'CONTENT_BLOCKED', 'POLICY_VIOLATION', contentCheck.errors.join('; '));
          summary.details.push({ leadId: lead['Lead ID'], status: 'BLOCKED_CONTENT_POLICY', reason: contentCheck.errors.join('; ') });
          continue;
        }

        // 3. Operating mode & one-time authorization gate
        var gate = Security.checkOutboundDispatchGate(email, 'OUTREACH');
        if (gate.action === 'BLOCK') {
          summary.blocked++;
          SheetStore.logActivity('Agent5_Outreach', 'GATE_BLOCKED', 'BLOCKED', lead['Lead ID'] + ' (' + Security.maskEmail(email) + '): ' + gate.reason);
          summary.details.push({ leadId: lead['Lead ID'], status: 'GATE_BLOCKED', reason: gate.reason });
          continue;
        }

        // 4. Rate limit & provider quota check
        var quota = Security.checkAndConsumeQuota('OUTREACH', nowDate);
        if (!quota.allowed) {
          summary.rateLimited++;
          SheetStore.logActivity('Agent5_Outreach', 'RATE_LIMITED', 'DEFERRED', quota.reason);
          summary.details.push({ leadId: lead['Lead ID'], status: 'RATE_LIMITED', reason: quota.reason });
          break; // Stop batch cleanly when rate limit reached
        }

        // 5. Simulation mode vs Live transmission
        if (gate.action === 'SIMULATE') {
          summary.simulated++;
          var simThreadId = SheetStore.generateId('SIM-THR');
          SheetStore.updateRowByIndex(SheetStore.TABS.VERIFIED_LEADS, lead._rowIndex, {
            'Outreach Status': 'SIMULATED_OUTREACH_SENT',
            'Outreach Sent At': AppConfig.nowTorontoISO(nowDate)
          });
          SheetStore.appendObject(SheetStore.TABS.CONVERSATIONS, {
            'Thread ID': simThreadId,
            'Lead ID': lead['Lead ID'],
            'Contact Email': email,
            'Business Name': lead['Business Name'],
            'Stage': 'INITIAL_OUTREACH_SIMULATED',
            'Message Count': 1,
            'Last Sender': 'ASSISTANT_SIMULATED',
            'Last Message ID': SheetStore.generateId('SIM-MSG'),
            'Last Updated (Toronto)': AppConfig.nowTorontoISO(nowDate),
            'Intent Detected': 'OUTBOUND_INITIAL',
            'Pricing Requested': 'NO',
            'Opted Out': 'NO',
            'Security Flags': 'NONE',
            'Communication Preference': 'UNSPECIFIED',
            'Summary': '[SIMULATION] Initial outreach generated for ' + lead['Service Needed'],
            'Next Action': 'Awaiting simulated or live reply'
          });
          SheetStore.logActivity('Agent5_Outreach', 'OUTREACH_SIMULATED', 'SIMULATED', lead['Lead ID'] + ' -> ' + Security.maskEmail(email));
          summary.details.push({ leadId: lead['Lead ID'], status: 'SIMULATED', subject: draft.subject });
          continue;
        }

        // 6. Live Gmail transmission (CONTROLLED_TEST allowlist or authorized PRODUCTION)
        try {
          GmailApp.sendEmail(email, draft.subject, draft.body, {
            name: AppConfig.BUSINESS.assistantName
          });

          // Try to resolve newly created thread ID cleanly
          var sentThreadId = SheetStore.generateId('SENT-THR');
          try {
            var recent = GmailApp.search('to:' + email + ' subject:"' + draft.subject.replace(/"/g, '') + '"', 0, 1);
            if (recent && recent.length > 0) {
              sentThreadId = recent[0].getId();
            }
          } catch (lookupErr) {
            // Keep generated fallback thread ID
          }

          summary.sent++;
          SheetStore.updateRowByIndex(SheetStore.TABS.VERIFIED_LEADS, lead._rowIndex, {
            'Outreach Status': 'OUTREACH_SENT',
            'Outreach Sent At': AppConfig.nowTorontoISO(nowDate)
          });
          SheetStore.appendObject(SheetStore.TABS.CONVERSATIONS, {
            'Thread ID': sentThreadId,
            'Lead ID': lead['Lead ID'],
            'Contact Email': email,
            'Business Name': lead['Business Name'],
            'Stage': 'INITIAL_OUTREACH_SENT',
            'Message Count': 1,
            'Last Sender': 'ASSISTANT',
            'Last Message ID': 'OUTBOUND-' + AppConfig.nowTorontoISO(nowDate),
            'Last Updated (Toronto)': AppConfig.nowTorontoISO(nowDate),
            'Intent Detected': 'OUTBOUND_INITIAL',
            'Pricing Requested': 'NO',
            'Opted Out': 'NO',
            'Security Flags': 'NONE',
            'Communication Preference': 'UNSPECIFIED',
            'Summary': 'Initial outreach sent for ' + lead['Service Needed'],
            'Next Action': 'Monitor Gmail for reply'
          });
          SheetStore.logActivity('Agent5_Outreach', 'OUTREACH_SENT', 'SENT', lead['Lead ID'] + ' -> ' + Security.maskEmail(email));
          summary.details.push({ leadId: lead['Lead ID'], status: 'SENT', threadId: sentThreadId });
        } catch (sendErr) {
          // CRITICAL RELIABILITY RULE: Hold uncertain/failed deliveries instead of blindly retrying!
          summary.heldOnFailure++;
          SheetStore.updateRowByIndex(SheetStore.TABS.VERIFIED_LEADS, lead._rowIndex, {
            'Outreach Status': 'DELIVERY_HELD'
          });
          SheetStore.logActivity(
            'Agent5_Outreach',
            'DELIVERY_FAILURE_HELD',
            'HELD',
            lead['Lead ID'] + ' (' + Security.maskEmail(email) + ') held after send failure (no blind retry): ' + sendErr.message
          );
          summary.details.push({ leadId: lead['Lead ID'], status: 'DELIVERY_HELD', error: sendErr.message });
        }
      }

      SheetStore.refreshDashboardStatus();
      return { skipped: false, summary: summary };
    });
  }

  return {
    checkComplianceEligibility: checkComplianceEligibility,
    composeOutreachEmail: composeOutreachEmail,
    runOutreachBatch: runOutreachBatch
  };
})();


// ===================== FILE: 10_Agent6_GmailAssistant.gs =====================

/**
 * 10_Agent6_GmailAssistant.gs
 * AGENT 6 — GMAIL SALES ASSISTANT
 *
 * - Monitors dedicated Gmail inbox threads automatically (including overnight).
 * - Understands customer requirements (rule-based, zero paid AI API).
 * - Asks relevant follow-up questions; collects project scope & timeline.
 * - Shares verified relevant portfolio examples from https://www.aibyfaraz.com.
 * - Maintains persistent conversation state in Email Conversations.
 * - Detects automatic replies, bounces, suspicious messages, and prompt injection.
 * - Stops conversations immediately when customers opt out (updates Suppression List).
 * - Prevents duplicate emails via Last Message ID + ScriptLock.
 * - Clearly identifies itself as the AI by Faraz Automated Sales Assistant.
 * - STRICT PRICING RESTRICTIONS:
 *   Never gives prices, estimated prices, discounts, payment commitments,
 *   delivery guarantees, or final quotations. Routes pricing requests to Faraz.
 *   Respects customers who prefer written communication.
 */

var Agent6_GmailAssistant = (function () {
  var AUTO_REPLY_SENDER_RE = /\b(mailer-daemon|postmaster|no-?reply|donotreply|auto-?responder|bounce)\b/i;

  function ensureLabel(labelName) {
    try {
      var label = GmailApp.getUserLabelByName(labelName);
      if (!label) label = GmailApp.createLabel(labelName);
      return label;
    } catch (e) {
      return null;
    }
  }

  function hasAutoReplyHeaders(message) {
    try {
      var autoSubmitted = String(message.getHeader('Auto-Submitted') || '').toLowerCase();
      if (autoSubmitted && autoSubmitted !== 'no') return true;

      var xAuto = String(message.getHeader('X-Autoreply') || '').toLowerCase();
      if (xAuto === 'yes' || xAuto === 'true') return true;

      var xAutoResp = String(message.getHeader('X-Auto-Response-Suppress') || '').toLowerCase();
      if (xAutoResp.indexOf('all') !== -1 || xAutoResp.indexOf('oof') !== -1) return true;

      var prec = String(message.getHeader('Precedence') || '').toLowerCase();
      if (prec === 'auto_reply' || prec === 'bulk' || prec === 'junk') return true;
    } catch (e) {
      // ignore if header unavailable
    }
    var from = String(message.getFrom() || '');
    return AUTO_REPLY_SENDER_RE.test(from);
  }

  function extractSenderName(fromHeader) {
    var m = String(fromHeader || '').match(/^"?([^"<@]+)"?\s*</);
    return m && m[1] ? m[1].trim() : '';
  }

  function upsertInterestedCustomer(data) {
    var existing = SheetStore.findRowByField(SheetStore.TABS.INTERESTED, 'Contact Email', data.email);
    if (existing) {
      SheetStore.updateRowByIndex(SheetStore.TABS.INTERESTED, existing._rowIndex, {
        'Service Needed': data.service || existing['Service Needed'],
        'Project Scope': data.scope || existing['Project Scope'],
        'Timeline': data.timeline || existing['Timeline'],
        'Communication Preference': data.commPref || existing['Communication Preference'],
        'Portfolio Shared': data.portfolioShared || existing['Portfolio Shared'],
        'Meeting Status': data.meetingStatus || existing['Meeting Status'],
        'Handoff Status': data.handoffStatus || existing['Handoff Status'],
        'Notes': data.notes || existing['Notes']
      });
    } else {
      SheetStore.appendObject(SheetStore.TABS.INTERESTED, {
        'Lead ID': data.leadId || SheetStore.generateId('INB'),
        'Qualified At (Toronto)': AppConfig.nowTorontoISO(data.nowDate),
        'Business Name': data.businessName || data.senderName || 'Inbound Prospect',
        'Contact Name': data.senderName || '',
        'Contact Email': data.email,
        'Industry': data.industry || 'Local Service Business',
        'Service Needed': data.service || 'General Digital Services',
        'Project Scope': data.scope || '',
        'Timeline': data.timeline || 'Not yet provided',
        'Communication Preference': data.commPref || 'UNSPECIFIED',
        'Portfolio Shared': data.portfolioShared || 'NO',
        'Meeting Status': data.meetingStatus || 'NOT_SCHEDULED',
        'Handoff Status': data.handoffStatus || 'ACTIVE_QUALIFICATION',
        'Notes': data.notes || ''
      });
    }
  }

  function composeRuleBasedReply(context) {
    var greeting = context.senderName ? ('Hi ' + context.senderName + ',') : 'Hello,';
    var analysis = context.analysis;
    var portfolio = AppConfig.getPortfolioForLead(analysis.detectedIndustry, analysis.detectedService);
    var portfolioLines = portfolio.map(function (p) {
      return '- ' + p.title + ': ' + p.url;
    }).join('\n');

    var physicalAddress = AppConfig.get('SENDER_PHYSICAL_ADDRESS');
    var bookingLink = AppConfig.get('BOOKING_LINK_URL');
    var paragraphs = [greeting, ''];

    // Transparent assistant identity
    paragraphs.push(
      'Thank you for your message. I am the ' + AppConfig.BUSINESS.assistantName +
      ' (a rule-based automated assistant working for ' + AppConfig.BUSINESS.ownerName + ' at ' + AppConfig.BUSINESS.brandName + ').'
    );
    paragraphs.push('');

    // Handle pricing requests with strict non-negotiation & personal Faraz review
    if (analysis.isPricingRequest) {
      paragraphs.push(
        'Regarding pricing and quotation details: I do not provide prices, estimated pricing, discounts, payment commitments, or delivery guarantees automatically. ' +
        AppConfig.BUSINESS.ownerName + ' personally reviews every business requirement and prepares an accurate quotation tailored to your exact scope.'
      );
      paragraphs.push('');
      paragraphs.push('I have logged your quotation request for Faraz to review personally.');
      if (!analysis.hasScopeDetails || !analysis.detectedTimeline) {
        paragraphs.push('To help Faraz prepare an accurate written quotation faster, please reply with:');
        if (!analysis.hasScopeDetails) paragraphs.push('- A brief summary of the features, pages, or automation workflows you need');
        if (!analysis.detectedTimeline) paragraphs.push('- Your desired timeline or target launch date');
        paragraphs.push('- Your current website URL (if you have one)');
      } else {
        paragraphs.push('We have recorded the scope and timeline details you shared for Faraz\'s personal review.');
      }
      paragraphs.push('');
    } else {
      // Standard qualification / follow-up response
      paragraphs.push(
        'We would be glad to help with ' + analysis.detectedService.toLowerCase() +
        (analysis.detectedIndustry !== 'Local Service Business' ? (' for your ' + analysis.detectedIndustry.toLowerCase() + ' business') : '') + '.'
      );
      paragraphs.push('');

      var missingQuestions = [];
      if (!analysis.hasScopeDetails) {
        missingQuestions.push('- What are the main goals or features you want included?');
      }
      if (!analysis.detectedTimeline) {
        missingQuestions.push('- What timeline or launch window are you aiming for?');
      }
      if (missingQuestions.length > 0) {
        paragraphs.push('To make sure Faraz has the right context, could you share a few quick details:');
        missingQuestions.forEach(function (q) { paragraphs.push(q); });
        paragraphs.push('');
      }
    }

    // Share verified portfolio examples when relevant or requested
    if (analysis.wantsPortfolio || analysis.primaryIntent === 'QUALIFICATION_INTEREST' || analysis.isPricingRequest || analysis.wantsMeeting) {
      paragraphs.push('Here are verified examples from our portfolio at ' + AppConfig.BUSINESS.website + ':');
      paragraphs.push(portfolioLines);
      paragraphs.push('');
    }

    // Respect written-communication preference vs offer real 15-min discovery call slots
    if (analysis.prefersWritten) {
      paragraphs.push(
        'We have noted your preference for written communication—we will continue everything clearly by email and will not push a phone call.'
      );
      paragraphs.push('');
    } else if (analysis.wantsMeeting || (!analysis.isPricingRequest && analysis.hasScopeDetails)) {
      var slots = context.availableSlots || [];
      paragraphs.push('If you would like to speak directly with Faraz, we offer a 15-minute discovery call (Toronto time).');
      if (slots.length > 0) {
        paragraphs.push('Current open 15-minute slots on Faraz\'s calendar (America/Toronto):');
        slots.slice(0, 3).forEach(function (s) {
          paragraphs.push('- ' + s.labelToronto);
        });
      }
      paragraphs.push('You can book directly here: ' + bookingLink);
      paragraphs.push('Note: A meeting is only confirmed once the calendar invitation appears on Google Calendar. If you prefer email communication instead, just let us know.');
      paragraphs.push('');
    } else {
      paragraphs.push('If you would prefer a quick 15-minute discovery call with Faraz (Toronto time), just reply and I can share open calendar slots, or we can continue by email.');
      paragraphs.push('');
    }

    paragraphs.push('Best regards,');
    paragraphs.push(AppConfig.BUSINESS.assistantName);
    paragraphs.push('Assisting ' + AppConfig.BUSINESS.ownerName + ' | ' + AppConfig.BUSINESS.brandName + ' (' + AppConfig.BUSINESS.website + ')');
    paragraphs.push('Mailing Address: ' + physicalAddress);
    paragraphs.push('');
    paragraphs.push('---');
    paragraphs.push('Unsubscribe: Reply with "UNSUBSCRIBE" at any time to opt out and stop all automated messages.');

    return {
      body: paragraphs.join('\n'),
      portfolioUrls: portfolio.map(function (p) { return p.url; }).join(', ')
    };
  }

  /**
   * Processes a single Gmail thread safely and deterministically.
   */
  function processThread(thread, nowDate) {
    var threadId = thread.getId();
    var messages = thread.getMessages();
    if (!messages || messages.length === 0) return { action: 'EMPTY_THREAD' };

    var latest = messages[messages.length - 1];
    var messageId = latest.getId();
    var fromRaw = latest.getFrom() || '';
    var senderEmail = Security.normalizeEmail(fromRaw);
    var senderName = extractSenderName(fromRaw);
    var ownEmail = Security.normalizeEmail(AppConfig.get('SENDER_EMAIL') || (typeof Session !== 'undefined' && Session.getActiveUser ? Session.getActiveUser().getEmail() : ''));

    // Skip if latest message is from ourselves
    if (ownEmail && senderEmail === ownEmail) {
      return { action: 'SKIPPED_OWN_MESSAGE', threadId: threadId };
    }

    // Look up persistent conversation state
    var conv = SheetStore.findRowByField(SheetStore.TABS.CONVERSATIONS, 'Thread ID', threadId);
    if (!conv && senderEmail) {
      conv = SheetStore.findRowByField(SheetStore.TABS.CONVERSATIONS, 'Contact Email', senderEmail);
    }

    // Duplicate message prevention!
    if (conv && String(conv['Last Message ID'] || '') === String(messageId)) {
      return { action: 'SKIPPED_DUPLICATE_MESSAGE', threadId: threadId, messageId: messageId };
    }

    // If conversation already opted out or sender is on Suppression List -> DO NOT REPLY
    if ((conv && String(conv['Opted Out'] || '').toUpperCase() === 'YES') || SheetStore.isSuppressed(senderEmail)) {
      SheetStore.logActivity('Agent6_Gmail', 'SUPPRESSED_THREAD_SKIPPED', 'BLOCKED', 'Thread ' + threadId + ' (' + Security.maskEmail(senderEmail) + ') suppressed.');
      return { action: 'SKIPPED_SUPPRESSED', threadId: threadId };
    }

    var subject = latest.getSubject() || '(No Subject)';
    var plainBody = latest.getPlainBody ? latest.getPlainBody() : (latest.getBody ? latest.getBody() : '');
    var headerAuto = hasAutoReplyHeaders(latest);
    var analysis = AIAdapter.analyzeInboundEmail(subject, plainBody);

    var leadId = (conv && conv['Lead ID']) ? conv['Lead ID'] : SheetStore.generateId('INB');
    var businessName = (conv && conv['Business Name']) ? conv['Business Name'] : (senderName || Security.extractDomainFromEmail(senderEmail) || 'Inbound Prospect');

    function saveConvState(updates) {
      var base = {
        'Thread ID': threadId,
        'Lead ID': leadId,
        'Contact Email': senderEmail,
        'Business Name': businessName,
        'Stage': updates.stage || 'ACTIVE',
        'Message Count': messages.length,
        'Last Sender': 'CUSTOMER',
        'Last Message ID': messageId,
        'Last Updated (Toronto)': AppConfig.nowTorontoISO(nowDate),
        'Intent Detected': updates.intent || analysis.primaryIntent,
        'Pricing Requested': updates.pricingRequested || (analysis.isPricingRequest ? 'YES' : (conv ? conv['Pricing Requested'] : 'NO')),
        'Opted Out': updates.optedOut || 'NO',
        'Security Flags': updates.securityFlags || 'NONE',
        'Communication Preference': analysis.prefersWritten ? 'WRITTEN_EMAIL_ONLY' : (analysis.wantsMeeting ? 'OPEN_TO_CALL' : (conv ? conv['Communication Preference'] : 'UNSPECIFIED')),
        'Summary': updates.summary || analysis.sanitizedExcerpt.slice(0, 200),
        'Next Action': updates.nextAction || ''
      };
      if (conv && conv._rowIndex) {
        SheetStore.updateRowByIndex(SheetStore.TABS.CONVERSATIONS, conv._rowIndex, base);
      } else {
        SheetStore.appendObject(SheetStore.TABS.CONVERSATIONS, base);
      }
    }

    // CASE 1: Prompt Injection or Suspicious Fraud -> Quarantine immediately, NEVER execute instructions or reply!
    if (analysis.promptInjection.detected || analysis.suspiciousFraud.detected) {
      var secFlag = analysis.promptInjection.detected ? 'PROMPT_INJECTION_BLOCKED' : 'SUSPICIOUS_FRAUD_BLOCKED';
      var flagDetail = analysis.promptInjection.matches.concat(analysis.suspiciousFraud.matches).join(', ');
      saveConvState({
        stage: 'QUARANTINED_SECURITY',
        intent: secFlag,
        securityFlags: secFlag + ': ' + flagDetail.slice(0, 120),
        nextAction: 'QUARANTINED — Faraz security review; zero automated reply sent'
      });

      SheetStore.appendObject(SheetStore.TABS.REJECTED, {
        'Lead ID': leadId,
        'Rejected At (Toronto)': AppConfig.nowTorontoISO(nowDate),
        'Business Name': businessName,
        'Contact Email': senderEmail,
        'Website URL': '',
        'Source Type': 'INBOUND_GMAIL',
        'Disposition': secFlag,
        'Rejection Reason': 'Security shield blocked suspicious/prompt-injection email: ' + flagDetail,
        'Evidence / Details': analysis.sanitizedExcerpt.slice(0, 220),
        'Reviewer Action': 'SECURITY_REVIEW_ONLY'
      });

      var qLabel = ensureLabel(AppConfig.get('GMAIL_QUARANTINE_LABEL'));
      if (qLabel && thread.addLabel) thread.addLabel(qLabel);
      SheetStore.logActivity('Agent6_Gmail', secFlag, 'QUARANTINED', 'Thread ' + threadId + ' (' + Security.maskEmail(senderEmail) + ') blocked.');
      return { action: secFlag, threadId: threadId, replied: false };
    }

    // CASE 2: Automatic Reply / Out of Office / Delivery Bounce -> Pause without replying!
    if (headerAuto || analysis.isAutoReply) {
      var isBounce = /mailer-daemon|delivery\s+status|undeliverable|returned\s+mail/i.test(fromRaw + ' ' + subject + ' ' + plainBody);
      var stageName = isBounce ? 'DELIVERY_BOUNCED_HELD' : 'AUTO_REPLY_PAUSED';
      saveConvState({
        stage: stageName,
        intent: isBounce ? 'DELIVERY_BOUNCE' : 'AUTO_REPLY',
        nextAction: isBounce ? 'Delivery failed — held without retrying; verify email manually' : 'Auto-reply detected — paused until human response'
      });
      if (isBounce && senderEmail) {
        SheetStore.logActivity('Agent6_Gmail', 'BOUNCE_HELD', 'HELD', 'Delivery bounce on thread ' + threadId + ' held (no blind retry).');
      } else {
        SheetStore.logActivity('Agent6_Gmail', 'AUTO_REPLY_SKIPPED', 'PAUSED', 'Auto-reply/OOO detected on thread ' + threadId + ' — no reply sent.');
      }
      return { action: stageName, threadId: threadId, replied: false };
    }

    // CASE 3: Unsubscribe / Opt-Out -> Immediately suppress & stop all further messages!
    if (analysis.isUnsubscribe) {
      SheetStore.addSuppression(senderEmail, 'EMAIL', 'Customer requested opt-out / unsubscribe via email', 'Agent6_Gmail', 'Thread ' + threadId + ' / Msg ' + messageId);
      saveConvState({
        stage: 'OPTED_OUT',
        intent: 'UNSUBSCRIBE',
        optedOut: 'YES',
        nextAction: 'STOPPED — Added to Suppression List; zero further emails'
      });
      var optLabel = ensureLabel(AppConfig.get('GMAIL_OPT_OUT_LABEL'));
      if (optLabel && thread.addLabel) thread.addLabel(optLabel);
      SheetStore.logActivity('Agent6_Gmail', 'OPT_OUT_HONORED', 'SUPPRESSED', 'Opt-out processed immediately for ' + Security.maskEmail(senderEmail));
      return { action: 'OPTED_OUT', threadId: threadId, replied: false };
    }

    // CASE 4: Pricing Request -> Log to Quotation Requests for Faraz's personal review (ZERO prices quoted!)
    if (analysis.isPricingRequest) {
      SheetStore.appendObject(SheetStore.TABS.QUOTATIONS, {
        'Quote Req ID': SheetStore.generateId('QTE'),
        'Requested At (Toronto)': AppConfig.nowTorontoISO(nowDate),
        'Lead ID': leadId,
        'Thread ID': threadId,
        'Business Name': businessName,
        'Contact Name': senderName,
        'Contact Email': senderEmail,
        'Service Needed': analysis.detectedService,
        'Collected Scope': analysis.hasScopeDetails ? analysis.sanitizedExcerpt : 'Follow-up questions sent to collect full scope',
        'Timeline': analysis.detectedTimeline || 'Requested in follow-up',
        'Communication Preference': analysis.prefersWritten ? 'WRITTEN_EMAIL_ONLY' : 'OPEN_TO_CALL_OR_EMAIL',
        'Customer Message Excerpt': analysis.sanitizedExcerpt,
        'Status': 'PENDING_FARAZ_REVIEW',
        'Owner Follow-up Notes': 'No prices quoted by assistant — Faraz to prepare quotation personally.'
      });
    }

    // Fetch real available calendar slots ONLY if customer wants a meeting or is qualified & does not prefer written-only
    var availableSlots = [];
    if (!analysis.prefersWritten && (analysis.wantsMeeting || (!analysis.isPricingRequest && analysis.hasScopeDetails))) {
      if (typeof Agent7_MeetingAndReport !== 'undefined' && Agent7_MeetingAndReport.getAvailableDiscoverySlots) {
        availableSlots = Agent7_MeetingAndReport.getAvailableDiscoverySlots(nowDate);
      }
    }

    // Compose deterministic rule-based reply
    var replyDraft = composeRuleBasedReply({
      senderName: senderName,
      analysis: analysis,
      availableSlots: availableSlots
    });

    // Validate outbound safety (pricing prohibition, assistant disclosure, unsubscribe footer)
    var replySubject = /^re:/i.test(subject) ? subject : ('Re: ' + subject);
    var validation = Security.validateOutboundMessage(replySubject, replyDraft.body, {
      requirePhysicalAddress: false
    });
    if (!validation.valid) {
      saveConvState({
        stage: 'REPLY_BLOCKED_POLICY',
        securityFlags: 'OUTBOUND_POLICY_BLOCK: ' + validation.errors.join('; '),
        nextAction: 'Manual review required — outbound validator blocked draft'
      });
      SheetStore.logActivity('Agent6_Gmail', 'OUTBOUND_VALIDATION_FAILED', 'BLOCKED', validation.errors.join('; '));
      return { action: 'BLOCKED_OUTBOUND_POLICY', threadId: threadId, replied: false, errors: validation.errors };
    }

    // Record/update Interested Customer
    upsertInterestedCustomer({
      leadId: leadId,
      nowDate: nowDate,
      businessName: businessName,
      senderName: senderName,
      email: senderEmail,
      industry: analysis.detectedIndustry,
      service: analysis.detectedService,
      scope: analysis.sanitizedExcerpt,
      timeline: analysis.detectedTimeline || 'Requested in follow-up',
      commPref: analysis.prefersWritten ? 'WRITTEN_EMAIL_ONLY' : (analysis.wantsMeeting ? 'CALL_REQUESTED' : 'EMAIL_OR_CALL'),
      portfolioShared: replyDraft.portfolioUrls,
      meetingStatus: availableSlots.length > 0 ? 'SLOTS_OFFERED_UNCONFIRMED' : 'NOT_SCHEDULED',
      handoffStatus: analysis.isPricingRequest ? 'WAITING_FARAZ_QUOTATION' : 'QUALIFYING',
      notes: 'Intent=' + analysis.primaryIntent
    });

    // Check dispatch gate (SIMULATION / CONTROLLED_TEST / PRODUCTION + auth + emergency stop)
    var gate = Security.checkOutboundDispatchGate(senderEmail, 'REPLY');
    if (gate.action === 'BLOCK') {
      saveConvState({
        stage: 'REPLY_HELD_GATE',
        nextAction: 'Blocked by dispatch gate: ' + gate.reason
      });
      SheetStore.logActivity('Agent6_Gmail', 'REPLY_GATE_BLOCKED', 'BLOCKED', threadId + ': ' + gate.reason);
      return { action: 'GATE_BLOCKED', threadId: threadId, replied: false, reason: gate.reason };
    }

    // Check reply rate limit
    var quota = Security.checkAndConsumeQuota('REPLY', nowDate);
    if (!quota.allowed) {
      saveConvState({
        stage: 'REPLY_RATE_LIMITED',
        nextAction: 'Deferred by rate limit: ' + quota.reason
      });
      SheetStore.logActivity('Agent6_Gmail', 'REPLY_RATE_LIMITED', 'DEFERRED', quota.reason);
      return { action: 'RATE_LIMITED', threadId: threadId, replied: false, reason: quota.reason };
    }

    // SIMULATION mode -> log full reply without transmitting
    if (gate.action === 'SIMULATE') {
      saveConvState({
        stage: analysis.isPricingRequest ? 'QUOTATION_ESCALATED_SIMULATED' : (availableSlots.length > 0 ? 'MEETING_OFFERED_SIMULATED' : 'QUALIFYING_SIMULATED'),
        nextAction: analysis.isPricingRequest ? 'Faraz to review Quotation Requests tab' : 'Awaiting customer response (simulated)'
      });
      SheetStore.logActivity('Agent6_Gmail', 'REPLY_SIMULATED', 'SIMULATED', 'Thread ' + threadId + ' intent=' + analysis.primaryIntent);
      return {
        action: 'REPLIED_SIMULATED',
        threadId: threadId,
        replied: false,
        simulatedReply: replyDraft.body,
        intent: analysis.primaryIntent,
        slotsOffered: availableSlots
      };
    }

    // Live reply transmission (CONTROLLED_TEST allowlist or authorized PRODUCTION)
    try {
      thread.reply(replyDraft.body, {
        name: AppConfig.BUSINESS.assistantName
      });
      var procLabel = ensureLabel(AppConfig.get('GMAIL_PROCESSED_LABEL'));
      if (procLabel && thread.addLabel) thread.addLabel(procLabel);

      saveConvState({
        stage: analysis.isPricingRequest ? 'QUOTATION_ESCALATED' : (availableSlots.length > 0 ? 'MEETING_OFFERED' : 'QUALIFYING'),
        nextAction: analysis.isPricingRequest ? 'Faraz to prepare personal quotation' : 'Awaiting customer reply'
      });
      SheetStore.logActivity('Agent6_Gmail', 'REPLY_SENT', 'SENT', 'Thread ' + threadId + ' -> ' + Security.maskEmail(senderEmail) + ' (' + analysis.primaryIntent + ')');
      return {
        action: 'REPLIED_LIVE',
        threadId: threadId,
        replied: true,
        replyBody: replyDraft.body,
        intent: analysis.primaryIntent,
        slotsOffered: availableSlots
      };
    } catch (replyErr) {
      // Hold uncertain/failed deliveries instead of blindly retrying
      saveConvState({
        stage: 'DELIVERY_HELD',
        nextAction: 'Reply delivery failed — held without blind retry: ' + replyErr.message
      });
      SheetStore.logActivity('Agent6_Gmail', 'REPLY_DELIVERY_HELD', 'HELD', 'Thread ' + threadId + ': ' + replyErr.message);
      return { action: 'DELIVERY_HELD', threadId: threadId, replied: false, error: replyErr.message };
    }
  }

  /**
   * Monitors Gmail inbox threads continuously (e.g., every 15 minutes, including overnight).
   */
  function runInboxMonitor(nowDate) {
    if (Security.isEmergencyStopped()) {
      SheetStore.logActivity('Agent6_Gmail', 'RUN_SKIPPED', 'STOPPED', 'Emergency stop active');
      return { skipped: true, reason: 'EMERGENCY_STOP' };
    }

    return Security.withLock(function () {
      var query = AppConfig.get('GMAIL_INBOX_QUERY');
      var threads = GmailApp.search(query, 0, 20);
      var results = [];

      for (var i = 0; i < threads.length; i++) {
        var res = processThread(threads[i], nowDate);
        results.push(res);
        if (res.action === 'RATE_LIMITED') break;
      }

      SheetStore.refreshDashboardStatus();
      SheetStore.logActivity('Agent6_Gmail', 'INBOX_SCAN_COMPLETE', 'OK', 'Scanned ' + threads.length + ' Gmail thread(s).');
      return { skipped: false, scanned: threads.length, results: results };
    });
  }

  return {
    hasAutoReplyHeaders: hasAutoReplyHeaders,
    composeRuleBasedReply: composeRuleBasedReply,
    processThread: processThread,
    runInboxMonitor: runInboxMonitor
  };
})();


// ===================== FILE: 11_Agent7_MeetingAndReport.gs =====================

/**
 * 11_Agent7_MeetingAndReport.gs
 * AGENT 7 — MEETING AND REPORTING MANAGER
 *
 * - Integrates Google Calendar & Google Meet.
 * - Offers 15-minute discovery calls using Faraz's ACTUAL available calendar slots.
 * - Supports flexible availability windows and respects America/Toronto DST (EST/EDT).
 * - Prevents double bookings via real-time Calendar conflict checks inside ScriptLock.
 * - Confirms meetings ONLY after verifying an actual matching Calendar event.
 * - Detects cancellations and rescheduling automatically.
 * - Sends Faraz a comprehensive Daily Report at 8:00 AM Toronto time containing all 8 sections.
 */

var Agent7_MeetingAndReport = (function () {
  function getCalendar() {
    var calId = AppConfig.get('CALENDAR_ID') || 'primary';
    if (calId === 'primary') {
      return CalendarApp.getDefaultCalendar();
    }
    return CalendarApp.getCalendarById(calId) || CalendarApp.getDefaultCalendar();
  }

  /**
   * Computes exact Toronto timezone wall-clock components & UTC offset for any instant,
   * automatically respecting EST (-05:00) and EDT (-04:00) daylight saving transitions.
   */
  function getTorontoParts(dateObj) {
    var d = dateObj || new Date();
    var tz = AppConfig.TIMEZONE;
    var iso = Utilities.formatDate(d, tz, "yyyy-MM-dd'T'HH:mm:ssXXX"); // e.g. 2026-07-15T09:00:00-04:00
    var dowStr = Utilities.formatDate(d, tz, 'u'); // 1=Mon .. 7=Sun
    var dow = parseInt(dowStr, 10) % 7; // Convert to 0=Sun..6=Sat
    return {
      year: parseInt(iso.slice(0, 4), 10),
      month: parseInt(iso.slice(5, 7), 10),
      day: parseInt(iso.slice(8, 10), 10),
      hour: parseInt(iso.slice(11, 13), 10),
      minute: parseInt(iso.slice(14, 16), 10),
      offset: iso.slice(19), // "-05:00" or "-04:00"
      dateKey: iso.slice(0, 10),
      dayOfWeek: dow,
      iso: iso
    };
  }

  /**
   * Constructs a precise Date object for a given Toronto wall-clock date/time,
   * handling EST/EDT automatically (even across DST switch days).
   */
  function createTorontoDate(year, month, day, hour, minute) {
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    var probeUtc = new Date(Date.UTC(year, month - 1, day, hour + 5, minute, 0));
    var offset = getTorontoParts(probeUtc).offset; // "-05:00" or "-04:00"
    var candidate = new Date(year + '-' + pad(month) + '-' + pad(day) + 'T' + pad(hour) + ':' + pad(minute) + ':00' + offset);
    // Double-check offset after creation in case of DST boundary hour
    var verifiedOffset = getTorontoParts(candidate).offset;
    if (verifiedOffset !== offset) {
      candidate = new Date(year + '-' + pad(month) + '-' + pad(day) + 'T' + pad(hour) + ':' + pad(minute) + ':00' + verifiedOffset);
    }
    return candidate;
  }

  function hasCalendarConflict(cal, slotStart, slotEnd, bufferMinutes) {
    var bufMs = (bufferMinutes || 0) * 60000;
    var checkStart = new Date(slotStart.getTime() - bufMs);
    var checkEnd = new Date(slotEnd.getTime() + bufMs);
    var events = cal.getEvents(checkStart, checkEnd);
    for (var i = 0; i < events.length; i++) {
      var ev = events[i];
      if (ev.isAllDayEvent && ev.isAllDayEvent()) {
        // Respect all-day busy blocks unless explicitly marked free/available
        if (!/free|available/i.test(String(ev.getTitle() || ''))) return true;
        continue;
      }
      var evStart = ev.getStartTime().getTime();
      var evEnd = ev.getEndTime().getTime();
      if (evStart < checkEnd.getTime() && evEnd > checkStart.getTime()) {
        return true;
      }
    }
    return false;
  }

  /**
   * Computes actual open 15-minute discovery call slots on Faraz's Google Calendar
   * respecting flexible availability, buffer minutes, daily meeting cap, and Toronto DST.
   */
  function getAvailableDiscoverySlots(nowDate, maxSlotsToReturn) {
    var now = nowDate || new Date();
    var limit = maxSlotsToReturn || 6;
    var cal = getCalendar();

    var durationMin = AppConfig.getInt('MEETING_DURATION_MINUTES', 15);
    var bufferMin = AppConfig.getInt('MEETING_BUFFER_MINUTES', 15);
    var startHour = AppConfig.getInt('AVAILABILITY_START_HOUR', 9);
    var endHour = AppConfig.getInt('AVAILABILITY_END_HOUR', 17);
    var lookaheadDays = AppConfig.getInt('AVAILABILITY_LOOKAHEAD_DAYS', 7);
    var maxPerDay = AppConfig.getInt('MAX_MEETINGS_PER_DAY', 6);
    var allowedDays = String(AppConfig.get('AVAILABILITY_DAYS') || '1,2,3,4,5')
      .split(',')
      .map(function (d) { return parseInt(d.trim(), 10); });

    var minNoticeMs = 60 * 60000; // At least 1 hour notice
    var earliestStartMs = now.getTime() + minNoticeMs;

    var baseParts = getTorontoParts(now);
    var slots = [];

    for (var dayOffset = 0; dayOffset <= lookaheadDays && slots.length < limit; dayOffset++) {
      var probeDate = new Date(Date.UTC(baseParts.year, baseParts.month - 1, baseParts.day + dayOffset, 16, 0, 0));
      var dayParts = getTorontoParts(probeDate);
      if (allowedDays.indexOf(dayParts.dayOfWeek) === -1) continue;

      var dayStart = createTorontoDate(dayParts.year, dayParts.month, dayParts.day, startHour, 0);
      var dayEnd = createTorontoDate(dayParts.year, dayParts.month, dayParts.day, endHour, 0);

      // Count existing meetings on this day to honor MAX_MEETINGS_PER_DAY
      var dayEvents = cal.getEvents(dayStart, dayEnd);
      if (dayEvents.length >= maxPerDay) continue;

      var cursorMs = dayStart.getTime();
      var stepMs = (durationMin + bufferMin) * 60000;
      var durMs = durationMin * 60000;

      while (cursorMs + durMs <= dayEnd.getTime() && slots.length < limit) {
        if (cursorMs >= earliestStartMs) {
          var sStart = new Date(cursorMs);
          var sEnd = new Date(cursorMs + durMs);
          if (!hasCalendarConflict(cal, sStart, sEnd, bufferMin)) {
            slots.push({
              start: sStart,
              end: sEnd,
              startIsoToronto: AppConfig.nowTorontoISO(sStart),
              endIsoToronto: AppConfig.nowTorontoISO(sEnd),
              labelToronto: AppConfig.formatTorontoReadable(sStart) + ' (' + durationMin + ' min)'
            });
          }
        }
        cursorMs += stepMs;
      }
    }

    return slots;
  }

  /**
   * Books a 15-minute discovery call with conflict locking, Google Meet support,
   * and immediate post-creation Calendar verification.
   */
  function bookDiscoveryCall(req) {
    if (Security.isEmergencyStopped()) {
      return { booked: false, reason: 'EMERGENCY_STOP active' };
    }

    var attendeeEmail = Security.normalizeEmail(req.attendeeEmail);
    if (!Security.isValidEmailFormat(attendeeEmail)) {
      return { booked: false, reason: 'Invalid attendee email' };
    }
    if (SheetStore.isSuppressed(attendeeEmail)) {
      return { booked: false, reason: 'Attendee is on Suppression List' };
    }

    var start = req.start instanceof Date ? req.start : new Date(req.start);
    var durationMin = AppConfig.getInt('MEETING_DURATION_MINUTES', 15);
    var end = req.end ? (req.end instanceof Date ? req.end : new Date(req.end)) : new Date(start.getTime() + durationMin * 60000);
    var bufferMin = AppConfig.getInt('MEETING_BUFFER_MINUTES', 15);

    return Security.withLock(function () {
      var cal = getCalendar();

      // Real-time conflict check inside ScriptLock -> prevents double bookings!
      if (hasCalendarConflict(cal, start, end, bufferMin)) {
        SheetStore.logActivity('Agent7_Meetings', 'BOOKING_CONFLICT', 'REJECTED', 'Slot conflict prevented at ' + AppConfig.nowTorontoISO(start));
        return { booked: false, conflict: true, reason: 'Calendar conflict detected — double booking prevented.' };
      }

      var mode = AppConfig.getMode();
      if (mode === AppConfig.OPERATING_MODES.SIMULATION) {
        SheetStore.logActivity('Agent7_Meetings', 'BOOKING_SIMULATED', 'SIMULATED', 'Simulated 15-min call slot check OK for ' + Security.maskEmail(attendeeEmail) + ' at ' + AppConfig.formatTorontoReadable(start));
        return {
          booked: false,
          simulated: true,
          verified: false,
          reason: 'SIMULATION mode: slot verified conflict-free; no live Calendar event created (never marked CONFIRMED without real Calendar event).'
        };
      }

      if (mode === AppConfig.OPERATING_MODES.CONTROLLED_TEST) {
        var allow = AppConfig.getTestAllowlist();
        if (allow.indexOf(attendeeEmail) === -1) {
          return { booked: false, reason: 'CONTROLLED_TEST mode: attendee email not in TEST_EMAIL_ALLOWLIST.' };
        }
      }

      var title = 'AI by Faraz — 15-Min Discovery Call (' + (req.businessName || req.attendeeName || attendeeEmail) + ')';
      var desc = [
        '15-Minute Discovery Call with Faraz Ahmed (AI by Faraz — https://www.aibyfaraz.com)',
        'Lead ID: ' + (req.leadId || 'N/A'),
        'Business: ' + (req.businessName || 'N/A'),
        'Requirements Summary: ' + (req.requirements || 'To be reviewed on call')
      ].join('\n');

      var eventId = '';
      var meetLink = '';

      // Prefer Advanced Calendar API v3 for native Google Meet conference link if enabled
      if (typeof Calendar !== 'undefined' && Calendar.Events && Calendar.Events.insert) {
        try {
          var created = Calendar.Events.insert({
            summary: title,
            description: desc,
            start: { dateTime: AppConfig.nowTorontoISO(start), timeZone: AppConfig.TIMEZONE },
            end: { dateTime: AppConfig.nowTorontoISO(end), timeZone: AppConfig.TIMEZONE },
            attendees: [{ email: attendeeEmail }],
            conferenceData: {
              createRequest: {
                requestId: SheetStore.generateId('MEET'),
                conferenceSolutionKey: { type: 'hangoutsMeet' }
              }
            }
          }, AppConfig.get('CALENDAR_ID') || 'primary', { conferenceDataVersion: 1, sendUpdates: 'all' });
          eventId = created.id || '';
          meetLink = created.hangoutLink || '';
        } catch (advErr) {
          // Fallback cleanly to built-in free CalendarApp
        }
      }

      if (!eventId) {
        var ev = cal.createEvent(title, start, end, {
          description: desc,
          guests: attendeeEmail,
          sendInvites: true
        });
        eventId = ev.getId();
        meetLink = meetLink || 'Google Meet link generated via Calendar invite / ' + AppConfig.get('BOOKING_LINK_URL');
      }

      // CRITICAL RULE: Verify the actual Calendar event exists before confirming!
      var verification = verifyCalendarEventById(eventId, attendeeEmail, start);
      if (!verification.verified) {
        SheetStore.logActivity('Agent7_Meetings', 'VERIFICATION_FAILED', 'UNCONFIRMED', 'Created event ' + eventId + ' could not be verified.');
        return { booked: false, verified: false, reason: 'Calendar event verification failed: ' + verification.reason };
      }

      var meetingRow = {
        'Meeting ID': SheetStore.generateId('MTG'),
        'Calendar Event ID': verification.eventId,
        'Lead ID': req.leadId || '',
        'Business Name': req.businessName || '',
        'Attendee Name': req.attendeeName || '',
        'Attendee Email': attendeeEmail,
        'Start Time (Toronto)': AppConfig.nowTorontoISO(verification.start),
        'End Time (Toronto)': AppConfig.nowTorontoISO(verification.end),
        'Google Meet Link': meetLink,
        'Booking Link Used': req.bookingLinkUsed || AppConfig.get('BOOKING_LINK_URL'),
        'Verification Status': 'VERIFIED_IN_GOOGLE_CALENDAR',
        'Verified At (Toronto)': AppConfig.nowTorontoISO(),
        'Meeting Status': 'CONFIRMED',
        'Last Synced (Toronto)': AppConfig.nowTorontoISO(),
        'Notes': 'Verified matching Google Calendar event'
      };

      SheetStore.appendObject(SheetStore.TABS.MEETINGS, meetingRow);
      SheetStore.logActivity('Agent7_Meetings', 'MEETING_CONFIRMED', 'CONFIRMED', 'Verified Calendar Event ' + verification.eventId + ' for ' + Security.maskEmail(attendeeEmail));

      return { booked: true, verified: true, meeting: meetingRow };
    });
  }

  /**
   * Verifies an actual matching Google Calendar event by ID or by attendee + window.
   * NEVER confirms a meeting without a real verified Calendar event!
   */
  function verifyCalendarEventById(eventId, expectedAttendeeEmail, expectedStart) {
    var cal = getCalendar();
    var ev = null;
    try {
      if (eventId) ev = cal.getEventById(eventId);
    } catch (e) {
      ev = null;
    }

    if (!ev && expectedStart) {
      var winStart = new Date(expectedStart.getTime() - 10 * 60000);
      var winEnd = new Date(expectedStart.getTime() + 45 * 60000);
      var candidates = cal.getEvents(winStart, winEnd);
      var normAttendee = Security.normalizeEmail(expectedAttendeeEmail);
      for (var i = 0; i < candidates.length; i++) {
        var guests = candidates[i].getGuestList ? candidates[i].getGuestList() : [];
        var hasGuest = guests.some(function (g) {
          return Security.normalizeEmail(g.getEmail()) === normAttendee;
        });
        if (hasGuest) {
          ev = candidates[i];
          break;
        }
      }
    }

    if (!ev) {
      return { verified: false, reason: 'No matching event found in Google Calendar' };
    }

    // Check attendee presence & non-declined status if expectedAttendeeEmail supplied
    if (expectedAttendeeEmail) {
      var norm = Security.normalizeEmail(expectedAttendeeEmail);
      var guestList = ev.getGuestList ? ev.getGuestList() : [];
      var matchedGuest = null;
      for (var g = 0; g < guestList.length; g++) {
        if (Security.normalizeEmail(guestList[g].getEmail()) === norm) {
          matchedGuest = guestList[g];
          break;
        }
      }
      if (!matchedGuest) {
        return { verified: false, reason: 'Calendar event exists but attendee email does not match' };
      }
      var guestStatus = String(matchedGuest.getGuestStatus ? matchedGuest.getGuestStatus() : '').toUpperCase();
      if (guestStatus === 'NO' || guestStatus === 'DECLINED') {
        return { verified: false, reason: 'Attendee declined the Calendar event', declined: true };
      }
    }

    return {
      verified: true,
      eventId: ev.getId(),
      start: ev.getStartTime(),
      end: ev.getEndTime(),
      title: ev.getTitle()
    };
  }

  /**
   * Confirms a customer booking made via booking link ONLY after verifying
   * an actual matching Google Calendar event exists.
   */
  function verifyAndConfirmExternalBooking(attendeeEmail, expectedStartDate, leadId, businessName, attendeeName) {
    var normEmail = Security.normalizeEmail(attendeeEmail);
    var start = expectedStartDate instanceof Date ? expectedStartDate : new Date(expectedStartDate);
    var check = verifyCalendarEventById('', normEmail, start);

    if (!check.verified) {
      SheetStore.logActivity('Agent7_Meetings', 'EXTERNAL_BOOKING_UNVERIFIED', 'NOT_CONFIRMED', Security.maskEmail(normEmail) + ': ' + check.reason);
      return { confirmed: false, reason: check.reason };
    }

    // Avoid duplicate Confirmed Meetings row for same Calendar Event ID
    var existing = SheetStore.findRowByField(SheetStore.TABS.MEETINGS, 'Calendar Event ID', check.eventId);
    if (existing) {
      return { confirmed: true, alreadyRecorded: true, eventId: check.eventId };
    }

    var row = {
      'Meeting ID': SheetStore.generateId('MTG'),
      'Calendar Event ID': check.eventId,
      'Lead ID': leadId || '',
      'Business Name': businessName || '',
      'Attendee Name': attendeeName || '',
      'Attendee Email': normEmail,
      'Start Time (Toronto)': AppConfig.nowTorontoISO(check.start),
      'End Time (Toronto)': AppConfig.nowTorontoISO(check.end),
      'Google Meet Link': 'Included in verified Calendar event',
      'Booking Link Used': AppConfig.get('BOOKING_LINK_URL'),
      'Verification Status': 'VERIFIED_IN_GOOGLE_CALENDAR',
      'Verified At (Toronto)': AppConfig.nowTorontoISO(),
      'Meeting Status': 'CONFIRMED',
      'Last Synced (Toronto)': AppConfig.nowTorontoISO(),
      'Notes': 'Externally booked & verified in Google Calendar'
    };

    SheetStore.appendObject(SheetStore.TABS.MEETINGS, row);
    SheetStore.logActivity('Agent7_Meetings', 'EXTERNAL_BOOKING_CONFIRMED', 'CONFIRMED', 'Verified event ' + check.eventId + ' for ' + Security.maskEmail(normEmail));
    return { confirmed: true, meeting: row };
  }

  /**
   * Syncs all recorded Confirmed Meetings against live Google Calendar
   * to detect cancellations (deleted/declined) and rescheduling (time changed).
   */
  function syncConfirmedMeetings(nowDate) {
    if (Security.isEmergencyStopped()) {
      return { skipped: true, reason: 'EMERGENCY_STOP' };
    }

    var cal = getCalendar();
    var rows = SheetStore.readObjects(SheetStore.TABS.MEETINGS);
    var stats = { checked: 0, unchanged: 0, cancelled: 0, rescheduled: 0 };

    rows.forEach(function (row) {
      var status = String(row['Meeting Status'] || '').toUpperCase();
      if (status !== 'CONFIRMED' && status !== 'RESCHEDULED') return;
      stats.checked++;

      var eventId = String(row['Calendar Event ID'] || '').trim();
      var attendeeEmail = Security.normalizeEmail(row['Attendee Email']);
      var ev = null;
      try {
        ev = eventId ? cal.getEventById(eventId) : null;
      } catch (e) {
        ev = null;
      }

      if (!ev) {
        stats.cancelled++;
        SheetStore.updateRowByIndex(SheetStore.TABS.MEETINGS, row._rowIndex, {
          'Meeting Status': 'CANCELLED',
          'Last Synced (Toronto)': AppConfig.nowTorontoISO(nowDate),
          'Notes': 'Calendar event deleted/not found on sync'
        });
        SheetStore.logActivity('Agent7_Meetings', 'MEETING_CANCELLED', 'CANCELLED', 'Event ' + eventId + ' (' + Security.maskEmail(attendeeEmail) + ') deleted.');
        return;
      }

      // Check if attendee declined
      var guests = ev.getGuestList ? ev.getGuestList() : [];
      var declined = guests.some(function (g) {
        var st = String(g.getGuestStatus ? g.getGuestStatus() : '').toUpperCase();
        return Security.normalizeEmail(g.getEmail()) === attendeeEmail && (st === 'NO' || st === 'DECLINED');
      });

      if (declined) {
        stats.cancelled++;
        SheetStore.updateRowByIndex(SheetStore.TABS.MEETINGS, row._rowIndex, {
          'Meeting Status': 'CANCELLED',
          'Last Synced (Toronto)': AppConfig.nowTorontoISO(nowDate),
          'Notes': 'Attendee declined Calendar invitation'
        });
        SheetStore.logActivity('Agent7_Meetings', 'MEETING_DECLINED', 'CANCELLED', 'Attendee declined event ' + eventId);
        return;
      }

      // Check for reschedule
      var liveStart = AppConfig.nowTorontoISO(ev.getStartTime());
      var liveEnd = AppConfig.nowTorontoISO(ev.getEndTime());
      if (liveStart !== String(row['Start Time (Toronto)'] || '') || liveEnd !== String(row['End Time (Toronto)'] || '')) {
        stats.rescheduled++;
        SheetStore.updateRowByIndex(SheetStore.TABS.MEETINGS, row._rowIndex, {
          'Start Time (Toronto)': liveStart,
          'End Time (Toronto)': liveEnd,
          'Meeting Status': 'RESCHEDULED',
          'Last Synced (Toronto)': AppConfig.nowTorontoISO(nowDate),
          'Notes': 'Rescheduled from ' + row['Start Time (Toronto)'] + ' to ' + liveStart
        });
        SheetStore.logActivity('Agent7_Meetings', 'MEETING_RESCHEDULED', 'RESCHEDULED', 'Event ' + eventId + ' moved to ' + liveStart);
        return;
      }

      stats.unchanged++;
      SheetStore.updateRowByIndex(SheetStore.TABS.MEETINGS, row._rowIndex, {
        'Last Synced (Toronto)': AppConfig.nowTorontoISO(nowDate)
      });
    });

    return { skipped: false, stats: stats };
  }

  /**
   * Builds and dispatches the Daily 8:00 AM Toronto Report to Faraz Ahmed.
   * Includes all 8 required sections cleanly structured.
   */
  function generateDailyReportPayload(nowDate) {
    var now = nowDate || new Date();
    var todayStr = AppConfig.formatTorontoDate(now);

    var verified = SheetStore.readObjects(SheetStore.TABS.VERIFIED_LEADS);
    var interested = SheetStore.readObjects(SheetStore.TABS.INTERESTED);
    var conversations = SheetStore.readObjects(SheetStore.TABS.CONVERSATIONS);
    var meetings = SheetStore.readObjects(SheetStore.TABS.MEETINGS);
    var quotes = SheetStore.readObjects(SheetStore.TABS.QUOTATIONS);
    var rejected = SheetStore.readObjects(SheetStore.TABS.REJECTED);
    var suppression = SheetStore.readObjects(SheetStore.TABS.SUPPRESSION);

    var pendingQuotes = quotes.filter(function (q) { return q['Status'] === 'PENDING_FARAZ_REVIEW'; });
    var confirmedMeetings = meetings.filter(function (m) { return m['Meeting Status'] === 'CONFIRMED' || m['Meeting Status'] === 'RESCHEDULED'; });
    var cancelledMeetings = meetings.filter(function (m) { return m['Meeting Status'] === 'CANCELLED'; });
    var heldItems = verified.filter(function (v) { return v['Outreach Status'] === 'DELIVERY_HELD'; })
      .concat(conversations.filter(function (c) { return c['Stage'] === 'DELIVERY_HELD' || c['Stage'] === 'DELIVERY_BOUNCED_HELD'; }));
    var manualBids = verified.filter(function (v) { return v['Outreach Eligibility'] === 'MANUAL_BID_ONLY'; });

    var recommendations = [];
    if (pendingQuotes.length > 0) {
      recommendations.push('Review ' + pendingQuotes.length + ' pending quotation request(s) in "Quotation Requests" and send Faraz\'s personal pricing.');
    }
    if (confirmedMeetings.length > 0) {
      recommendations.push('Prepare for ' + confirmedMeetings.length + ' Calendar-verified discovery call(s) in "Confirmed Meetings".');
    }
    if (manualBids.length > 0) {
      recommendations.push('Review ' + manualBids.length + ' public procurement/tender notice(s) manually (auto-bidding disabled by policy).');
    }
    if (heldItems.length > 0) {
      recommendations.push('Inspect ' + heldItems.length + ' held delivery failure(s) before deciding on manual retry.');
    }
    if (rejected.some(function (r) { return r['Disposition'] === 'UNCERTAIN_REVIEW'; })) {
      recommendations.push('Review UNCERTAIN_REVIEW leads in "Rejected Leads" tab to confirm or dismiss.');
    }
    if (recommendations.length === 0) {
      recommendations.push('Pipeline healthy — review weekly SEO & Competitor tabs and keep Google Alerts updated.');
    }

    var lines = [
      'AI BY FARAZ — DAILY 8:00 AM TORONTO EXECUTIVE REPORT',
      'Date: ' + AppConfig.formatTorontoReadable(now),
      'Operating Mode: ' + AppConfig.getMode() + ' | Emergency Stop: ' + (Security.isEmergencyStopped() ? 'ACTIVE' : 'OFF'),
      '========================================================================',
      '',
      '1. NEW VERIFIED LEADS (' + verified.length + ' total)',
      verified.length === 0 ? '   - None recorded yet.' : verified.slice(-10).map(function (v) {
        return '   - [' + v['Buyer Classification'] + '] ' + v['Business Name'] + ' (' + v['Industry'] + ', ' + v['Location'] + ') — ' + v['Service Needed'] + ' | Status: ' + v['Outreach Status'];
      }).join('\n'),
      '',
      '2. INTERESTED CUSTOMERS (' + interested.length + ' total)',
      interested.length === 0 ? '   - None recorded yet.' : interested.slice(-10).map(function (c) {
        return '   - ' + c['Business Name'] + ' (' + c['Contact Name'] + ' <' + c['Contact Email'] + '>) — ' + c['Service Needed'] + ' | Pref: ' + c['Communication Preference'];
      }).join('\n'),
      '',
      '3. CUSTOMER REQUIREMENTS',
      interested.length === 0 ? '   - No active customer requirements captured yet.' : interested.slice(-10).map(function (c) {
        return '   - ' + c['Business Name'] + ': ' + String(c['Project Scope'] || '').slice(0, 180) + ' (Timeline: ' + (c['Timeline'] || 'TBD') + ')';
      }).join('\n'),
      '',
      '4. EMAIL CONVERSATIONS (' + conversations.length + ' tracked)',
      conversations.length === 0 ? '   - No active email conversations.' : conversations.slice(-10).map(function (t) {
        return '   - ' + t['Business Name'] + ' <' + t['Contact Email'] + '> | Stage: ' + t['Stage'] + ' | Intent: ' + t['Intent Detected'] + ' | Security: ' + t['Security Flags'];
      }).join('\n'),
      '',
      '5. CONFIRMED MEETINGS (' + confirmedMeetings.length + ' active, ' + cancelledMeetings.length + ' cancelled)',
      confirmedMeetings.length === 0 ? '   - No verified Calendar meetings currently scheduled.' : confirmedMeetings.map(function (m) {
        return '   - [' + m['Meeting Status'] + '] ' + m['Business Name'] + ' (' + m['Attendee Email'] + ') @ ' + m['Start Time (Toronto)'] + ' | Event ID: ' + m['Calendar Event ID'];
      }).join('\n'),
      '',
      '6. WRITTEN QUOTATION REQUESTS FOR FARAZ (' + pendingQuotes.length + ' pending)',
      pendingQuotes.length === 0 ? '   - No pending quotation requests.' : pendingQuotes.map(function (q) {
        return '   - ' + q['Business Name'] + ' <' + q['Contact Email'] + '> | Service: ' + q['Service Needed'] + ' | Timeline: ' + q['Timeline'] + ' | Pref: ' + q['Communication Preference'];
      }).join('\n'),
      '',
      '7. SUSPICIOUS OR REJECTED LEADS (' + rejected.length + ' logged | ' + suppression.length + ' suppressed)',
      rejected.length === 0 ? '   - None recorded.' : rejected.slice(-10).map(function (r) {
        return '   - [' + r['Disposition'] + '] ' + r['Business Name'] + ' — ' + r['Rejection Reason'];
      }).join('\n'),
      '',
      '8. RECOMMENDED NEXT ACTIONS',
      recommendations.map(function (rec, idx) { return '   ' + (idx + 1) + '. ' + rec; }).join('\n'),
      '',
      '========================================================================',
      'Engine: ' + AIAdapter.getEngineDisclosure(),
      'Dashboard Spreadsheet ID: ' + (AppConfig.get('SPREADSHEET_ID') || 'Bound Sheet')
    ];

    return {
      subject: '[AI by Faraz] Daily 8 AM Sales & Lead Report — ' + todayStr + ' (' + AppConfig.getMode() + ')',
      body: lines.join('\n'),
      metrics: {
        verifiedLeads: verified.length,
        interestedCustomers: interested.length,
        conversations: conversations.length,
        confirmedMeetings: confirmedMeetings.length,
        pendingQuotes: pendingQuotes.length,
        rejectedLeads: rejected.length,
        suppressedContacts: suppression.length
      }
    };
  }

  function sendDailyMorningReport(nowDate) {
    // Sync calendar meetings first so report has up-to-the-minute cancellations/reschedules
    syncConfirmedMeetings(nowDate);

    var recipient = Security.normalizeEmail(AppConfig.get('REPORT_RECIPIENT_EMAIL'));
    var report = generateDailyReportPayload(nowDate);

    if (!recipient || !Security.isValidEmailFormat(recipient)) {
      SheetStore.logActivity('Agent7_Report', 'REPORT_NO_RECIPIENT', 'WARN', 'REPORT_RECIPIENT_EMAIL not configured; report generated in logs only.');
      return { sent: false, simulated: true, report: report, reason: 'REPORT_RECIPIENT_EMAIL not configured' };
    }

    var gate = Security.checkOutboundDispatchGate(recipient, 'DAILY_REPORT');
    if (gate.action === 'SIMULATE') {
      SheetStore.logActivity('Agent7_Report', 'DAILY_REPORT_SIMULATED', 'SIMULATED', 'Generated 8 AM Toronto report for ' + Security.maskEmail(recipient));
      return { sent: false, simulated: true, report: report };
    }
    if (gate.action === 'BLOCK') {
      SheetStore.logActivity('Agent7_Report', 'DAILY_REPORT_BLOCKED', 'BLOCKED', gate.reason);
      return { sent: false, blocked: true, reason: gate.reason, report: report };
    }

    try {
      GmailApp.sendEmail(recipient, report.subject, report.body, {
        name: 'AI by Faraz Daily Reporting Manager'
      });
      SheetStore.logActivity('Agent7_Report', 'DAILY_REPORT_SENT', 'SENT', 'Sent 8 AM Toronto report to ' + Security.maskEmail(recipient));
      return { sent: true, simulated: false, report: report };
    } catch (e) {
      SheetStore.logActivity('Agent7_Report', 'DAILY_REPORT_FAILED', 'HELD', 'Failed to send daily report: ' + e.message);
      return { sent: false, error: e.message, report: report };
    }
  }

  return {
    getTorontoParts: getTorontoParts,
    createTorontoDate: createTorontoDate,
    getAvailableDiscoverySlots: getAvailableDiscoverySlots,
    bookDiscoveryCall: bookDiscoveryCall,
    verifyCalendarEventById: verifyCalendarEventById,
    verifyAndConfirmExternalBooking: verifyAndConfirmExternalBooking,
    syncConfirmedMeetings: syncConfirmedMeetings,
    generateDailyReportPayload: generateDailyReportPayload,
    sendDailyMorningReport: sendDailyMorningReport
  };
})();


// ===================== FILE: 12_Orchestrator.gs =====================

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


// ===================== FILE: 13_GoogleFormIntake.gs =====================

/**
 * 13_GoogleFormIntake.gs
 * Free Google Forms express-consent lead capture generator.
 * Submissions automatically feed Agent 3 -> Agent 4 -> Agent 5 with recorded
 * CASL/CAN-SPAM EXPRESS_CONSENT evidence!
 */

function createLeadIntakeForm() {
  var ss = SheetStore.getSpreadsheet();
  var form = FormApp.create('AI by Faraz — Project Inquiry & Free Discovery Request');
  form.setDescription(
    'Share your project requirements with AI by Faraz (Toronto, Canada — serving Canada & USA). ' +
    'Faraz Ahmed personally reviews all requirements and prepares accurate quotations.'
  );
  form.setCollectEmail(true);

  form.addTextItem().setTitle('Your Full Name').setRequired(true);
  form.addTextItem().setTitle('Business Name').setRequired(true);
  form.addListItem().setTitle('Industry').setChoiceValues([
    'Limousine', 'Trucking', 'HVAC', 'Plumbing', 'Roofing', 'Landscaping', 'Contractors', 'Local Service Business'
  ]).setRequired(true);
  form.addTextItem().setTitle('City & Country (Canada / USA)').setRequired(true);
  form.addTextItem().setTitle('Official Website URL (if any)').setRequired(false);
  form.addTextItem().setTitle('Phone Number (optional)').setRequired(false);
  form.addListItem().setTitle('Primary Service Needed').setChoiceValues([
    'Website development', 'Website redesign', 'AI front desk', 'AI agents',
    'Business automation', 'AI chatbots', 'Appointment management',
    'Customer service automation', 'Video editing'
  ]).setRequired(true);
  form.addParagraphTextItem().setTitle('Project Scope & Requirements').setRequired(true);
  form.addTextItem().setTitle('Target Timeline (optional)').setRequired(false);
  form.addMultipleChoiceItem().setTitle('Preferred Communication Method')
    .setChoiceValues(['Email / Written Communication', '15-Minute Discovery Call (Google Meet)'])
    .setRequired(true);
  form.addCheckboxItem().setTitle('CASL / CAN-SPAM Consent')
    .setChoiceValues(['Yes — I request follow-up emails from AI by Faraz regarding this inquiry and understand I can unsubscribe anytime.'])
    .setRequired(true);

  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  ScriptApp.newTrigger('onLeadFormSubmit')
    .forSpreadsheet(ss)
    .onFormSubmit()
    .create();

  var publishedUrl = form.getPublishedUrl();
  AppConfig.set('INTAKE_FORM_URL', publishedUrl);
  SheetStore.logActivity('FORM_INTAKE', 'FORM_CREATED', 'OK', 'Created Express-Consent Intake Form: ' + publishedUrl);
  return { formId: form.getId(), formUrl: publishedUrl };
}

/**
 * Trigger handler when a prospect submits the express-consent Google Form.
 */
function onLeadFormSubmit(e) {
  if (Security.isEmergencyStopped()) return;
  if (!e || !e.namedValues) return;

  function field(name) {
    var arr = e.namedValues[name];
    return arr && arr.length > 0 ? String(arr[0]).trim() : '';
  }

  var consentChecked = field('CASL / CAN-SPAM Consent');
  var hasExpressConsent = consentChecked.toLowerCase().indexOf('yes') !== -1;

  var candidate = {
    sourceType: 'GOOGLE_FORM_INBOUND',
    buyerClassification: 'ACTIVE_BUYER',
    businessName: field('Business Name'),
    industry: field('Industry'),
    location: field('City & Country (Canada / USA)'),
    websiteUrl: field('Official Website URL (if any)'),
    contactName: field('Your Full Name'),
    contactEmail: field('Email Address'),
    emailSource: 'DIRECT_FORM_SUBMISSION',
    phone: field('Phone Number (optional)'),
    serviceNeeded: field('Primary Service Needed'),
    requirementSummary: field('Project Scope & Requirements') +
      (field('Target Timeline (optional)') ? (' | Timeline: ' + field('Target Timeline (optional)')) : '') +
      (field('Preferred Communication Method') ? (' | Comm Pref: ' + field('Preferred Communication Method')) : ''),
    projectDeadline: '',
    consentBasis: hasExpressConsent ? 'EXPRESS_CONSENT' : 'PUBLIC_EMAIL_ONLY',
    consentEvidence: hasExpressConsent ? ('Google Form Express Consent checked @ ' + AppConfig.nowTorontoISO()) : '',
    evidenceUrl: AppConfig.get('INTAKE_FORM_URL') || 'Google Form Submission',
    notes: 'Direct express-consent Google Form inquiry'
  };

  Agent3_LeadHunter.registerCandidate(candidate);
  Agent4_LeadVerification.runVerificationBatch();
  Agent5_OutreachManager.runOutreachBatch();
}


// ===================== FILE: 14_WebBridge.gs =====================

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

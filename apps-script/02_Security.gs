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

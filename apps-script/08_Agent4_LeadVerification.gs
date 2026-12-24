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

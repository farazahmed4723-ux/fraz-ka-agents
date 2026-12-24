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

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

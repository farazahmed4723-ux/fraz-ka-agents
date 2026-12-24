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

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

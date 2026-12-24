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

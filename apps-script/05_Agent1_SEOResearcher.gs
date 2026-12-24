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

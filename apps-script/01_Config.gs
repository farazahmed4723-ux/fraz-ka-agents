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

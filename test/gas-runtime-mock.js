/**
 * test/gas-runtime-mock.js
 * Faithful in-memory Google Apps Script V8 runtime loader for local Node.js testing.
 * Executes the EXACT production .gs source files from apps-script/ inside a Node vm context!
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

function formatDateInTimezone(date, tz, pattern) {
  const d = date instanceof Date ? date : new Date(date);
  const partsFmt = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    weekday: 'short',
    timeZoneName: 'shortOffset'
  });
  const parts = {};
  for (const p of partsFmt.formatToParts(d)) {
    parts[p.type] = p.value;
  }
  const year = parts.year;
  const month = parts.month;
  const day = parts.day;
  const hour24 = parts.hour === '24' ? '00' : parts.hour;
  const minute = parts.minute;
  const second = parts.second;

  // Parse offset like "GMT-5" or "GMT-4" -> "-05:00" or "-04:00"
  let offset = '-05:00';
  const tzMatch = (parts.timeZoneName || '').match(/GMT([+-])(\d{1,2})(?::?(\d{2}))?/);
  if (tzMatch) {
    const sign = tzMatch[1];
    const hh = tzMatch[2].padStart(2, '0');
    const mm = (tzMatch[3] || '00').padStart(2, '0');
    offset = `${sign}${hh}:${mm}`;
  } else if (parts.timeZoneName === 'GMT' || parts.timeZoneName === 'UTC') {
    offset = '+00:00';
  }

  const dowMap = { Mon: '1', Tue: '2', Wed: '3', Thu: '4', Fri: '5', Sat: '6', Sun: '7' };
  const monthShortMap = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  if (pattern === 'u') return dowMap[parts.weekday] || '1';
  if (pattern === 'yyyy-MM-dd') return `${year}-${month}-${day}`;
  if (pattern === 'yyyy-MM-dd-HH') return `${year}-${month}-${day}-${hour24}`;
  if (pattern === 'yyyyMMddHHmmss') return `${year}${month}${day}${hour24}${minute}${second}`;
  if (pattern === "yyyy-MM-dd'T'HH:mm:ssXXX") return `${year}-${month}-${day}T${hour24}:${minute}:${second}${offset}`;
  if (pattern === "EEE, MMM d, yyyy 'at' h:mm a z") {
    const hNum = parseInt(hour24, 10);
    const ampm = hNum >= 12 ? 'PM' : 'AM';
    const h12 = hNum % 12 === 0 ? 12 : hNum % 12;
    const mShort = monthShortMap[parseInt(month, 10) - 1];
    const tzAbbr = offset === '-04:00' ? 'EDT' : 'EST';
    return `${parts.weekday}, ${mShort} ${parseInt(day, 10)}, ${year} at ${h12}:${minute} ${ampm} ${tzAbbr}`;
  }
  return `${year}-${month}-${day}T${hour24}:${minute}:${second}${offset}`;
}

class MockRange {
  constructor(sheet, row, col, numRows, numCols) {
    this.sheet = sheet;
    this.row = row;
    this.col = col;
    this.numRows = numRows;
    this.numCols = numCols;
  }
  getValues() {
    const out = [];
    for (let r = 0; r < this.numRows; r++) {
      const rowArr = [];
      const srcRow = this.sheet._rows[this.row - 1 + r] || [];
      for (let c = 0; c < this.numCols; c++) {
        rowArr.push(srcRow[this.col - 1 + c] !== undefined ? srcRow[this.col - 1 + c] : '');
      }
      out.push(rowArr);
    }
    return out;
  }
  setValues(matrix) {
    for (let r = 0; r < matrix.length; r++) {
      const idx = this.row - 1 + r;
      if (!this.sheet._rows[idx]) this.sheet._rows[idx] = [];
      for (let c = 0; c < matrix[r].length; c++) {
        this.sheet._rows[idx][this.col - 1 + c] = matrix[r][c];
      }
    }
    return this;
  }
  setValue(val) {
    return this.setValues([[val]]);
  }
  getValue() {
    return this.getValues()[0][0];
  }
  setBackground() { return this; }
  setFontColor() { return this; }
  setFontWeight() { return this; }
}

class MockSheet {
  constructor(name) {
    this.name = name;
    this._rows = [];
    this._frozenRows = 0;
  }
  getName() { return this.name; }
  clear() { this._rows = []; return this; }
  setFrozenRows(n) { this._frozenRows = n; }
  getLastRow() { return this._rows.length; }
  getLastColumn() {
    let max = 0;
    for (const r of this._rows) max = Math.max(max, r.length);
    return max;
  }
  appendRow(arr) {
    this._rows.push(arr.slice());
    return this;
  }
  getRange(row, col, numRows = 1, numCols = 1) {
    return new MockRange(this, row, col, numRows, numCols);
  }
  getDataRange() {
    const rows = Math.max(1, this.getLastRow());
    const cols = Math.max(1, this.getLastColumn());
    return new MockRange(this, 1, 1, rows, cols);
  }
}

class MockSpreadsheet {
  constructor(id = 'MOCK_SPREADSHEET_ID') {
    this.id = id;
    this._sheets = new Map();
    this._sheets.set('Sheet1', new MockSheet('Sheet1'));
  }
  getId() { return this.id; }
  getSheetByName(name) { return this._sheets.get(name) || null; }
  insertSheet(name) {
    const s = new MockSheet(name);
    this._sheets.set(name, s);
    return s;
  }
  getSheets() { return Array.from(this._sheets.values()); }
  deleteSheet(sheet) { this._sheets.delete(sheet.getName()); }
}

class MockGmailMessage {
  constructor(opts) {
    this.id = opts.id || ('msg-' + Math.random().toString(36).slice(2, 10));
    this.from = opts.from || '';
    this.subject = opts.subject || '';
    this.body = opts.body || '';
    this.headers = opts.headers || {};
    this.date = opts.date || new Date();
  }
  getId() { return this.id; }
  getFrom() { return this.from; }
  getSubject() { return this.subject; }
  getPlainBody() { return this.body; }
  getBody() { return this.body; }
  getDate() { return this.date; }
  getHeader(name) {
    const key = Object.keys(this.headers).find(k => k.toLowerCase() === name.toLowerCase());
    return key ? this.headers[key] : '';
  }
}

class MockGmailThread {
  constructor(opts, gmailState) {
    this.id = opts.id || ('thr-' + Math.random().toString(36).slice(2, 10));
    this.messages = (opts.messages || []).map(m => m instanceof MockGmailMessage ? m : new MockGmailMessage(m));
    this.labels = new Set(opts.labels || []);
    this.unread = opts.unread !== undefined ? opts.unread : true;
    this._gmailState = gmailState;
  }
  getId() { return this.id; }
  getMessages() { return this.messages; }
  isUnread() { return this.unread; }
  markRead() { this.unread = false; }
  addLabel(label) { this.labels.add(label.getName()); }
  reply(body, options) {
    if (this._gmailState.failNextReply) {
      this._gmailState.failNextReply = false;
      throw new Error('Simulated Gmail reply delivery failure (503 Service Unavailable)');
    }
    const sent = {
      threadId: this.id,
      to: this.messages[this.messages.length - 1].getFrom(),
      subject: 'Re: ' + this.messages[this.messages.length - 1].getSubject(),
      body,
      options: options || {}
    };
    this._gmailState.sentReplies.push(sent);
    this.messages.push(new MockGmailMessage({
      id: 'reply-' + this._gmailState.sentReplies.length,
      from: this._gmailState.ownEmail || 'assistant@aibyfaraz.com',
      subject: sent.subject,
      body
    }));
    return this;
  }
}

class MockCalendarEvent {
  constructor(opts) {
    this.id = opts.id || ('cal-evt-' + Math.random().toString(36).slice(2, 10));
    this.title = opts.title || '';
    this.start = opts.start instanceof Date ? opts.start : new Date(opts.start);
    this.end = opts.end instanceof Date ? opts.end : new Date(opts.end);
    this.description = opts.description || '';
    this.allDay = !!opts.allDay;
    this.guests = (opts.guests || []).map(g => ({
      email: typeof g === 'string' ? g : g.email,
      status: typeof g === 'string' ? 'INVITED' : (g.status || 'INVITED')
    }));
  }
  getId() { return this.id; }
  getTitle() { return this.title; }
  getStartTime() { return this.start; }
  getEndTime() { return this.end; }
  isAllDayEvent() { return this.allDay; }
  getGuestList() {
    return this.guests.map(g => ({
      getEmail: () => g.email,
      getGuestStatus: () => g.status
    }));
  }
  setTime(newStart, newEnd) {
    this.start = newStart instanceof Date ? newStart : new Date(newStart);
    this.end = newEnd instanceof Date ? newEnd : new Date(newEnd);
  }
  setGuestStatus(email, status) {
    const target = this.guests.find(g => g.email.toLowerCase() === email.toLowerCase());
    if (target) target.status = status;
  }
}

function createGasSandbox(options = {}) {
  const spreadsheet = new MockSpreadsheet(options.spreadsheetId || 'TEST_SHEET_001');
  const propsStore = Object.assign({}, options.initialProperties || {});
  const urlMocks = new Map();
  const gmailState = {
    ownEmail: options.ownEmail || 'faraz.assistant@aibyfaraz.com',
    threads: [],
    labels: new Map(),
    sentEmails: [],
    sentReplies: [],
    failNextSend: false,
    failNextReply: false,
    remainingQuota: options.remainingQuota !== undefined ? options.remainingQuota : 100
  };
  const calendarEvents = [];
  const triggers = [];
  const logs = [];

  function registerUrlMock(urlPrefix, responseObj) {
    urlMocks.set(urlPrefix, responseObj);
  }

  function addInboxThread(threadOpts) {
    const t = new MockGmailThread(threadOpts, gmailState);
    gmailState.threads.push(t);
    return t;
  }

  function addCalendarEvent(evtOpts) {
    const ev = new MockCalendarEvent(evtOpts);
    calendarEvents.push(ev);
    return ev;
  }

  function deleteCalendarEventById(id) {
    const idx = calendarEvents.findIndex(e => e.id === id);
    if (idx !== -1) calendarEvents.splice(idx, 1);
  }

  const defaultCalendar = {
    getEvents(start, end) {
      const s = start.getTime();
      const e = end.getTime();
      return calendarEvents.filter(ev => ev.start.getTime() < e && ev.end.getTime() > s);
    },
    getEventById(id) {
      return calendarEvents.find(ev => ev.id === id) || null;
    },
    createEvent(title, start, end, opts = {}) {
      const guestList = opts.guests ? opts.guests.split(',').map(s => s.trim()).filter(Boolean) : [];
      const ev = new MockCalendarEvent({
        title,
        start,
        end,
        description: opts.description || '',
        guests: guestList
      });
      calendarEvents.push(ev);
      return ev;
    }
  };

  const sandbox = {
    console,
    Date,
    Math,
    JSON,
    RegExp,
    Error,
    Object,
    Array,
    String,
    Number,
    Boolean,
    parseInt,
    parseFloat,
    isNaN,
    encodeURIComponent,
    decodeURIComponent,

    Logger: {
      log(msg) { logs.push(String(msg)); }
    },

    Utilities: {
      formatDate(date, tz, pattern) {
        return formatDateInTimezone(date, tz || 'America/Toronto', pattern);
      }
    },

    PropertiesService: {
      getScriptProperties() {
        return {
          getProperty(k) { return propsStore.hasOwnProperty(k) ? propsStore[k] : null; },
          setProperty(k, v) { propsStore[k] = String(v); },
          setProperties(obj, deleteAll) {
            if (deleteAll) Object.keys(propsStore).forEach(k => delete propsStore[k]);
            Object.keys(obj).forEach(k => { propsStore[k] = String(obj[k]); });
          },
          getProperties() { return Object.assign({}, propsStore); }
        };
      }
    },

    LockService: {
      getScriptLock() {
        return {
          tryLock() { return true; },
          releaseLock() {}
        };
      }
    },

    Session: {
      getActiveUser() {
        return { getEmail: () => gmailState.ownEmail };
      }
    },

    SpreadsheetApp: {
      getActiveSpreadsheet() { return spreadsheet; },
      openById() { return spreadsheet; },
      getUi() {
        return {
          createMenu() {
            const chain = { addItem: () => chain, addSeparator: () => chain, addToUi: () => {} };
            return chain;
          },
          alert() {},
          ButtonSet: { OK_CANCEL: 'OK_CANCEL' },
          Button: { OK: 'OK' }
        };
      }
    },

    MailApp: {
      getRemainingDailyQuota() { return gmailState.remainingQuota; }
    },

    GmailApp: {
      sendEmail(to, subject, body, opts) {
        if (gmailState.failNextSend) {
          gmailState.failNextSend = false;
          throw new Error('Simulated Gmail sendEmail delivery failure (Temporary 421 error)');
        }
        gmailState.remainingQuota = Math.max(0, gmailState.remainingQuota - 1);
        gmailState.sentEmails.push({ to, subject, body, options: opts || {} });
      },
      search(query, start = 0, max = 20) {
        return gmailState.threads.slice(start, start + max);
      },
      getUserLabelByName(name) {
        if (!gmailState.labels.has(name)) return null;
        return gmailState.labels.get(name);
      },
      createLabel(name) {
        const lbl = {
          getName: () => name,
          getThreads: (s = 0, m = 15) => gmailState.threads.filter(t => t.labels.has(name)).slice(s, s + m)
        };
        gmailState.labels.set(name, lbl);
        return lbl;
      }
    },

    CalendarApp: {
      getDefaultCalendar() { return defaultCalendar; },
      getCalendarById() { return defaultCalendar; }
    },

    Calendar: {
      Events: {
        insert(resource, calId) {
          const guests = (resource.attendees || []).map(a => a.email);
          const ev = new MockCalendarEvent({
            title: resource.summary,
            start: new Date(resource.start.dateTime),
            end: new Date(resource.end.dateTime),
            description: resource.description || '',
            guests
          });
          calendarEvents.push(ev);
          return {
            id: ev.id,
            hangoutLink: 'https://meet.google.com/abc-defg-hij'
          };
        }
      }
    },

    UrlFetchApp: {
      fetch(url) {
        for (const [prefix, mock] of urlMocks.entries()) {
          if (url === prefix || url.startsWith(prefix)) {
            if (mock.throwError) throw new Error(mock.throwError);
            return {
              getResponseCode: () => mock.status || 200,
              getContentText: () => mock.body || ''
            };
          }
        }
        return {
          getResponseCode: () => 404,
          getContentText: () => 'Not mocked: ' + url
        };
      }
    },

    ScriptApp: {
      WeekDay: { MONDAY: 'MONDAY' },
      getProjectTriggers() { return triggers.slice(); },
      deleteTrigger(t) {
        const idx = triggers.indexOf(t);
        if (idx !== -1) triggers.splice(idx, 1);
      },
      newTrigger(fnName) {
        const rec = { fnName, config: {} };
        const builder = {
          timeBased: () => builder,
          everyMinutes: (n) => { rec.config.everyMinutes = n; return builder; },
          everyHours: (n) => { rec.config.everyHours = n; return builder; },
          everyDays: (n) => { rec.config.everyDays = n; return builder; },
          inTimezone: (tz) => { rec.config.tz = tz; return builder; },
          atHour: (h) => { rec.config.atHour = h; return builder; },
          onWeekDay: (d) => { rec.config.onWeekDay = d; return builder; },
          forSpreadsheet: () => builder,
          onFormSubmit: () => { rec.config.onFormSubmit = true; return builder; },
          create: () => { triggers.push(rec); return rec; }
        };
        return builder;
      }
    },

    FormApp: {
      DestinationType: { SPREADSHEET: 'SPREADSHEET' },
      create(title) {
        const item = { setTitle: () => item, setRequired: () => item, setChoiceValues: () => item };
        return {
          title,
          setDescription() {},
          setCollectEmail() {},
          addTextItem: () => item,
          addListItem: () => item,
          addParagraphTextItem: () => item,
          addMultipleChoiceItem: () => item,
          addCheckboxItem: () => item,
          setDestination() {},
          getId: () => 'MOCK_FORM_001',
          getPublishedUrl: () => 'https://docs.google.com/forms/d/e/MOCK_FORM_001/viewform'
        };
      }
    }
  };

  vm.createContext(sandbox);

  // Load ALL production .gs files in sorted order
  const gasDir = path.join(__dirname, '..', 'apps-script');
  const gsFiles = fs.readdirSync(gasDir).filter(f => f.endsWith('.gs')).sort();
  for (const file of gsFiles) {
    const code = fs.readFileSync(path.join(gasDir, file), 'utf8');
    vm.runInContext(code, sandbox, { filename: file });
  }

  return {
    env: sandbox,
    spreadsheet,
    propsStore,
    gmailState,
    calendarEvents,
    triggers,
    logs,
    registerUrlMock,
    addInboxThread,
    addCalendarEvent,
    deleteCalendarEventById
  };
}

module.exports = { createGasSandbox, formatDateInTimezone };

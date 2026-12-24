/**
 * 11_Agent7_MeetingAndReport.gs
 * AGENT 7 — MEETING AND REPORTING MANAGER
 *
 * - Integrates Google Calendar & Google Meet.
 * - Offers 15-minute discovery calls using Faraz's ACTUAL available calendar slots.
 * - Supports flexible availability windows and respects America/Toronto DST (EST/EDT).
 * - Prevents double bookings via real-time Calendar conflict checks inside ScriptLock.
 * - Confirms meetings ONLY after verifying an actual matching Calendar event.
 * - Detects cancellations and rescheduling automatically.
 * - Sends Faraz a comprehensive Daily Report at 8:00 AM Toronto time containing all 8 sections.
 */

var Agent7_MeetingAndReport = (function () {
  function getCalendar() {
    var calId = AppConfig.get('CALENDAR_ID') || 'primary';
    if (calId === 'primary') {
      return CalendarApp.getDefaultCalendar();
    }
    return CalendarApp.getCalendarById(calId) || CalendarApp.getDefaultCalendar();
  }

  /**
   * Computes exact Toronto timezone wall-clock components & UTC offset for any instant,
   * automatically respecting EST (-05:00) and EDT (-04:00) daylight saving transitions.
   */
  function getTorontoParts(dateObj) {
    var d = dateObj || new Date();
    var tz = AppConfig.TIMEZONE;
    var iso = Utilities.formatDate(d, tz, "yyyy-MM-dd'T'HH:mm:ssXXX"); // e.g. 2026-07-15T09:00:00-04:00
    var dowStr = Utilities.formatDate(d, tz, 'u'); // 1=Mon .. 7=Sun
    var dow = parseInt(dowStr, 10) % 7; // Convert to 0=Sun..6=Sat
    return {
      year: parseInt(iso.slice(0, 4), 10),
      month: parseInt(iso.slice(5, 7), 10),
      day: parseInt(iso.slice(8, 10), 10),
      hour: parseInt(iso.slice(11, 13), 10),
      minute: parseInt(iso.slice(14, 16), 10),
      offset: iso.slice(19), // "-05:00" or "-04:00"
      dateKey: iso.slice(0, 10),
      dayOfWeek: dow,
      iso: iso
    };
  }

  /**
   * Constructs a precise Date object for a given Toronto wall-clock date/time,
   * handling EST/EDT automatically (even across DST switch days).
   */
  function createTorontoDate(year, month, day, hour, minute) {
    function pad(n) { return n < 10 ? '0' + n : '' + n; }
    var probeUtc = new Date(Date.UTC(year, month - 1, day, hour + 5, minute, 0));
    var offset = getTorontoParts(probeUtc).offset; // "-05:00" or "-04:00"
    var candidate = new Date(year + '-' + pad(month) + '-' + pad(day) + 'T' + pad(hour) + ':' + pad(minute) + ':00' + offset);
    // Double-check offset after creation in case of DST boundary hour
    var verifiedOffset = getTorontoParts(candidate).offset;
    if (verifiedOffset !== offset) {
      candidate = new Date(year + '-' + pad(month) + '-' + pad(day) + 'T' + pad(hour) + ':' + pad(minute) + ':00' + verifiedOffset);
    }
    return candidate;
  }

  function hasCalendarConflict(cal, slotStart, slotEnd, bufferMinutes) {
    var bufMs = (bufferMinutes || 0) * 60000;
    var checkStart = new Date(slotStart.getTime() - bufMs);
    var checkEnd = new Date(slotEnd.getTime() + bufMs);
    var events = cal.getEvents(checkStart, checkEnd);
    for (var i = 0; i < events.length; i++) {
      var ev = events[i];
      if (ev.isAllDayEvent && ev.isAllDayEvent()) {
        // Respect all-day busy blocks unless explicitly marked free/available
        if (!/free|available/i.test(String(ev.getTitle() || ''))) return true;
        continue;
      }
      var evStart = ev.getStartTime().getTime();
      var evEnd = ev.getEndTime().getTime();
      if (evStart < checkEnd.getTime() && evEnd > checkStart.getTime()) {
        return true;
      }
    }
    return false;
  }

  /**
   * Computes actual open 15-minute discovery call slots on Faraz's Google Calendar
   * respecting flexible availability, buffer minutes, daily meeting cap, and Toronto DST.
   */
  function getAvailableDiscoverySlots(nowDate, maxSlotsToReturn) {
    var now = nowDate || new Date();
    var limit = maxSlotsToReturn || 6;
    var cal = getCalendar();

    var durationMin = AppConfig.getInt('MEETING_DURATION_MINUTES', 15);
    var bufferMin = AppConfig.getInt('MEETING_BUFFER_MINUTES', 15);
    var startHour = AppConfig.getInt('AVAILABILITY_START_HOUR', 9);
    var endHour = AppConfig.getInt('AVAILABILITY_END_HOUR', 17);
    var lookaheadDays = AppConfig.getInt('AVAILABILITY_LOOKAHEAD_DAYS', 7);
    var maxPerDay = AppConfig.getInt('MAX_MEETINGS_PER_DAY', 6);
    var allowedDays = String(AppConfig.get('AVAILABILITY_DAYS') || '1,2,3,4,5')
      .split(',')
      .map(function (d) { return parseInt(d.trim(), 10); });

    var minNoticeMs = 60 * 60000; // At least 1 hour notice
    var earliestStartMs = now.getTime() + minNoticeMs;

    var baseParts = getTorontoParts(now);
    var slots = [];

    for (var dayOffset = 0; dayOffset <= lookaheadDays && slots.length < limit; dayOffset++) {
      var probeDate = new Date(Date.UTC(baseParts.year, baseParts.month - 1, baseParts.day + dayOffset, 16, 0, 0));
      var dayParts = getTorontoParts(probeDate);
      if (allowedDays.indexOf(dayParts.dayOfWeek) === -1) continue;

      var dayStart = createTorontoDate(dayParts.year, dayParts.month, dayParts.day, startHour, 0);
      var dayEnd = createTorontoDate(dayParts.year, dayParts.month, dayParts.day, endHour, 0);

      // Count existing meetings on this day to honor MAX_MEETINGS_PER_DAY
      var dayEvents = cal.getEvents(dayStart, dayEnd);
      if (dayEvents.length >= maxPerDay) continue;

      var cursorMs = dayStart.getTime();
      var stepMs = (durationMin + bufferMin) * 60000;
      var durMs = durationMin * 60000;

      while (cursorMs + durMs <= dayEnd.getTime() && slots.length < limit) {
        if (cursorMs >= earliestStartMs) {
          var sStart = new Date(cursorMs);
          var sEnd = new Date(cursorMs + durMs);
          if (!hasCalendarConflict(cal, sStart, sEnd, bufferMin)) {
            slots.push({
              start: sStart,
              end: sEnd,
              startIsoToronto: AppConfig.nowTorontoISO(sStart),
              endIsoToronto: AppConfig.nowTorontoISO(sEnd),
              labelToronto: AppConfig.formatTorontoReadable(sStart) + ' (' + durationMin + ' min)'
            });
          }
        }
        cursorMs += stepMs;
      }
    }

    return slots;
  }

  /**
   * Books a 15-minute discovery call with conflict locking, Google Meet support,
   * and immediate post-creation Calendar verification.
   */
  function bookDiscoveryCall(req) {
    if (Security.isEmergencyStopped()) {
      return { booked: false, reason: 'EMERGENCY_STOP active' };
    }

    var attendeeEmail = Security.normalizeEmail(req.attendeeEmail);
    if (!Security.isValidEmailFormat(attendeeEmail)) {
      return { booked: false, reason: 'Invalid attendee email' };
    }
    if (SheetStore.isSuppressed(attendeeEmail)) {
      return { booked: false, reason: 'Attendee is on Suppression List' };
    }

    var start = req.start instanceof Date ? req.start : new Date(req.start);
    var durationMin = AppConfig.getInt('MEETING_DURATION_MINUTES', 15);
    var end = req.end ? (req.end instanceof Date ? req.end : new Date(req.end)) : new Date(start.getTime() + durationMin * 60000);
    var bufferMin = AppConfig.getInt('MEETING_BUFFER_MINUTES', 15);

    return Security.withLock(function () {
      var cal = getCalendar();

      // Real-time conflict check inside ScriptLock -> prevents double bookings!
      if (hasCalendarConflict(cal, start, end, bufferMin)) {
        SheetStore.logActivity('Agent7_Meetings', 'BOOKING_CONFLICT', 'REJECTED', 'Slot conflict prevented at ' + AppConfig.nowTorontoISO(start));
        return { booked: false, conflict: true, reason: 'Calendar conflict detected — double booking prevented.' };
      }

      var mode = AppConfig.getMode();
      if (mode === AppConfig.OPERATING_MODES.SIMULATION) {
        SheetStore.logActivity('Agent7_Meetings', 'BOOKING_SIMULATED', 'SIMULATED', 'Simulated 15-min call slot check OK for ' + Security.maskEmail(attendeeEmail) + ' at ' + AppConfig.formatTorontoReadable(start));
        return {
          booked: false,
          simulated: true,
          verified: false,
          reason: 'SIMULATION mode: slot verified conflict-free; no live Calendar event created (never marked CONFIRMED without real Calendar event).'
        };
      }

      if (mode === AppConfig.OPERATING_MODES.CONTROLLED_TEST) {
        var allow = AppConfig.getTestAllowlist();
        if (allow.indexOf(attendeeEmail) === -1) {
          return { booked: false, reason: 'CONTROLLED_TEST mode: attendee email not in TEST_EMAIL_ALLOWLIST.' };
        }
      }

      var title = 'AI by Faraz — 15-Min Discovery Call (' + (req.businessName || req.attendeeName || attendeeEmail) + ')';
      var desc = [
        '15-Minute Discovery Call with Faraz Ahmed (AI by Faraz — https://www.aibyfaraz.com)',
        'Lead ID: ' + (req.leadId || 'N/A'),
        'Business: ' + (req.businessName || 'N/A'),
        'Requirements Summary: ' + (req.requirements || 'To be reviewed on call')
      ].join('\n');

      var eventId = '';
      var meetLink = '';

      // Prefer Advanced Calendar API v3 for native Google Meet conference link if enabled
      if (typeof Calendar !== 'undefined' && Calendar.Events && Calendar.Events.insert) {
        try {
          var created = Calendar.Events.insert({
            summary: title,
            description: desc,
            start: { dateTime: AppConfig.nowTorontoISO(start), timeZone: AppConfig.TIMEZONE },
            end: { dateTime: AppConfig.nowTorontoISO(end), timeZone: AppConfig.TIMEZONE },
            attendees: [{ email: attendeeEmail }],
            conferenceData: {
              createRequest: {
                requestId: SheetStore.generateId('MEET'),
                conferenceSolutionKey: { type: 'hangoutsMeet' }
              }
            }
          }, AppConfig.get('CALENDAR_ID') || 'primary', { conferenceDataVersion: 1, sendUpdates: 'all' });
          eventId = created.id || '';
          meetLink = created.hangoutLink || '';
        } catch (advErr) {
          // Fallback cleanly to built-in free CalendarApp
        }
      }

      if (!eventId) {
        var ev = cal.createEvent(title, start, end, {
          description: desc,
          guests: attendeeEmail,
          sendInvites: true
        });
        eventId = ev.getId();
        meetLink = meetLink || 'Google Meet link generated via Calendar invite / ' + AppConfig.get('BOOKING_LINK_URL');
      }

      // CRITICAL RULE: Verify the actual Calendar event exists before confirming!
      var verification = verifyCalendarEventById(eventId, attendeeEmail, start);
      if (!verification.verified) {
        SheetStore.logActivity('Agent7_Meetings', 'VERIFICATION_FAILED', 'UNCONFIRMED', 'Created event ' + eventId + ' could not be verified.');
        return { booked: false, verified: false, reason: 'Calendar event verification failed: ' + verification.reason };
      }

      var meetingRow = {
        'Meeting ID': SheetStore.generateId('MTG'),
        'Calendar Event ID': verification.eventId,
        'Lead ID': req.leadId || '',
        'Business Name': req.businessName || '',
        'Attendee Name': req.attendeeName || '',
        'Attendee Email': attendeeEmail,
        'Start Time (Toronto)': AppConfig.nowTorontoISO(verification.start),
        'End Time (Toronto)': AppConfig.nowTorontoISO(verification.end),
        'Google Meet Link': meetLink,
        'Booking Link Used': req.bookingLinkUsed || AppConfig.get('BOOKING_LINK_URL'),
        'Verification Status': 'VERIFIED_IN_GOOGLE_CALENDAR',
        'Verified At (Toronto)': AppConfig.nowTorontoISO(),
        'Meeting Status': 'CONFIRMED',
        'Last Synced (Toronto)': AppConfig.nowTorontoISO(),
        'Notes': 'Verified matching Google Calendar event'
      };

      SheetStore.appendObject(SheetStore.TABS.MEETINGS, meetingRow);
      SheetStore.logActivity('Agent7_Meetings', 'MEETING_CONFIRMED', 'CONFIRMED', 'Verified Calendar Event ' + verification.eventId + ' for ' + Security.maskEmail(attendeeEmail));

      return { booked: true, verified: true, meeting: meetingRow };
    });
  }

  /**
   * Verifies an actual matching Google Calendar event by ID or by attendee + window.
   * NEVER confirms a meeting without a real verified Calendar event!
   */
  function verifyCalendarEventById(eventId, expectedAttendeeEmail, expectedStart) {
    var cal = getCalendar();
    var ev = null;
    try {
      if (eventId) ev = cal.getEventById(eventId);
    } catch (e) {
      ev = null;
    }

    if (!ev && expectedStart) {
      var winStart = new Date(expectedStart.getTime() - 10 * 60000);
      var winEnd = new Date(expectedStart.getTime() + 45 * 60000);
      var candidates = cal.getEvents(winStart, winEnd);
      var normAttendee = Security.normalizeEmail(expectedAttendeeEmail);
      for (var i = 0; i < candidates.length; i++) {
        var guests = candidates[i].getGuestList ? candidates[i].getGuestList() : [];
        var hasGuest = guests.some(function (g) {
          return Security.normalizeEmail(g.getEmail()) === normAttendee;
        });
        if (hasGuest) {
          ev = candidates[i];
          break;
        }
      }
    }

    if (!ev) {
      return { verified: false, reason: 'No matching event found in Google Calendar' };
    }

    // Check attendee presence & non-declined status if expectedAttendeeEmail supplied
    if (expectedAttendeeEmail) {
      var norm = Security.normalizeEmail(expectedAttendeeEmail);
      var guestList = ev.getGuestList ? ev.getGuestList() : [];
      var matchedGuest = null;
      for (var g = 0; g < guestList.length; g++) {
        if (Security.normalizeEmail(guestList[g].getEmail()) === norm) {
          matchedGuest = guestList[g];
          break;
        }
      }
      if (!matchedGuest) {
        return { verified: false, reason: 'Calendar event exists but attendee email does not match' };
      }
      var guestStatus = String(matchedGuest.getGuestStatus ? matchedGuest.getGuestStatus() : '').toUpperCase();
      if (guestStatus === 'NO' || guestStatus === 'DECLINED') {
        return { verified: false, reason: 'Attendee declined the Calendar event', declined: true };
      }
    }

    return {
      verified: true,
      eventId: ev.getId(),
      start: ev.getStartTime(),
      end: ev.getEndTime(),
      title: ev.getTitle()
    };
  }

  /**
   * Confirms a customer booking made via booking link ONLY after verifying
   * an actual matching Google Calendar event exists.
   */
  function verifyAndConfirmExternalBooking(attendeeEmail, expectedStartDate, leadId, businessName, attendeeName) {
    var normEmail = Security.normalizeEmail(attendeeEmail);
    var start = expectedStartDate instanceof Date ? expectedStartDate : new Date(expectedStartDate);
    var check = verifyCalendarEventById('', normEmail, start);

    if (!check.verified) {
      SheetStore.logActivity('Agent7_Meetings', 'EXTERNAL_BOOKING_UNVERIFIED', 'NOT_CONFIRMED', Security.maskEmail(normEmail) + ': ' + check.reason);
      return { confirmed: false, reason: check.reason };
    }

    // Avoid duplicate Confirmed Meetings row for same Calendar Event ID
    var existing = SheetStore.findRowByField(SheetStore.TABS.MEETINGS, 'Calendar Event ID', check.eventId);
    if (existing) {
      return { confirmed: true, alreadyRecorded: true, eventId: check.eventId };
    }

    var row = {
      'Meeting ID': SheetStore.generateId('MTG'),
      'Calendar Event ID': check.eventId,
      'Lead ID': leadId || '',
      'Business Name': businessName || '',
      'Attendee Name': attendeeName || '',
      'Attendee Email': normEmail,
      'Start Time (Toronto)': AppConfig.nowTorontoISO(check.start),
      'End Time (Toronto)': AppConfig.nowTorontoISO(check.end),
      'Google Meet Link': 'Included in verified Calendar event',
      'Booking Link Used': AppConfig.get('BOOKING_LINK_URL'),
      'Verification Status': 'VERIFIED_IN_GOOGLE_CALENDAR',
      'Verified At (Toronto)': AppConfig.nowTorontoISO(),
      'Meeting Status': 'CONFIRMED',
      'Last Synced (Toronto)': AppConfig.nowTorontoISO(),
      'Notes': 'Externally booked & verified in Google Calendar'
    };

    SheetStore.appendObject(SheetStore.TABS.MEETINGS, row);
    SheetStore.logActivity('Agent7_Meetings', 'EXTERNAL_BOOKING_CONFIRMED', 'CONFIRMED', 'Verified event ' + check.eventId + ' for ' + Security.maskEmail(normEmail));
    return { confirmed: true, meeting: row };
  }

  /**
   * Syncs all recorded Confirmed Meetings against live Google Calendar
   * to detect cancellations (deleted/declined) and rescheduling (time changed).
   */
  function syncConfirmedMeetings(nowDate) {
    if (Security.isEmergencyStopped()) {
      return { skipped: true, reason: 'EMERGENCY_STOP' };
    }

    var cal = getCalendar();
    var rows = SheetStore.readObjects(SheetStore.TABS.MEETINGS);
    var stats = { checked: 0, unchanged: 0, cancelled: 0, rescheduled: 0 };

    rows.forEach(function (row) {
      var status = String(row['Meeting Status'] || '').toUpperCase();
      if (status !== 'CONFIRMED' && status !== 'RESCHEDULED') return;
      stats.checked++;

      var eventId = String(row['Calendar Event ID'] || '').trim();
      var attendeeEmail = Security.normalizeEmail(row['Attendee Email']);
      var ev = null;
      try {
        ev = eventId ? cal.getEventById(eventId) : null;
      } catch (e) {
        ev = null;
      }

      if (!ev) {
        stats.cancelled++;
        SheetStore.updateRowByIndex(SheetStore.TABS.MEETINGS, row._rowIndex, {
          'Meeting Status': 'CANCELLED',
          'Last Synced (Toronto)': AppConfig.nowTorontoISO(nowDate),
          'Notes': 'Calendar event deleted/not found on sync'
        });
        SheetStore.logActivity('Agent7_Meetings', 'MEETING_CANCELLED', 'CANCELLED', 'Event ' + eventId + ' (' + Security.maskEmail(attendeeEmail) + ') deleted.');
        return;
      }

      // Check if attendee declined
      var guests = ev.getGuestList ? ev.getGuestList() : [];
      var declined = guests.some(function (g) {
        var st = String(g.getGuestStatus ? g.getGuestStatus() : '').toUpperCase();
        return Security.normalizeEmail(g.getEmail()) === attendeeEmail && (st === 'NO' || st === 'DECLINED');
      });

      if (declined) {
        stats.cancelled++;
        SheetStore.updateRowByIndex(SheetStore.TABS.MEETINGS, row._rowIndex, {
          'Meeting Status': 'CANCELLED',
          'Last Synced (Toronto)': AppConfig.nowTorontoISO(nowDate),
          'Notes': 'Attendee declined Calendar invitation'
        });
        SheetStore.logActivity('Agent7_Meetings', 'MEETING_DECLINED', 'CANCELLED', 'Attendee declined event ' + eventId);
        return;
      }

      // Check for reschedule
      var liveStart = AppConfig.nowTorontoISO(ev.getStartTime());
      var liveEnd = AppConfig.nowTorontoISO(ev.getEndTime());
      if (liveStart !== String(row['Start Time (Toronto)'] || '') || liveEnd !== String(row['End Time (Toronto)'] || '')) {
        stats.rescheduled++;
        SheetStore.updateRowByIndex(SheetStore.TABS.MEETINGS, row._rowIndex, {
          'Start Time (Toronto)': liveStart,
          'End Time (Toronto)': liveEnd,
          'Meeting Status': 'RESCHEDULED',
          'Last Synced (Toronto)': AppConfig.nowTorontoISO(nowDate),
          'Notes': 'Rescheduled from ' + row['Start Time (Toronto)'] + ' to ' + liveStart
        });
        SheetStore.logActivity('Agent7_Meetings', 'MEETING_RESCHEDULED', 'RESCHEDULED', 'Event ' + eventId + ' moved to ' + liveStart);
        return;
      }

      stats.unchanged++;
      SheetStore.updateRowByIndex(SheetStore.TABS.MEETINGS, row._rowIndex, {
        'Last Synced (Toronto)': AppConfig.nowTorontoISO(nowDate)
      });
    });

    return { skipped: false, stats: stats };
  }

  /**
   * Builds and dispatches the Daily 8:00 AM Toronto Report to Faraz Ahmed.
   * Includes all 8 required sections cleanly structured.
   */
  function generateDailyReportPayload(nowDate) {
    var now = nowDate || new Date();
    var todayStr = AppConfig.formatTorontoDate(now);

    var verified = SheetStore.readObjects(SheetStore.TABS.VERIFIED_LEADS);
    var interested = SheetStore.readObjects(SheetStore.TABS.INTERESTED);
    var conversations = SheetStore.readObjects(SheetStore.TABS.CONVERSATIONS);
    var meetings = SheetStore.readObjects(SheetStore.TABS.MEETINGS);
    var quotes = SheetStore.readObjects(SheetStore.TABS.QUOTATIONS);
    var rejected = SheetStore.readObjects(SheetStore.TABS.REJECTED);
    var suppression = SheetStore.readObjects(SheetStore.TABS.SUPPRESSION);

    var pendingQuotes = quotes.filter(function (q) { return q['Status'] === 'PENDING_FARAZ_REVIEW'; });
    var confirmedMeetings = meetings.filter(function (m) { return m['Meeting Status'] === 'CONFIRMED' || m['Meeting Status'] === 'RESCHEDULED'; });
    var cancelledMeetings = meetings.filter(function (m) { return m['Meeting Status'] === 'CANCELLED'; });
    var heldItems = verified.filter(function (v) { return v['Outreach Status'] === 'DELIVERY_HELD'; })
      .concat(conversations.filter(function (c) { return c['Stage'] === 'DELIVERY_HELD' || c['Stage'] === 'DELIVERY_BOUNCED_HELD'; }));
    var manualBids = verified.filter(function (v) { return v['Outreach Eligibility'] === 'MANUAL_BID_ONLY'; });

    var recommendations = [];
    if (pendingQuotes.length > 0) {
      recommendations.push('Review ' + pendingQuotes.length + ' pending quotation request(s) in "Quotation Requests" and send Faraz\'s personal pricing.');
    }
    if (confirmedMeetings.length > 0) {
      recommendations.push('Prepare for ' + confirmedMeetings.length + ' Calendar-verified discovery call(s) in "Confirmed Meetings".');
    }
    if (manualBids.length > 0) {
      recommendations.push('Review ' + manualBids.length + ' public procurement/tender notice(s) manually (auto-bidding disabled by policy).');
    }
    if (heldItems.length > 0) {
      recommendations.push('Inspect ' + heldItems.length + ' held delivery failure(s) before deciding on manual retry.');
    }
    if (rejected.some(function (r) { return r['Disposition'] === 'UNCERTAIN_REVIEW'; })) {
      recommendations.push('Review UNCERTAIN_REVIEW leads in "Rejected Leads" tab to confirm or dismiss.');
    }
    if (recommendations.length === 0) {
      recommendations.push('Pipeline healthy — review weekly SEO & Competitor tabs and keep Google Alerts updated.');
    }

    var lines = [
      'AI BY FARAZ — DAILY 8:00 AM TORONTO EXECUTIVE REPORT',
      'Date: ' + AppConfig.formatTorontoReadable(now),
      'Operating Mode: ' + AppConfig.getMode() + ' | Emergency Stop: ' + (Security.isEmergencyStopped() ? 'ACTIVE' : 'OFF'),
      '========================================================================',
      '',
      '1. NEW VERIFIED LEADS (' + verified.length + ' total)',
      verified.length === 0 ? '   - None recorded yet.' : verified.slice(-10).map(function (v) {
        return '   - [' + v['Buyer Classification'] + '] ' + v['Business Name'] + ' (' + v['Industry'] + ', ' + v['Location'] + ') — ' + v['Service Needed'] + ' | Status: ' + v['Outreach Status'];
      }).join('\n'),
      '',
      '2. INTERESTED CUSTOMERS (' + interested.length + ' total)',
      interested.length === 0 ? '   - None recorded yet.' : interested.slice(-10).map(function (c) {
        return '   - ' + c['Business Name'] + ' (' + c['Contact Name'] + ' <' + c['Contact Email'] + '>) — ' + c['Service Needed'] + ' | Pref: ' + c['Communication Preference'];
      }).join('\n'),
      '',
      '3. CUSTOMER REQUIREMENTS',
      interested.length === 0 ? '   - No active customer requirements captured yet.' : interested.slice(-10).map(function (c) {
        return '   - ' + c['Business Name'] + ': ' + String(c['Project Scope'] || '').slice(0, 180) + ' (Timeline: ' + (c['Timeline'] || 'TBD') + ')';
      }).join('\n'),
      '',
      '4. EMAIL CONVERSATIONS (' + conversations.length + ' tracked)',
      conversations.length === 0 ? '   - No active email conversations.' : conversations.slice(-10).map(function (t) {
        return '   - ' + t['Business Name'] + ' <' + t['Contact Email'] + '> | Stage: ' + t['Stage'] + ' | Intent: ' + t['Intent Detected'] + ' | Security: ' + t['Security Flags'];
      }).join('\n'),
      '',
      '5. CONFIRMED MEETINGS (' + confirmedMeetings.length + ' active, ' + cancelledMeetings.length + ' cancelled)',
      confirmedMeetings.length === 0 ? '   - No verified Calendar meetings currently scheduled.' : confirmedMeetings.map(function (m) {
        return '   - [' + m['Meeting Status'] + '] ' + m['Business Name'] + ' (' + m['Attendee Email'] + ') @ ' + m['Start Time (Toronto)'] + ' | Event ID: ' + m['Calendar Event ID'];
      }).join('\n'),
      '',
      '6. WRITTEN QUOTATION REQUESTS FOR FARAZ (' + pendingQuotes.length + ' pending)',
      pendingQuotes.length === 0 ? '   - No pending quotation requests.' : pendingQuotes.map(function (q) {
        return '   - ' + q['Business Name'] + ' <' + q['Contact Email'] + '> | Service: ' + q['Service Needed'] + ' | Timeline: ' + q['Timeline'] + ' | Pref: ' + q['Communication Preference'];
      }).join('\n'),
      '',
      '7. SUSPICIOUS OR REJECTED LEADS (' + rejected.length + ' logged | ' + suppression.length + ' suppressed)',
      rejected.length === 0 ? '   - None recorded.' : rejected.slice(-10).map(function (r) {
        return '   - [' + r['Disposition'] + '] ' + r['Business Name'] + ' — ' + r['Rejection Reason'];
      }).join('\n'),
      '',
      '8. RECOMMENDED NEXT ACTIONS',
      recommendations.map(function (rec, idx) { return '   ' + (idx + 1) + '. ' + rec; }).join('\n'),
      '',
      '========================================================================',
      'Engine: ' + AIAdapter.getEngineDisclosure(),
      'Dashboard Spreadsheet ID: ' + (AppConfig.get('SPREADSHEET_ID') || 'Bound Sheet')
    ];

    return {
      subject: '[AI by Faraz] Daily 8 AM Sales & Lead Report — ' + todayStr + ' (' + AppConfig.getMode() + ')',
      body: lines.join('\n'),
      metrics: {
        verifiedLeads: verified.length,
        interestedCustomers: interested.length,
        conversations: conversations.length,
        confirmedMeetings: confirmedMeetings.length,
        pendingQuotes: pendingQuotes.length,
        rejectedLeads: rejected.length,
        suppressedContacts: suppression.length
      }
    };
  }

  function sendDailyMorningReport(nowDate) {
    // Sync calendar meetings first so report has up-to-the-minute cancellations/reschedules
    syncConfirmedMeetings(nowDate);

    var recipient = Security.normalizeEmail(AppConfig.get('REPORT_RECIPIENT_EMAIL'));
    var report = generateDailyReportPayload(nowDate);

    if (!recipient || !Security.isValidEmailFormat(recipient)) {
      SheetStore.logActivity('Agent7_Report', 'REPORT_NO_RECIPIENT', 'WARN', 'REPORT_RECIPIENT_EMAIL not configured; report generated in logs only.');
      return { sent: false, simulated: true, report: report, reason: 'REPORT_RECIPIENT_EMAIL not configured' };
    }

    var gate = Security.checkOutboundDispatchGate(recipient, 'DAILY_REPORT');
    if (gate.action === 'SIMULATE') {
      SheetStore.logActivity('Agent7_Report', 'DAILY_REPORT_SIMULATED', 'SIMULATED', 'Generated 8 AM Toronto report for ' + Security.maskEmail(recipient));
      return { sent: false, simulated: true, report: report };
    }
    if (gate.action === 'BLOCK') {
      SheetStore.logActivity('Agent7_Report', 'DAILY_REPORT_BLOCKED', 'BLOCKED', gate.reason);
      return { sent: false, blocked: true, reason: gate.reason, report: report };
    }

    try {
      GmailApp.sendEmail(recipient, report.subject, report.body, {
        name: 'AI by Faraz Daily Reporting Manager'
      });
      SheetStore.logActivity('Agent7_Report', 'DAILY_REPORT_SENT', 'SENT', 'Sent 8 AM Toronto report to ' + Security.maskEmail(recipient));
      return { sent: true, simulated: false, report: report };
    } catch (e) {
      SheetStore.logActivity('Agent7_Report', 'DAILY_REPORT_FAILED', 'HELD', 'Failed to send daily report: ' + e.message);
      return { sent: false, error: e.message, report: report };
    }
  }

  return {
    getTorontoParts: getTorontoParts,
    createTorontoDate: createTorontoDate,
    getAvailableDiscoverySlots: getAvailableDiscoverySlots,
    bookDiscoveryCall: bookDiscoveryCall,
    verifyCalendarEventById: verifyCalendarEventById,
    verifyAndConfirmExternalBooking: verifyAndConfirmExternalBooking,
    syncConfirmedMeetings: syncConfirmedMeetings,
    generateDailyReportPayload: generateDailyReportPayload,
    sendDailyMorningReport: sendDailyMorningReport
  };
})();

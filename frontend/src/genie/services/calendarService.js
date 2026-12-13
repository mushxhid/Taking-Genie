// FILE: src/genie/services/calendarService.js
// PURPOSE: Makes a calendar file (.ics) of the user's weekly classes, so the phone's
//          calendar can send a reminder 15 minutes before every class.
//          (.ics is a standard format that Google Calendar, Outlook and phones understand.)
// CALLED BY: CalendarExportCard.jsx

import { getNextDateForDay } from '../../shared/utils/dateUtils.js'

// Calendar day codes used inside .ics files.
const DAY_CODES = { Monday: 'MO', Tuesday: 'TU', Wednesday: 'WE', Thursday: 'TH', Friday: 'FR' }

/**
 * "2026-12-16" + "08:30"  ->  "20261216T083000"
 */
function toCalendarTime(dateText, timeText) {
  return dateText.replaceAll('-', '') + 'T' + timeText.replace(':', '') + '00'
}

/**
 * Builds the text of the .ics file from timetable slots.
 */
export function buildCalendarText(slots) {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Talkly Genie//Campus//EN']
  for (const slot of slots) {
    const firstDate = getNextDateForDay(slot.day)
    lines.push('BEGIN:VEVENT')
    lines.push('UID:' + slot.id + '@talkly-genie')
    lines.push('SUMMARY:' + slot.courseTitle + ' (' + slot.type + ')')
    lines.push('LOCATION:' + slot.roomName)
    lines.push('DTSTART:' + toCalendarTime(firstDate, slot.startTime))
    lines.push('DTEND:' + toCalendarTime(firstDate, slot.endTime))
    lines.push('RRULE:FREQ=WEEKLY;BYDAY=' + DAY_CODES[slot.day])
    // Reminder 15 minutes before the class
    lines.push('BEGIN:VALARM', 'TRIGGER:-PT15M', 'ACTION:DISPLAY', 'DESCRIPTION:Class reminder', 'END:VALARM')
    lines.push('END:VEVENT')
  }
  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}

/**
 * Downloads the .ics file in the browser.
 */
export function downloadCalendarFile(slots) {
  const fileText = buildCalendarText(slots)
  const file = new Blob([fileText], { type: 'text/calendar' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = 'my-classes.ics'
  link.click()
}

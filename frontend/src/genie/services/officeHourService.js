// FILE: src/genie/services/officeHourService.js
// PURPOSE: Finds a teacher's NEXT available office hour
//          (for "Book a meeting during Sir Ali's next available office hours").
// CALLED BY: replies/meetingReply.js, pages/Assistant/cards/MeetingCard.jsx

import { getNextDateForDay } from '../../shared/utils/dateUtils.js'

/**
 * Takes a teacher's office hours, e.g. [{ day: 'Tuesday', startTime: '13:00', endTime: '14:00' }, ...]
 * Returns the position (index) of the office hour that comes first from today.
 */
export function findNextOfficeHourIndex(officeHours) {
  let nextIndex = 0
  let nextDate = getNextDateForDay(officeHours[0].day)
  for (let i = 1; i < officeHours.length; i++) {
    const date = getNextDateForDay(officeHours[i].day)
    // Dates are "YYYY-MM-DD" text, so a smaller text means an earlier date.
    if (date < nextDate) {
      nextDate = date
      nextIndex = i
    }
  }
  return nextIndex
}

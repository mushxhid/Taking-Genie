// FILE: src/genie/services/replies/meetingReply.js
// PURPOSE: Answers "Sir Ali ki office hours mein meeting book kar do".
//          Finds the teacher's name in the sentence and suggests his/her NEXT office hour.
//          For a teacher, it tells how many meeting requests are waiting.
// RETURNS: { text, cardType: 'meeting', cardData }

import { findTeacherByName, getMyMeetingsAsTeacher } from '../portalAdapter.js'
import { findNextOfficeHourIndex } from '../officeHourService.js'
import { getNextDateForDay, formatDate } from '../../../shared/utils/dateUtils.js'
import { chooseText } from './replyHelpers.js'

/**
 * For teachers: counts the meeting requests that are still "Pending".
 */
function countPendingMeetings(teacherId) {
  let pendingCount = 0
  for (const meeting of getMyMeetingsAsTeacher(teacherId)) {
    if (meeting.status === 'Pending') {
      pendingCount = pendingCount + 1
    }
  }
  return pendingCount
}

// Reply for "Book a meeting with Sir Ali" - suggests the teacher's next office hour.
export function buildMeetingReply(text, user, language) {
  if (user.role === 'teacher') {
    const pendingCount = countPendingMeetings(user.id)
    return {
      text: chooseText(language,
        'Aap ke paas ' + pendingCount + ' meeting requests pending hain. Portal ke "Meetings" page par accept ya decline karein.',
        'You have ' + pendingCount + ' pending meeting requests. Accept or decline them on the "Meetings" page of the Portal.'),
      cardType: null,
      cardData: null,
    }
  }

  const teacher = findTeacherByName(text)
  if (teacher === null) {
    return {
      text: chooseText(language, 'Kis teacher se meeting karni hai? Neeche teacher chunein.', 'Which teacher do you want to meet? Choose a teacher below.'),
      cardType: 'meeting',
      cardData: { teacherId: '' },
    }
  }

  // The next office hour, e.g. Tuesday 15 Dec 2026, 13:00 - 14:00
  const hour = teacher.officeHours[findNextOfficeHourIndex(teacher.officeHours)]
  const whenText = hour.day + ' ' + formatDate(getNextDateForDay(hour.day)) + ', ' + hour.startTime + ' - ' + hour.endTime
  return {
    text: chooseText(language,
      teacher.name + ' ka agla khali waqt ' + whenText + ' hai (' + teacher.officeRoom + '). Maqsad likh kar "Book Meeting" dabayein.',
      'The next office hour of ' + teacher.name + ' is ' + whenText + ' (' + teacher.officeRoom + '). Write the purpose and press "Book Meeting".'),
    cardType: 'meeting',
    cardData: { teacherId: teacher.id },
  }
}

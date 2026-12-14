// FILE: src/genie/services/replies/timetableReply.js
// PURPOSE: Answers questions like "Aaj meri classes kab hain?" or
//          "Aaj DSA ki lab kis hall mein hai?"
// RETURNS: { text, cardType: 'timetable', cardData }

import { getMyWeekTimetable, getMyCourses } from '../portalAdapter.js'
import { findDayInText, findCourseInText, chooseText } from './replyHelpers.js'

/**
 * Keeps only the slots of one day.
 */
function filterSlotsByDay(slots, dayName) {
  const result = []
  for (const slot of slots) {
    if (slot.day === dayName) {
      result.push(slot)
    }
  }
  return result
}

/**
 * Keeps only the slots of one course.
 */
function filterSlotsByCourse(slots, courseCode) {
  const result = []
  for (const slot of slots) {
    if (slot.courseCode === courseCode) {
      result.push(slot)
    }
  }
  return result
}

/**
 * Makes one short line for a slot, e.g. "Data Structures (Lecture) 08:30 baje Room 102 mein"
 * or in English "Data Structures (Lecture) at 08:30 in Room 102".
 */
function describeSlot(slot, language) {
  const name = slot.courseTitle + ' (' + slot.type + ')'
  return chooseText(language,
    name + ' ' + slot.startTime + ' baje ' + slot.roomName + ' mein',
    name + ' at ' + slot.startTime + ' in ' + slot.roomName)
}

/**
 * Reply when the user asked about ONE course, e.g. "DSA ki lab kahan hai".
 */
function buildCourseReply(course, day, weekSlots, isTeacher, language) {
  const courseSlots = filterSlotsByCourse(weekSlots, course.courseCode)
  const daySlots = filterSlotsByDay(courseSlots, day.dayName)
  if (daySlots.length > 0) {
    return {
      text: chooseText(language,
        day.label + ' (' + day.dayName + ') ' + course.shortName + ' ki class ' + describeSlot(daySlots[0], language) + ' hai.',
        day.englishLabel + ' (' + day.dayName + ') your ' + course.shortName + ' class is ' + describeSlot(daySlots[0], language) + '.'),
      cardType: 'timetable',
      cardData: { title: course.courseTitle + ' - ' + day.dayName, slots: daySlots, isTeacher: isTeacher },
    }
  }
  return {
    text: chooseText(language,
      day.label + ' ' + course.shortName + ' ki koi class nahi hai. Is hafte ki ' + course.shortName + ' classes neeche hain.',
      'There is no ' + course.shortName + ' class ' + day.englishLabel.toLowerCase() + '. Here are this week\'s ' + course.shortName + ' classes.'),
    cardType: 'timetable',
    cardData: { title: course.courseTitle + ' - this week', slots: courseSlots, isTeacher: isTeacher },
  }
}

// Reply for "When are my classes?" or "Where is the DSA lab?"
export function buildTimetableReply(text, user, language) {
  const day = findDayInText(text)
  const weekSlots = getMyWeekTimetable(user)
  const course = findCourseInText(text, getMyCourses(user))
  const isTeacher = user.role === 'teacher'

  // Case 1: the user asked about one course
  if (course !== null) {
    return buildCourseReply(course, day, weekSlots, isTeacher, language)
  }

  // Case 2: all classes of a day
  const daySlots = filterSlotsByDay(weekSlots, day.dayName)
  if (daySlots.length === 0) {
    return {
      text: chooseText(language,
        day.label + ' (' + day.dayName + ') aap ki koi class nahi hai. Aaram karein!',
        'You have no classes ' + day.englishLabel.toLowerCase() + ' (' + day.dayName + '). Enjoy your day!'),
      cardType: null,
      cardData: null,
    }
  }
  return {
    text: chooseText(language,
      day.label + ' (' + day.dayName + ') aap ki ' + daySlots.length + ' classes hain. Pehli class ' + describeSlot(daySlots[0], language) + ' hai.',
      'You have ' + daySlots.length + ' classes ' + day.englishLabel.toLowerCase() + ' (' + day.dayName + '). The first is ' + describeSlot(daySlots[0], language) + '.'),
    cardType: 'timetable',
    cardData: { title: 'Classes - ' + day.dayName, slots: daySlots, isTeacher: isTeacher },
  }
}

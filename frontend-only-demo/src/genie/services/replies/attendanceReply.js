// FILE: src/genie/services/replies/attendanceReply.js
// PURPOSE: Answers "Meri attendance kitni hai?" and gives PROACTIVE advice:
//          how many classes are needed to reach 75%.
// RETURNS: { text, cardType: 'attendance', cardData }

import { getMyAttendance, getMyCourses } from '../portalAdapter.js'
import { findCourseInText, chooseText } from './replyHelpers.js'

/**
 * Reply for ONE course (row = attendance of that course).
 */
function buildOneCourseReply(course, row, language) {
  let advice = chooseText(language, 'Yeh 75% se zyada hai, bohat khoob!', 'This is above 75%, well done!')
  if (row.classesNeeded > 0) {
    advice = chooseText(language,
      '75% tak pohanchne ke liye aap ko agli ' + row.classesNeeded + ' classes lagataar attend karni hongi.',
      'To reach 75%, you must attend the next ' + row.classesNeeded + ' classes without a break.')
  }
  return {
    text: chooseText(language,
      course.shortName + ' mein aap ki attendance ' + row.percentage + '% hai (' + row.attended + '/' + row.total + '). ' + advice,
      'Your attendance in ' + course.shortName + ' is ' + row.percentage + '% (' + row.attended + '/' + row.total + '). ' + advice),
    cardType: 'attendance',
    cardData: { rows: [row] },
  }
}

// Reply for "What is my attendance?" - for one course, or for all courses.
export function buildAttendanceReply(text, user, language) {
  if (user.role !== 'student') {
    return {
      text: chooseText(language, 'Apni classes ki short attendance dekhne ke liye poochein: "Kin students ki attendance kam hai?"', 'To see short attendance in your classes, ask: "Which students have low attendance?"'),
      cardType: null,
      cardData: null,
    }
  }

  const rows = getMyAttendance(user.id)
  const course = findCourseInText(text, getMyCourses(user))

  // Case 1: one course
  if (course !== null) {
    for (const row of rows) {
      if (row.courseCode === course.courseCode) {
        return buildOneCourseReply(course, row, language)
      }
    }
  }

  // Case 2: all courses - warn about the short ones
  const shortRows = []
  for (const row of rows) {
    if (row.classesNeeded > 0) {
      shortRows.push(row)
    }
  }
  if (shortRows.length === 0) {
    return { text: chooseText(language, 'Mashallah! Aap ki attendance har course mein 75% se zyada hai.', 'Great! Your attendance is above 75% in every course.'), cardType: 'attendance', cardData: { rows: rows } }
  }
  const first = shortRows[0]
  return {
    text: chooseText(language,
      'Khabardar! ' + shortRows.length + ' course(s) mein aap ki attendance 75% se kam hai. ' + first.courseTitle + ' mein ' + first.percentage +
        '% hai, is ke liye agli ' + first.classesNeeded + ' classes zaroor attend karein, warna aap final exam nahi de sakenge.',
      'Warning! Your attendance is below 75% in ' + shortRows.length + ' course(s). It is ' + first.percentage + '% in ' + first.courseTitle +
        ', so attend the next ' + first.classesNeeded + ' classes, or you will not be allowed to sit the final exam.'),
    cardType: 'attendance',
    cardData: { rows: rows },
  }
}

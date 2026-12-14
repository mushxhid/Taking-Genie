// FILE: src/genie/services/replies/marksReply.js
// PURPOSE: Answers "Mere DSA ke marks kitne hain?" / "Mid mein kitne number aaye?"
// RETURNS: { text, cardType: 'marks', cardData }

import { getMyMarks, getMyCourses } from '../portalAdapter.js'
import { findCourseInText, chooseText } from './replyHelpers.js'

/**
 * Finds the course in the list with the most marks so far.
 */
function findBestRow(allMarks) {
  let bestRow = allMarks[0]
  for (const row of allMarks) {
    if (row.obtained > bestRow.obtained) {
      bestRow = row
    }
  }
  return bestRow
}

// Reply for "Show my marks" - for one course, or for all courses.
export function buildMarksReply(text, user, language) {
  if (user.role !== 'student') {
    return {
      text: chooseText(language, 'Students ke marks dekhne aur enter karne ke liye Portal ka "Enter Marks" page kholein.', 'To see and enter student marks, open the "Enter Marks" page on the Portal.'),
      cardType: null,
      cardData: null,
    }
  }

  const allMarks = getMyMarks(user.id)
  if (allMarks.length === 0) {
    return { text: chooseText(language, 'Aap ke marks abhi portal par enter nahi hue.', 'Your marks have not been entered on the portal yet.'), cardType: null, cardData: null }
  }
  const course = findCourseInText(text, getMyCourses(user))

  // Case 1: marks of one course
  if (course !== null) {
    for (const row of allMarks) {
      if (row.courseCode === course.courseCode) {
        return {
          text: chooseText(language,
            course.shortName + ' mein aap ke Quiz 1 mein ' + row.quiz1 + '/5, Quiz 2 mein ' + row.quiz2 + '/5 aur Mid mein ' + row.mid + '/30 marks hain. Ab tak total ' + row.obtained + ' marks hain.',
            'In ' + course.shortName + ' you got ' + row.quiz1 + '/5 in Quiz 1, ' + row.quiz2 + '/5 in Quiz 2 and ' + row.mid + '/30 in the Mid. Your total so far is ' + row.obtained + '.'),
          cardType: 'marks',
          cardData: { rows: [row] },
        }
      }
    }
  }

  // Case 2: marks of all courses - also tell the best course
  const bestRow = findBestRow(allMarks)
  return {
    text: chooseText(language,
      'Yeh rahe aap ke Fall 2026 ke marks. Sab se achay marks ' + bestRow.courseTitle + ' mein hain (' + bestRow.obtained + ').',
      'Here are your Fall 2026 marks. Your best course so far is ' + bestRow.courseTitle + ' (' + bestRow.obtained + ').'),
    cardType: 'marks',
    cardData: { rows: allMarks },
  }
}

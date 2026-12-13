// FILE: src/genie/services/replies/resultReply.js
// PURPOSE: Answers "Meri CGPA kitni hai?" / "Pichle semester ka result?"
// RETURNS: { text, cardType: 'result', cardData }

import { getMyResult } from '../portalAdapter.js'
import { chooseText } from './replyHelpers.js'

// Reply for "What is my CGPA?" - CGPA and last semester's GPA.
export function buildResultReply(text, user, language) {
  if (user.role !== 'student') {
    return { text: chooseText(language, 'Result sirf students ke liye hai.', 'Results are only for students.'), cardType: null, cardData: null }
  }

  const result = getMyResult(user.id)
  if (result.cgpa === null) {
    return {
      text: chooseText(language,
        'Aap pehle semester mein hain, is liye abhi koi result nahi aaya. Final exams ke baad result aayega.',
        'You are in your first semester, so there is no result yet. It will come after the final exams.'),
      cardType: null,
      cardData: null,
    }
  }

  const lastSemester = result.semesters[result.semesters.length - 1]
  const cgpa = result.cgpa.toFixed(2)
  const gpa = lastSemester.gpa.toFixed(2)
  return {
    text: chooseText(language,
      'Aap ki CGPA ' + cgpa + ' hai. Pichle semester (Semester ' + lastSemester.semester + ') mein aap ki GPA ' + gpa + ' thi.',
      'Your CGPA is ' + cgpa + '. Your GPA in the last semester (Semester ' + lastSemester.semester + ') was ' + gpa + '.'),
    cardType: 'result',
    cardData: result,
  }
}

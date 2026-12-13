// FILE: src/genie/services/replies/assignmentReply.js
// PURPOSE: Two kinds of questions:
//          1. "Meri kaunsi assignments pending hain?"  -> list
//          2. "Meri English assignment submit kar do"   -> card with upload button
//             (if a course is named, that course's assignment is already selected)
// RETURNS: { text, cardType: 'assignments' or 'submit_assignment', cardData }

import { getMyAssignments, getMyCourses } from '../portalAdapter.js'
import { formatDate } from '../../../shared/utils/dateUtils.js'
import { findCourseInText, chooseText } from './replyHelpers.js'

/**
 * Returns only the pending assignments, the nearest due date first.
 */
function getPendingAssignments(studentId) {
  const pending = []
  for (const assignment of getMyAssignments(studentId)) {
    if (assignment.status === 'Pending') {
      pending.push(assignment)
    }
  }
  pending.sort(function (first, second) {
    if (first.dueDate < second.dueDate) {
      return -1
    }
    return 1
  })
  return pending
}

/**
 * Finds the first pending assignment of one course. Returns it, or null.
 */
function findAssignmentOfCourse(pending, course) {
  for (const assignment of pending) {
    if (assignment.offeringId === course.offeringId) {
      return assignment
    }
  }
  return null
}

// Reply for "Which assignments are pending?" - a list, nearest due date first.
export function buildAssignmentsReply(text, user, language) {
  if (user.role !== 'student') {
    const message = chooseText(language, 'Assignments banane ke liye Portal ka "Assignments" page kholein.', 'To create assignments, open the "Assignments" page on the Portal.')
    return { text: message, cardType: null, cardData: null }
  }
  const pending = getPendingAssignments(user.id)
  if (pending.length === 0) {
    return { text: chooseText(language, 'Aap ki koi assignment pending nahi hai. Shabash!', 'You have no pending assignments. Well done!'), cardType: null, cardData: null }
  }
  const first = pending[0]
  return {
    text: chooseText(language,
      'Aap ki ' + pending.length + ' assignments pending hain. Sab se pehle ' + first.courseTitle + ' ki ' + first.title + ' hai, jis ki last date ' + formatDate(first.dueDate) + ' hai.',
      'You have ' + pending.length + ' pending assignments. The first one is ' + first.title + ' of ' + first.courseTitle + ', due on ' + formatDate(first.dueDate) + '.'),
    cardType: 'assignments',
    cardData: { rows: pending },
  }
}

// Reply for "Submit my assignment" - a card to choose the assignment and the file.
export function buildSubmitAssignmentReply(text, user, language) {
  if (user.role !== 'student') {
    return { text: chooseText(language, 'Assignment sirf students submit kar sakte hain.', 'Only students can submit assignments.'), cardType: null, cardData: null }
  }
  const pending = getPendingAssignments(user.id)
  if (pending.length === 0) {
    return { text: chooseText(language, 'Aap ki koi assignment pending nahi hai jo submit karni ho.', 'You have no pending assignment to submit.'), cardType: null, cardData: null }
  }

  // Did the user name a course? e.g. "submit my English assignment"
  const course = findCourseInText(text, getMyCourses(user))
  let chosen = null
  if (course !== null) {
    chosen = findAssignmentOfCourse(pending, course)
  }

  if (course !== null && chosen === null) {
    return {
      text: chooseText(language,
        course.courseTitle + ' ki koi assignment pending nahi hai. Baaqi pending assignments neeche hain.',
        'There is no pending assignment in ' + course.courseTitle + '. Your other pending assignments are below.'),
      cardType: 'submit_assignment',
      cardData: { rows: pending, selectedId: pending[0].id },
    }
  }
  if (chosen !== null) {
    return {
      text: chooseText(language,
        'Theek hai! ' + chosen.courseTitle + ' ki "' + chosen.title + '" chun li hai. Apni file select karein, main portal par submit kar doon ga.',
        'Sure! I have selected "' + chosen.title + '" of ' + chosen.courseTitle + '. Choose your file and I will submit it on the portal.'),
      cardType: 'submit_assignment',
      cardData: { rows: pending, selectedId: chosen.id },
    }
  }
  return {
    text: chooseText(language,
      'Theek hai! Neeche assignment chunein aur apni file select karein, main portal par submit kar doon ga.',
      'Sure! Choose the assignment and your file below, and I will submit it on the portal.'),
    cardType: 'submit_assignment',
    cardData: { rows: pending, selectedId: pending[0].id },
  }
}

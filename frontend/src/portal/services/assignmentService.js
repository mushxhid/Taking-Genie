// FILE: src/portal/services/assignmentService.js
// PURPOSE: Assignments (made by teachers) and submissions (uploaded by students).
// CALLED BY: assignment pages, Talkly Genie (through portalAdapter)

import { readTable, saveTable, createId } from '../../database/fakeDatabase.js'
import { describeOffering, getOfferingsForClass } from './courseService.js'
import { getStudentById } from './studentService.js'
import { getTodayDate } from '../../shared/utils/dateUtils.js'

/**
 * Returns all assignments of one offering.
 */
export function getAssignmentsForOffering(offeringId) {
  const assignments = readTable('assignments')
  const result = []
  for (const assignment of assignments) {
    if (assignment.offeringId === offeringId) {
      result.push(assignment)
    }
  }
  return result
}

/**
 * Returns the submission of a student for an assignment, or null.
 */
export function findSubmission(assignmentId, studentId) {
  const submissions = readTable('submissions')
  for (const submission of submissions) {
    if (submission.assignmentId === assignmentId && submission.studentId === studentId) {
      return submission
    }
  }
  return null
}

/**
 * Counts how many students submitted an assignment.
 */
export function countSubmissions(assignmentId) {
  const submissions = readTable('submissions')
  let count = 0
  for (const submission of submissions) {
    if (submission.assignmentId === assignmentId) {
      count = count + 1
    }
  }
  return count
}

/**
 * All assignments of a student's class with a status:
 * "Submitted", "Pending" (not submitted, date not passed) or "Missed".
 */
export function getAssignmentsForStudent(studentId) {
  const student = getStudentById(studentId)
  const offerings = getOfferingsForClass(student.semester, student.section)
  const today = getTodayDate()
  const result = []
  for (const offering of offerings) {
    const details = describeOffering(offering.id)
    const assignments = getAssignmentsForOffering(offering.id)
    for (const assignment of assignments) {
      const submission = findSubmission(assignment.id, studentId)
      let status = 'Pending'
      if (submission !== null) {
        status = 'Submitted'
      } else if (assignment.dueDate < today) {
        status = 'Missed'
      }
      result.push({ ...assignment, courseTitle: details.courseTitle, status: status, submission: submission })
    }
  }
  return result
}

/**
 * Saves a student's submission (only the file name, because this is a demo).
 */
export function submitAssignment(assignmentId, studentId, fileName) {
  const submissions = readTable('submissions')
  const submission = {
    id: createId('SB'),
    assignmentId: assignmentId,
    studentId: studentId,
    submittedOn: getTodayDate(),
    fileName: fileName,
  }
  submissions.push(submission)
  saveTable('submissions', submissions)
  return submission
}

/**
 * Teacher creates a new assignment.
 */
export function addAssignment(offeringId, title, description, dueDate) {
  const assignments = readTable('assignments')
  const assignment = {
    id: createId('AG'),
    offeringId: offeringId,
    title: title,
    description: description,
    dueDate: dueDate,
    totalMarks: 5,
  }
  assignments.push(assignment)
  saveTable('assignments', assignments)
  return assignment
}

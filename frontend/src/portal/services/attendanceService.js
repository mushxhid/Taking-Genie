// FILE: src/portal/services/attendanceService.js
// PURPOSE: Student attendance.
//          Each "session" is one lecture on one date. We only store the ABSENT students,
//          so a student is present in a session if his/her id is NOT in absentStudentIds.
// CALLED BY: attendance pages, dashboards, Talkly Genie (through portalAdapter)

import { readTable, saveTable, createId } from '../../database/fakeDatabase.js'
import { getOfferingsForClass, describeOffering } from './courseService.js'
import { getStudentById, getStudentsBySemester } from './studentService.js'

// Minimum attendance needed to sit in the final exam.
export const REQUIRED_PERCENTAGE = 75

/**
 * Returns all sessions (lectures held) of one offering.
 */
export function getSessionsForOffering(offeringId) {
  const sessions = readTable('attendanceSessions')
  const result = []
  for (const session of sessions) {
    if (session.offeringId === offeringId) {
      result.push(session)
    }
  }
  return result
}

/**
 * How many MORE classes must a student attend (without missing any) to reach 75%?
 * Formula: (attended + x) / (total + x) >= 0.75   =>   x >= (0.75 * total - attended) / 0.25
 */
export function calculateClassesNeeded(attended, total) {
  const needed = Math.ceil((0.75 * total - attended) / 0.25)
  if (needed < 0) {
    return 0
  }
  return needed
}

/**
 * Attendance of one student in one offering:
 * { total, attended, absent, percentage, classesNeeded }
 */
export function getStudentAttendanceForOffering(studentId, offeringId) {
  const sessions = getSessionsForOffering(offeringId)
  return calculateAttendance(sessions, studentId)
}

/**
 * Counts attendance of one student from a list of sessions (lectures).
 */
function calculateAttendance(sessions, studentId) {
  let attended = 0
  for (const session of sessions) {
    if (!session.absentStudentIds.includes(studentId)) {
      attended = attended + 1
    }
  }
  const total = sessions.length
  let percentage = 100
  if (total > 0) {
    percentage = Math.round((attended / total) * 100)
  }
  return {
    total: total,
    attended: attended,
    absent: total - attended,
    percentage: percentage,
    classesNeeded: calculateClassesNeeded(attended, total),
  }
}

/**
 * Attendance of one student in ALL courses of his/her class.
 * Returns a list with course details + attendance numbers.
 */
export function getStudentAttendanceSummary(studentId) {
  const student = getStudentById(studentId)
  const offerings = getOfferingsForClass(student.semester, student.section)
  const summary = []
  for (const offering of offerings) {
    const details = describeOffering(offering.id)
    const attendance = getStudentAttendanceForOffering(studentId, offering.id)
    summary.push({ ...details, ...attendance })
  }
  return summary
}

/**
 * Average attendance percentage of a student in all courses.
 */
export function getAverageAttendance(studentId) {
  const summary = getStudentAttendanceSummary(studentId)
  let totalPercentage = 0
  for (const row of summary) {
    totalPercentage = totalPercentage + row.percentage
  }
  return Math.round(totalPercentage / summary.length)
}

/**
 * Students of an offering whose attendance is below 75%.
 */
export function getShortAttendanceStudents(offeringId) {
  const details = describeOffering(offeringId)
  const students = getStudentsBySemester(details.semester)
  // Read the sessions only once, then count for every student.
  const sessions = getSessionsForOffering(offeringId)
  const result = []
  for (const student of students) {
    const attendance = calculateAttendance(sessions, student.id)
    if (attendance.percentage < REQUIRED_PERCENTAGE) {
      result.push({ ...attendance, studentId: student.id, studentName: student.name, regNo: student.regNo, courseTitle: details.courseTitle })
    }
  }
  return result
}

/**
 * Finds the session of an offering on a date (or null if attendance is not marked yet).
 */
export function findSession(offeringId, dateText) {
  const sessions = getSessionsForOffering(offeringId)
  for (const session of sessions) {
    if (session.date === dateText) {
      return session
    }
  }
  return null
}

/**
 * Saves attendance of one lecture. If it was already marked on that date, it is updated.
 */
export function saveAttendance(offeringId, dateText, startTime, absentStudentIds) {
  const sessions = readTable('attendanceSessions')
  let alreadyMarked = false
  for (const session of sessions) {
    if (session.offeringId === offeringId && session.date === dateText) {
      session.absentStudentIds = absentStudentIds
      alreadyMarked = true
    }
  }
  if (!alreadyMarked) {
    sessions.push({
      id: createId('AS'),
      offeringId: offeringId,
      date: dateText,
      startTime: startTime,
      absentStudentIds: absentStudentIds,
    })
  }
  saveTable('attendanceSessions', sessions)
}

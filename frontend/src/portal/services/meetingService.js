// FILE: src/portal/services/meetingService.js
// PURPOSE: Meetings that students book in a teacher's office hours.
// CALLED BY: Teacher Meetings page, Talkly Genie meeting card (through portalAdapter)

import { readTable, saveTable, createId } from '../../database/fakeDatabase.js'

/**
 * Returns the meetings of one teacher, newest date first.
 */
export function getMeetingsForTeacher(teacherId) {
  const meetings = readTable('meetings')
  const result = []
  for (const meeting of meetings) {
    if (meeting.teacherId === teacherId) {
      result.push(meeting)
    }
  }
  result.sort(function (first, second) {
    if (first.date > second.date) {
      return -1
    }
    return 1
  })
  return result
}

/**
 * Returns the meetings booked by one student.
 */
export function getMeetingsForStudent(studentId) {
  const meetings = readTable('meetings')
  const result = []
  for (const meeting of meetings) {
    if (meeting.studentId === studentId) {
      result.push(meeting)
    }
  }
  return result
}

/**
 * Books a new meeting (status starts as "Pending" until the teacher accepts it).
 */
export function addMeeting(teacherId, studentId, studentName, dateText, startTime, purpose) {
  const meetings = readTable('meetings')
  const meeting = {
    id: createId('MT'),
    teacherId: teacherId,
    studentId: studentId,
    studentName: studentName,
    date: dateText,
    startTime: startTime,
    purpose: purpose,
    status: 'Pending',
  }
  meetings.push(meeting)
  saveTable('meetings', meetings)
  return meeting
}

/**
 * Teacher accepts or declines a meeting.
 */
export function updateMeetingStatus(meetingId, newStatus) {
  const meetings = readTable('meetings')
  for (const meeting of meetings) {
    if (meeting.id === meetingId) {
      meeting.status = newStatus
    }
  }
  saveTable('meetings', meetings)
}

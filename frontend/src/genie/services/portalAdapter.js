// FILE: src/genie/services/portalAdapter.js
// PURPOSE: The ONLY door between Talkly Genie and the Campus Portal (CRM).
//          Genie never reads the portal's data directly; it always asks this file.
// WHY:     Today this file calls the mock portal's services. Tomorrow, to connect a
//          REAL university CRM, we only change the code inside this file
//          (e.g. call the university's API). Nothing else in Genie changes.
// CALLED BY: genie/services/replies/*, alertService, QuizGenerator page

import { getStudentById, getClassName } from '../../portal/services/studentService.js'
import { getAllTeachers, getTeacherById, findTeacherInText } from '../../portal/services/teacherService.js'
import { getOfferingsForClass, getOfferingsForTeacher, describeOffering } from '../../portal/services/courseService.js'
import { getTimetableForClass, getTimetableForTeacher, filterSlotsByDay, TIME_SLOTS } from '../../portal/services/timetableService.js'
import { getStudentAttendanceSummary, getShortAttendanceStudents } from '../../portal/services/attendanceService.js'
import { getMarksForStudent, getTranscript, getCgpa } from '../../portal/services/marksService.js'
import { getAssignmentsForStudent, submitAssignment } from '../../portal/services/assignmentService.js'
import { getFeeForStudent, calculateLateFee } from '../../portal/services/feeService.js'
import { getFreeRooms, addBooking } from '../../portal/services/roomService.js'
import { addMeeting, getMeetingsForTeacher } from '../../portal/services/meetingService.js'
import { getAllNotices } from '../../portal/services/noticeService.js'
import { publishQuiz, getQuizzesForStudent, getAttempt } from '../../portal/services/quizService.js'

// ---------- People ----------
export function getStudentProfile(studentId) {
  const student = getStudentById(studentId)
  return { ...student, className: getClassName(student.semester, student.section) }
}

// One teacher's full record (name, office hours, room...).
export function getTeacherProfile(teacherId) {
  return getTeacherById(teacherId)
}

// List of all teachers (used in the meeting card dropdown).
export function getTeacherList() {
  return getAllTeachers()
}

// Finds a teacher whose name is in the sentence, e.g. "Sir Ali se meeting". Returns null if none.
export function findTeacherByName(text) {
  return findTeacherInText(text)
}

// ---------- Courses & timetable ----------
/** Courses of the user: a student's class courses, or a teacher's own courses. */
export function getMyCourses(user) {
  let offerings = []
  if (user.role === 'teacher') {
    offerings = getOfferingsForTeacher(user.id)
  } else {
    const student = getStudentById(user.id)
    offerings = getOfferingsForClass(student.semester, student.section)
  }
  const courses = []
  for (const offering of offerings) {
    courses.push(describeOffering(offering.id))
  }
  return courses
}

/** The full week timetable of the user. */
export function getMyWeekTimetable(user) {
  if (user.role === 'teacher') {
    return getTimetableForTeacher(user.id)
  }
  const student = getStudentById(user.id)
  return getTimetableForClass(student.semester, student.section)
}

/** The user's classes on one day, e.g. "Monday". */
export function getMyClassesOnDay(user, dayName) {
  return filterSlotsByDay(getMyWeekTimetable(user), dayName)
}

// The 4 lecture times of a day (08:30, 10:00, 11:30, 13:30).
export function getTimeSlots() {
  return TIME_SLOTS
}

// ---------- Attendance, marks, results ----------
export function getMyAttendance(studentId) {
  return getStudentAttendanceSummary(studentId)
}

// Marks of this semester in every course of the student.
export function getMyMarks(studentId) {
  return getMarksForStudent(studentId)
}

// CGPA + the GPA of every past semester of the student.
export function getMyResult(studentId) {
  return { cgpa: getCgpa(studentId), semesters: getTranscript(studentId) }
}

/** Students below 75% in all courses of a teacher. */
export function getLowAttendanceForTeacher(teacherId) {
  const rows = []
  for (const offering of getOfferingsForTeacher(teacherId)) {
    for (const row of getShortAttendanceStudents(offering.id)) {
      rows.push(row)
    }
  }
  return rows
}

// ---------- Assignments, quizzes ----------
export function getMyAssignments(studentId) {
  return getAssignmentsForStudent(studentId)
}

// Saves a student's assignment file on the portal.
export function submitMyAssignment(assignmentId, studentId, fileName) {
  return submitAssignment(assignmentId, studentId, fileName)
}

// Quizzes of the student's courses, each with "attempted" true or false.
export function getMyQuizzes(studentId) {
  const quizzes = getQuizzesForStudent(studentId)
  const result = []
  for (const quiz of quizzes) {
    result.push({ ...quiz, attempted: getAttempt(quiz.id, studentId) !== null })
  }
  return result
}

// Saves a quiz on the portal and marks it as "made with Talkly Genie".
export function publishQuizToPortal(offeringId, teacherId, title, topic, questions) {
  return publishQuiz(offeringId, teacherId, title, topic, questions, 'Talkly Genie')
}

// ---------- Fee ----------
export function getMyFee(studentId) {
  const fee = getFeeForStudent(studentId)
  if (fee === null) {
    return null
  }
  return { ...fee, lateFee: calculateLateFee(fee) }
}

// ---------- Rooms & meetings ----------
export function findFreeRooms(dateText, startTime) {
  return getFreeRooms(dateText, startTime)
}

// Books a room on the portal for one time slot of one date.
export function bookRoom(user, roomId, dateText, timeSlot, purpose) {
  return addBooking({
    roomId: roomId,
    date: dateText,
    startTime: timeSlot.startTime,
    endTime: timeSlot.endTime,
    purpose: purpose + ' (booked via Talkly Genie)',
    bookedBy: user.id,
    bookedByName: user.name,
  })
}

// Sends a meeting request from a student to a teacher.
export function bookMeeting(teacherId, user, dateText, startTime, purpose) {
  return addMeeting(teacherId, user.id, user.name, dateText, startTime, purpose)
}

// All meeting requests that students sent to this teacher.
export function getMyMeetingsAsTeacher(teacherId) {
  return getMeetingsForTeacher(teacherId)
}

// ---------- Notices ----------
export function getLatestNotices(count) {
  return getAllNotices().slice(0, count)
}

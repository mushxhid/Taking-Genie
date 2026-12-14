// FILE: src/genie/services/alertService.js
// PURPOSE: PROACTIVE ACADEMIC INTERVENTION (Key Feature 1 of the proposal).
//          Instead of waiting for a question, Genie checks the user's data and
//          warns about problems: short attendance, due assignments, unpaid fee,
//          classes today, students at risk (for teachers).
// Each alert: { level: 'danger' | 'warning' | 'info', icon, title, message, link }
// CALLED BY: AlertsPage, GenieSidebar (count)

import {
  getMyAttendance, getMyAssignments, getMyFee, getMyQuizzes,
  getMyClassesOnDay, getLowAttendanceForTeacher, getMyMeetingsAsTeacher,
} from './portalAdapter.js'
import { getTodayDate, getDayName, addDays, formatDate } from '../../shared/utils/dateUtils.js'

/**
 * Alert about today's classes (for students and teachers).
 */
function makeTodayClassesAlert(user) {
  const todaySlots = getMyClassesOnDay(user, getDayName(getTodayDate()))
  if (todaySlots.length === 0) {
    return null
  }
  const first = todaySlots[0]
  return {
    level: 'info', icon: 'bi-clock',
    title: 'You have ' + todaySlots.length + ' classes today',
    message: 'First class: ' + first.courseTitle + ' at ' + first.startTime + ' in ' + first.roomName + '.',
    link: null,
  }
}

// Checks a student's attendance, assignments, fee and classes, and returns a list of alerts.
function getStudentAlerts(user) {
  const alerts = []
  const today = getTodayDate()
  const nextWeek = addDays(today, 7)

  for (const row of getMyAttendance(user.id)) {
    if (row.classesNeeded > 0) {
      alerts.push({
        level: 'danger', icon: 'bi-exclamation-triangle',
        title: row.courseTitle + ': attendance ' + row.percentage + '%',
        message: 'Attend the next ' + row.classesNeeded + ' classes without a break to reach 75%, or you cannot sit the final exam.',
        link: '/portal/student/attendance',
      })
    }
  }

  for (const assignment of getMyAssignments(user.id)) {
    if (assignment.status === 'Pending' && assignment.dueDate <= nextWeek) {
      alerts.push({
        level: 'warning', icon: 'bi-file-earmark-text',
        title: assignment.courseTitle + ' - ' + assignment.title,
        message: 'Last date is ' + formatDate(assignment.dueDate) + '. It is not submitted yet.',
        link: '/portal/student/assignments',
      })
    }
  }

  const fee = getMyFee(user.id)
  if (fee !== null && fee.status === 'Unpaid') {
    alerts.push({
      level: 'danger', icon: 'bi-cash-stack',
      title: 'Fee not paid',
      message: 'Late fee is now Rs. ' + fee.lateFee.toLocaleString() + '. You will not get your admit card without paying the fee.',
      link: '/portal/student/fees',
    })
  }

  for (const quiz of getMyQuizzes(user.id)) {
    if (!quiz.attempted) {
      alerts.push({
        level: 'info', icon: 'bi-patch-question',
        title: 'New quiz: ' + quiz.title,
        message: 'A quiz for ' + quiz.courseTitle + ' is available on the portal.',
        link: '/portal/student/quizzes/' + quiz.id,
      })
    }
  }
  return alerts
}

// Checks a teacher's courses and meetings, and returns a list of alerts.
function getTeacherAlerts(user) {
  const alerts = []
  const lowRows = getLowAttendanceForTeacher(user.id)
  if (lowRows.length > 0) {
    alerts.push({
      level: 'warning', icon: 'bi-people',
      title: lowRows.length + ' students are below 75% attendance',
      message: 'Warn these students or call them for counselling.',
      link: '/portal/teacher',
    })
  }
  let pending = 0
  for (const meeting of getMyMeetingsAsTeacher(user.id)) {
    if (meeting.status === 'Pending') {
      pending = pending + 1
    }
  }
  if (pending > 0) {
    alerts.push({
      level: 'warning', icon: 'bi-calendar-event',
      title: pending + ' meeting requests pending',
      message: 'Students have asked for meetings in your office hours.',
      link: '/portal/teacher/meetings',
    })
  }
  return alerts
}

/**
 * Returns all alerts for the logged in user. Most serious first.
 */
export function getAlerts(user) {
  let alerts = []
  if (user.role === 'student') {
    alerts = getStudentAlerts(user)
  } else {
    alerts = getTeacherAlerts(user)
  }
  const todayAlert = makeTodayClassesAlert(user)
  if (todayAlert !== null) {
    alerts.push(todayAlert)
  }
  return alerts
}

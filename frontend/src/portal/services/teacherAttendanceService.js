// FILE: src/portal/services/teacherAttendanceService.js
// PURPOSE: Daily attendance of teachers (Present / Late / Leave / Absent),
//          marked by the admin office.
// CALLED BY: Teacher Attendance page, Admin Dashboard

import { readTable, saveTable } from '../../database/fakeDatabase.js'
import { getAllTeachers } from './teacherService.js'

export const TEACHER_STATUSES = ['Present', 'Late', 'Leave', 'Absent']

/**
 * Attendance of all teachers on one date.
 * Returns one row per teacher. If not marked yet, status is "Not Marked".
 */
export function getTeacherAttendanceByDate(dateText) {
  const records = readTable('teacherAttendance')
  const teachers = getAllTeachers()
  const result = []
  for (const teacher of teachers) {
    let row = { teacherId: teacher.id, teacherName: teacher.name, designation: teacher.designation, date: dateText, status: 'Not Marked', checkIn: '' }
    for (const record of records) {
      if (record.teacherId === teacher.id && record.date === dateText) {
        row.status = record.status
        row.checkIn = record.checkIn
      }
    }
    result.push(row)
  }
  return result
}

/**
 * Saves (or changes) the status of one teacher on one date.
 */
export function setTeacherAttendance(teacherId, dateText, status, checkIn) {
  const records = readTable('teacherAttendance')
  let found = false
  for (const record of records) {
    if (record.teacherId === teacherId && record.date === dateText) {
      record.status = status
      record.checkIn = checkIn
      found = true
    }
  }
  if (!found) {
    records.push({ teacherId: teacherId, date: dateText, status: status, checkIn: checkIn })
  }
  saveTable('teacherAttendance', records)
}

/**
 * Monthly summary: for each teacher, how many days Present, Late, Leave, Absent.
 * month = "YYYY-MM", e.g. "2026-11"
 */
export function getMonthlySummary(month) {
  const records = readTable('teacherAttendance')
  const teachers = getAllTeachers()
  const result = []
  for (const teacher of teachers) {
    const row = { teacherId: teacher.id, teacherName: teacher.name, Present: 0, Late: 0, Leave: 0, Absent: 0 }
    for (const record of records) {
      if (record.teacherId === teacher.id && record.date.startsWith(month)) {
        row[record.status] = row[record.status] + 1
      }
    }
    const workingDays = row.Present + row.Late + row.Leave + row.Absent
    row.percentage = 0
    if (workingDays > 0) {
      row.percentage = Math.round(((row.Present + row.Late) / workingDays) * 100)
    }
    result.push(row)
  }
  return result
}

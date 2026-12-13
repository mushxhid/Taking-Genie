// FILE: src/database/fakeDatabase.js
// PURPOSE: A very small "fake database" for the frontend demo.
//          - Starting data comes from the JSON files in src/data (sample data).
//          - When something changes (new booking, marks, attendance), the table is
//            saved in the browser's localStorage, so the change stays after refresh.
// LATER:   When the backend is ready, the service files will call the backend API
//          instead of this file. No page needs to change.
// CALLED BY: every file in portal/services

import admins from '../data/admins.json'
import students from '../data/students.json'
import teachers from '../data/teachers.json'
import courses from '../data/courses.json'
import offerings from '../data/offerings.json'
import rooms from '../data/rooms.json'
import timetable from '../data/timetable.json'
import attendanceSessions from '../data/attendanceSessions.json'
import teacherAttendance from '../data/teacherAttendance.json'
import marks from '../data/marks.json'
import pastResults from '../data/pastResults.json'
import assignments from '../data/assignments.json'
import submissions from '../data/submissions.json'
import quizzes from '../data/quizzes.json'
import fees from '../data/fees.json'
import bookings from '../data/bookings.json'
import meetings from '../data/meetings.json'
import notices from '../data/notices.json'
import documents from '../data/documents.json'

// All starting tables in one object. The key is the table name.
const startingData = {
  admins: admins,
  students: students,
  teachers: teachers,
  courses: courses,
  offerings: offerings,
  rooms: rooms,
  timetable: timetable,
  attendanceSessions: attendanceSessions,
  teacherAttendance: teacherAttendance,
  marks: marks,
  pastResults: pastResults,
  assignments: assignments,
  submissions: submissions,
  quizzes: quizzes,
  quizAttempts: [],
  fees: fees,
  bookings: bookings,
  meetings: meetings,
  notices: notices,
  documents: documents,
}

// Every saved table gets this prefix in localStorage, e.g. "db_students".
const STORAGE_PREFIX = 'db_'

/**
 * Returns all rows of a table (as an array).
 * If the table was changed before, the saved copy is returned.
 */
export function readTable(tableName) {
  const savedText = localStorage.getItem(STORAGE_PREFIX + tableName)
  if (savedText !== null) {
    return JSON.parse(savedText)
  }
  // Return a COPY of the starting data, so the original sample data never changes.
  return JSON.parse(JSON.stringify(startingData[tableName]))
}

/**
 * Saves all rows of a table. Call this after adding or changing a row.
 */
export function saveTable(tableName, rows) {
  localStorage.setItem(STORAGE_PREFIX + tableName, JSON.stringify(rows))
}

/**
 * Removes every saved change, so the app goes back to the original sample data.
 */
export function resetDatabase() {
  for (const tableName in startingData) {
    localStorage.removeItem(STORAGE_PREFIX + tableName)
  }
}

/**
 * Makes a new unique id like "BK1734001234567".
 */
export function createId(prefix) {
  return prefix + Date.now()
}

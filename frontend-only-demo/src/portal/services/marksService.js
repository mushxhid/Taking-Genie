// FILE: src/portal/services/marksService.js
// PURPOSE: Marks of the current semester, past results (transcript), GPA and CGPA.
//          Marks distribution: Quiz 1 (5) + Quiz 2 (5) + Assignment 1 (5) + Assignment 2 (5)
//          = Sessional 20, Mid 30, Final 50. Total = 100.
// CALLED BY: Results page, Enter Marks page, Talkly Genie (through portalAdapter)

import { readTable, saveTable } from '../../database/fakeDatabase.js'
import { describeOffering, getCourseByCode } from './courseService.js'

/**
 * Adds up the marks that are entered so far (empty marks count as 0).
 */
export function calculateObtainedMarks(markRow) {
  const parts = [markRow.quiz1, markRow.quiz2, markRow.assignment1, markRow.assignment2, markRow.mid, markRow.final]
  let total = 0
  for (const value of parts) {
    if (value !== null && value !== '') {
      total = total + Number(value)
    }
  }
  return Math.round(total * 10) / 10
}

/**
 * Current semester marks of one student, with course details.
 */
export function getMarksForStudent(studentId) {
  const marks = readTable('marks')
  const result = []
  for (const row of marks) {
    if (row.studentId === studentId) {
      const details = describeOffering(row.offeringId)
      result.push({ ...details, ...row, obtained: calculateObtainedMarks(row) })
    }
  }
  return result
}

/**
 * Marks of all students of one offering (for the teacher's marks sheet).
 */
export function getMarksForOffering(offeringId) {
  const marks = readTable('marks')
  const result = []
  for (const row of marks) {
    if (row.offeringId === offeringId) {
      result.push(row)
    }
  }
  return result
}

/**
 * Saves the edited marks of an offering.
 * changedRows = the rows from the marks sheet (same studentId + offeringId).
 */
export function saveMarksForOffering(changedRows) {
  const marks = readTable('marks')
  for (const savedRow of marks) {
    for (const changedRow of changedRows) {
      if (savedRow.studentId === changedRow.studentId && savedRow.offeringId === changedRow.offeringId) {
        savedRow.quiz1 = changedRow.quiz1
        savedRow.quiz2 = changedRow.quiz2
        savedRow.assignment1 = changedRow.assignment1
        savedRow.assignment2 = changedRow.assignment2
        savedRow.mid = changedRow.mid
        savedRow.final = changedRow.final
      }
    }
  }
  saveTable('marks', marks)
}

/**
 * GPA = sum(grade points x credit hours) / sum(credit hours)
 * results = list of rows that have gradePoints and creditHours.
 */
export function calculateGpa(results) {
  let totalPoints = 0
  let totalCredits = 0
  for (const row of results) {
    totalPoints = totalPoints + row.gradePoints * row.creditHours
    totalCredits = totalCredits + row.creditHours
  }
  if (totalCredits === 0) {
    return 0
  }
  return Math.round((totalPoints / totalCredits) * 100) / 100
}

/**
 * Transcript of a student: list of semesters, each with its courses and GPA.
 * Returns [{ semester, courses: [...], gpa }]
 */
export function getTranscript(studentId) {
  const pastResults = readTable('pastResults')
  const semesters = []
  for (let semester = 1; semester <= 8; semester++) {
    const courses = []
    for (const row of pastResults) {
      if (row.studentId === studentId && row.semester === semester) {
        const course = getCourseByCode(row.courseCode)
        courses.push({ ...row, courseTitle: course.title, creditHours: course.creditHours })
      }
    }
    if (courses.length > 0) {
      semesters.push({ semester: semester, courses: courses, gpa: calculateGpa(courses) })
    }
  }
  return semesters
}

/**
 * CGPA of a student (all completed semesters together).
 * Returns null for 1st semester students (no result yet).
 */
export function getCgpa(studentId) {
  const transcript = getTranscript(studentId)
  const allCourses = []
  for (const semester of transcript) {
    for (const course of semester.courses) {
      allCourses.push(course)
    }
  }
  if (allCourses.length === 0) {
    return null
  }
  return calculateGpa(allCourses)
}

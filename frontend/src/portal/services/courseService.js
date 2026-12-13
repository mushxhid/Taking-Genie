// FILE: src/portal/services/courseService.js
// PURPOSE: Courses (the full BSIT course list) and offerings.
//          An "offering" = one course taught to one class this semester by one teacher.
// CALLED BY: almost every page that shows a course name

import { readTable } from '../../database/fakeDatabase.js'
import { getTeacherById } from './teacherService.js'
import { getClassName } from './studentService.js'

/**
 * Returns all courses of the program (all 8 semesters).
 */
export function getAllCourses() {
  return readTable('courses')
}

/**
 * Returns one course by its code (e.g. "IT-201"), or null.
 */
export function getCourseByCode(courseCode) {
  const courses = readTable('courses')
  for (const course of courses) {
    if (course.code === courseCode) {
      return course
    }
  }
  return null
}

/**
 * Returns all offerings of the current semester.
 */
export function getAllOfferings() {
  return readTable('offerings')
}

/**
 * Returns one offering by id, or null.
 */
export function getOfferingById(offeringId) {
  const offerings = readTable('offerings')
  for (const offering of offerings) {
    if (offering.id === offeringId) {
      return offering
    }
  }
  return null
}

/**
 * Returns the offerings of one class (semester + section).
 */
export function getOfferingsForClass(semester, section) {
  const offerings = readTable('offerings')
  const result = []
  for (const offering of offerings) {
    if (offering.semester === semester && offering.section === section) {
      result.push(offering)
    }
  }
  return result
}

/**
 * Returns the offerings taught by one teacher.
 */
export function getOfferingsForTeacher(teacherId) {
  const offerings = readTable('offerings')
  const result = []
  for (const offering of offerings) {
    if (offering.teacherId === teacherId) {
      result.push(offering)
    }
  }
  return result
}

/**
 * Returns the offering of a course for this semester (or null if it is not running).
 */
export function getOfferingForCourse(courseCode) {
  const offerings = readTable('offerings')
  for (const offering of offerings) {
    if (offering.courseCode === courseCode) {
      return offering
    }
  }
  return null
}

/**
 * Collects all readable details of an offering in one object,
 * so pages can easily show course title, teacher name and class name.
 */
export function describeOffering(offeringId) {
  const offering = getOfferingById(offeringId)
  const course = getCourseByCode(offering.courseCode)
  const teacher = getTeacherById(offering.teacherId)
  return {
    offeringId: offering.id,
    courseCode: course.code,
    courseTitle: course.title,
    shortName: course.shortName,
    creditHours: course.creditHours,
    teacherId: teacher.id,
    teacherName: teacher.name,
    semester: offering.semester,
    section: offering.section,
    className: getClassName(offering.semester, offering.section),
  }
}

// FILE: src/portal/services/studentService.js
// PURPOSE: Everything about students: list, find one, add a new student.
// CALLED BY: admin pages, student pages, Talkly Genie (through portalAdapter)

import { readTable, saveTable, createId } from '../../database/fakeDatabase.js'

/**
 * Returns all students.
 */
export function getAllStudents() {
  return readTable('students')
}

/**
 * Returns one student by id, or null.
 */
export function getStudentById(studentId) {
  const students = readTable('students')
  for (const student of students) {
    if (student.id === studentId) {
      return student
    }
  }
  return null
}

/**
 * Returns all students of one semester (e.g. 3).
 */
export function getStudentsBySemester(semester) {
  const students = readTable('students')
  const result = []
  for (const student of students) {
    if (student.semester === semester) {
      result.push(student)
    }
  }
  return result
}

/**
 * Returns the class name of a student, e.g. "BSIT-3A".
 */
export function getClassName(semester, section) {
  return 'BSIT-' + semester + section
}

/**
 * Adds a new student and returns it.
 */
export function addStudent(newStudent) {
  const students = readTable('students')
  const student = {
    id: createId('S'),
    regNo: newStudent.regNo,
    name: newStudent.name,
    fatherName: newStudent.fatherName,
    gender: newStudent.gender,
    program: 'BS Information Technology',
    semester: Number(newStudent.semester),
    section: 'A',
    batch: newStudent.regNo.substring(0, 4),
    email: newStudent.regNo.toLowerCase() + '@student.campus.demo',
    phone: newStudent.phone,
    address: newStudent.address,
    admissionDate: newStudent.admissionDate,
    status: 'Active',
    password: 'student123',
  }
  students.push(student)
  saveTable('students', students)
  return student
}

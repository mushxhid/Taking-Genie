// FILE: src/portal/services/teacherService.js
// PURPOSE: Everything about teachers: list, find by id, find by name.
// CALLED BY: admin pages, teacher pages, Talkly Genie (through portalAdapter)

import { readTable } from '../../database/fakeDatabase.js'

/**
 * Returns all teachers.
 */
export function getAllTeachers() {
  return readTable('teachers')
}

/**
 * Returns one teacher by id, or null.
 */
export function getTeacherById(teacherId) {
  const teachers = readTable('teachers')
  for (const teacher of teachers) {
    if (teacher.id === teacherId) {
      return teacher
    }
  }
  return null
}

/**
 * Looks for a teacher whose first or last name is written in the text.
 * Example: "Sir Ali se meeting" -> finds "Mr. Ali Raza".
 * Returns the teacher, or null if no name matches.
 */
export function findTeacherInText(text) {
  const words = text.toLowerCase().split(' ')
  const teachers = readTable('teachers')
  for (const teacher of teachers) {
    // "Mr. Ali Raza" -> ["mr.", "ali", "raza"] -> we check "ali" and "raza"
    const nameParts = teacher.name.toLowerCase().split(' ')
    for (let i = 1; i < nameParts.length; i++) {
      if (words.includes(nameParts[i])) {
        return teacher
      }
    }
  }
  return null
}

// FILE: src/shared/services/authService.js
// PURPOSE: Login and logout for all users (admin, teacher, student).
//          Both systems (Campus Portal and Talkly Genie) use the SAME accounts,
//          just like a real university "single sign-on".
// CALLED BY: LoginForm, layouts, RequireLogin

import { readTable } from '../../database/fakeDatabase.js'

const CURRENT_USER_KEY = 'currentUser'

/**
 * Checks the username and password for the selected role.
 *  - student: username = Registration No (e.g. 2023-FLC-01)
 *  - teacher / admin: username = email
 * Returns the logged in user, or null if the details are wrong.
 */
export function login(role, username, password) {
  const cleanUsername = username.trim().toLowerCase()
  let foundPerson = null

  if (role === 'student') {
    const students = readTable('students')
    for (const student of students) {
      if (student.regNo.toLowerCase() === cleanUsername && student.password === password) {
        foundPerson = student
      }
    }
  }

  if (role === 'teacher') {
    const teachers = readTable('teachers')
    for (const teacher of teachers) {
      if (teacher.email.toLowerCase() === cleanUsername && teacher.password === password) {
        foundPerson = teacher
      }
    }
  }

  if (role === 'admin') {
    const admins = readTable('admins')
    for (const admin of admins) {
      if (admin.email.toLowerCase() === cleanUsername && admin.password === password) {
        foundPerson = admin
      }
    }
  }

  if (foundPerson === null) {
    return null
  }

  // We only keep the basic details of the user (never the password).
  const user = { id: foundPerson.id, name: foundPerson.name, role: role }
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
  return user
}

/**
 * Returns the logged in user ({ id, name, role }) or null.
 */
export function getCurrentUser() {
  const savedText = localStorage.getItem(CURRENT_USER_KEY)
  if (savedText === null) {
    return null
  }
  return JSON.parse(savedText)
}

/**
 * Logs the user out.
 */
export function logout() {
  localStorage.removeItem(CURRENT_USER_KEY)
}

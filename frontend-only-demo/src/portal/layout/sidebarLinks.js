// FILE: src/portal/layout/sidebarLinks.js
// PURPOSE: The menu links of the Portal sidebar, separately for each role.
// USED IN: PortalSidebar.jsx

export const ADMIN_LINKS = [
  { path: '/portal/admin', label: 'Dashboard', icon: 'bi-speedometer2' },
  { path: '/portal/admin/students', label: 'Students', icon: 'bi-people' },
  { path: '/portal/admin/teachers', label: 'Teachers', icon: 'bi-person-badge' },
  { path: '/portal/admin/courses', label: 'Courses', icon: 'bi-journal-bookmark' },
  { path: '/portal/admin/timetable', label: 'Timetable', icon: 'bi-calendar-week' },
  { path: '/portal/admin/teacher-attendance', label: 'Teacher Attendance', icon: 'bi-person-check' },
  { path: '/portal/admin/rooms', label: 'Rooms & Bookings', icon: 'bi-door-open' },
  { path: '/portal/admin/fees', label: 'Fees', icon: 'bi-cash-stack' },
  { path: '/portal/admin/notices', label: 'Notices', icon: 'bi-megaphone' },
]

export const TEACHER_LINKS = [
  { path: '/portal/teacher', label: 'Dashboard', icon: 'bi-speedometer2' },
  { path: '/portal/teacher/timetable', label: 'My Timetable', icon: 'bi-calendar-week' },
  { path: '/portal/teacher/attendance', label: 'Mark Attendance', icon: 'bi-check2-square' },
  { path: '/portal/teacher/marks', label: 'Enter Marks', icon: 'bi-pencil-square' },
  { path: '/portal/teacher/assignments', label: 'Assignments', icon: 'bi-file-earmark-text' },
  { path: '/portal/teacher/quizzes', label: 'Quizzes', icon: 'bi-patch-question' },
  { path: '/portal/teacher/meetings', label: 'Meetings', icon: 'bi-people' },
]

export const STUDENT_LINKS = [
  { path: '/portal/student', label: 'Dashboard', icon: 'bi-speedometer2' },
  { path: '/portal/student/courses', label: 'My Courses', icon: 'bi-journal-bookmark' },
  { path: '/portal/student/timetable', label: 'Timetable', icon: 'bi-calendar-week' },
  { path: '/portal/student/attendance', label: 'Attendance', icon: 'bi-check2-square' },
  { path: '/portal/student/results', label: 'Marks & Results', icon: 'bi-award' },
  { path: '/portal/student/assignments', label: 'Assignments', icon: 'bi-file-earmark-text' },
  { path: '/portal/student/quizzes', label: 'Quizzes', icon: 'bi-patch-question' },
  { path: '/portal/student/fees', label: 'Fee Voucher', icon: 'bi-cash-stack' },
]

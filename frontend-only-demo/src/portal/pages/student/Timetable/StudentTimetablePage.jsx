// FILE: src/portal/pages/student/Timetable/StudentTimetablePage.jsx
// PURPOSE: Weekly timetable of the student's class.

import PageHeader from '../../../../shared/components/PageHeader.jsx'
import TimetableGrid from '../../../components/TimetableGrid.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getStudentById, getClassName } from '../../../services/studentService.js'
import { getTimetableForClass } from '../../../services/timetableService.js'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function StudentTimetablePage() {
  const student = getStudentById(getCurrentUser().id)
  const slots = getTimetableForClass(student.semester, student.section)

  return (
    <div>
      <PageHeader icon="bi-calendar-week" title="Timetable" subtitle={getClassName(student.semester, student.section) + ' - Fall 2026'} />
      <div className="content-card">
        <TimetableGrid slots={slots} showTeacher={true} />
      </div>
    </div>
  )
}

export default StudentTimetablePage

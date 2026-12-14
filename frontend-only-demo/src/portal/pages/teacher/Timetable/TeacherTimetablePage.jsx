// FILE: src/portal/pages/teacher/Timetable/TeacherTimetablePage.jsx
// PURPOSE: Weekly timetable of the logged in teacher.

import PageHeader from '../../../../shared/components/PageHeader.jsx'
import TimetableGrid from '../../../components/TimetableGrid.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getTimetableForTeacher } from '../../../services/timetableService.js'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function TeacherTimetablePage() {
  const user = getCurrentUser()
  const slots = getTimetableForTeacher(user.id)

  return (
    <div>
      <PageHeader icon="bi-calendar-week" title="My Timetable" subtitle={slots.length + ' lectures per week'} />
      <div className="content-card">
        <TimetableGrid slots={slots} showTeacher={false} />
      </div>
    </div>
  )
}

export default TeacherTimetablePage

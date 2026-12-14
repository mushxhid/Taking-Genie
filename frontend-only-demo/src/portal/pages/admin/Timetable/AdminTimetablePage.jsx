// FILE: src/portal/pages/admin/Timetable/AdminTimetablePage.jsx
// PURPOSE: Admin sees the weekly timetable of any running class.
// SECTIONS: SemesterSelector, TimetableGrid

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import SemesterSelector from '../../../components/SemesterSelector.jsx'
import TimetableGrid from '../../../components/TimetableGrid.jsx'
import { getTimetableForClass } from '../../../services/timetableService.js'
import { getClassName } from '../../../services/studentService.js'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function AdminTimetablePage() {
  const [semester, setSemester] = useState(1)
  const slots = getTimetableForClass(semester, 'A')

  return (
    <div>
      <PageHeader icon="bi-calendar-week" title="Timetable" subtitle="Weekly timetable of each class - Fall 2026" />
      <div className="content-card">
        <SemesterSelector semesters={[1, 3, 5, 7]} selected={semester} onSelect={setSemester} />
        <h6 className="fw-bold">{getClassName(semester, 'A')}</h6>
        <TimetableGrid slots={slots} showTeacher={true} />
      </div>
    </div>
  )
}

export default AdminTimetablePage

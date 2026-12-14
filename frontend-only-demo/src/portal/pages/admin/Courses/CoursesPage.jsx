// FILE: src/portal/pages/admin/Courses/CoursesPage.jsx
// PURPOSE: Semester-wise course list of BS Information Technology (scheme of studies).
// SECTIONS: SemesterSelector, CoursesTable

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import SemesterSelector from '../../../components/SemesterSelector.jsx'
import CoursesTable from './CoursesTable.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function CoursesPage() {
  const [semester, setSemester] = useState(1)

  return (
    <div>
      <PageHeader icon="bi-journal-bookmark" title="Courses" subtitle="Scheme of studies - BS Information Technology (8 semesters)" />
      <div className="content-card">
        <SemesterSelector semesters={[1, 2, 3, 4, 5, 6, 7, 8]} selected={semester} onSelect={setSemester} />
        <CoursesTable semester={semester} />
      </div>
    </div>
  )
}

export default CoursesPage

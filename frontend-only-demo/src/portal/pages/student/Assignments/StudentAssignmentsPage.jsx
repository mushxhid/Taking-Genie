// FILE: src/portal/pages/student/Assignments/StudentAssignmentsPage.jsx
// PURPOSE: Student sees all assignments and submits pending ones.
// SECTIONS: StudentAssignmentsTable

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getAssignmentsForStudent } from '../../../services/assignmentService.js'
import StudentAssignmentsTable from './StudentAssignmentsTable.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function StudentAssignmentsPage() {
  const studentId = getCurrentUser().id
  const [assignments, setAssignments] = useState(getAssignmentsForStudent(studentId))

  return (
    <div>
      <PageHeader icon="bi-file-earmark-text" title="Assignments" subtitle="Submit your work before the due date" />
      <div className="content-card">
        <StudentAssignmentsTable
          assignments={assignments}
          studentId={studentId}
          onSubmitted={function () { setAssignments(getAssignmentsForStudent(studentId)) }}
        />
      </div>
    </div>
  )
}

export default StudentAssignmentsPage

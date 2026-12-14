// FILE: src/portal/pages/teacher/Assignments/TeacherAssignmentsPage.jsx
// PURPOSE: Teacher creates assignments and sees how many students submitted.
// SECTIONS: NewAssignmentForm, TeacherAssignmentsTable

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getOfferingsForTeacher, describeOffering } from '../../../services/courseService.js'
import NewAssignmentForm from './NewAssignmentForm.jsx'
import TeacherAssignmentsTable from './TeacherAssignmentsTable.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function TeacherAssignmentsPage() {
  const user = getCurrentUser()
  const myOfferings = []
  for (const offering of getOfferingsForTeacher(user.id)) {
    myOfferings.push(describeOffering(offering.id))
  }

  // Changing this number makes the table read the assignments again.
  const [refreshCount, setRefreshCount] = useState(0)

  return (
    <div>
      <PageHeader icon="bi-file-earmark-text" title="Assignments" subtitle="Create assignments and track submissions" />
      <div className="row g-3">
        <div className="col-lg-4">
          <NewAssignmentForm offerings={myOfferings} onCreated={function () { setRefreshCount(refreshCount + 1) }} />
        </div>
        <div className="col-lg-8">
          <TeacherAssignmentsTable offerings={myOfferings} refreshCount={refreshCount} />
        </div>
      </div>
    </div>
  )
}

export default TeacherAssignmentsPage

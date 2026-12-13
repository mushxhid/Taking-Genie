// FILE: src/portal/pages/student/Dashboard/StudentStats.jsx
// PURPOSE: Number boxes on the student dashboard: CGPA, attendance, pending work, fee.
// PROPS: studentId

import StatCard from '../../../../shared/components/StatCard.jsx'
import { getCgpa } from '../../../services/marksService.js'
import { getAverageAttendance } from '../../../services/attendanceService.js'
import { getAssignmentsForStudent } from '../../../services/assignmentService.js'
import { getFeeForStudent } from '../../../services/feeService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function StudentStats(props) {
  const cgpa = getCgpa(props.studentId)
  const fee = getFeeForStudent(props.studentId)

  let pendingCount = 0
  for (const assignment of getAssignmentsForStudent(props.studentId)) {
    if (assignment.status === 'Pending') {
      pendingCount = pendingCount + 1
    }
  }

  let feeStatus = '-'
  let feeColor = 'secondary'
  if (fee !== null) {
    feeStatus = fee.status
    feeColor = fee.status === 'Paid' ? 'success' : 'danger'
  }

  return (
    <div className="row g-3">
      <div className="col-md-3"><StatCard icon="bi-award" label="CGPA" value={cgpa === null ? 'N/A' : cgpa.toFixed(2)} color="primary" /></div>
      <div className="col-md-3"><StatCard icon="bi-check2-square" label="Average attendance" value={getAverageAttendance(props.studentId) + '%'} color="success" /></div>
      <div className="col-md-3"><StatCard icon="bi-file-earmark-text" label="Pending assignments" value={pendingCount} color="warning" /></div>
      <div className="col-md-3"><StatCard icon="bi-cash-stack" label="Fee status" value={feeStatus} color={feeColor} /></div>
    </div>
  )
}

export default StudentStats

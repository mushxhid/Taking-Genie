// FILE: src/portal/pages/admin/StudentProfile/StudentInfoCard.jsx
// PURPOSE: Personal details of a student + CGPA, average attendance and fee status.
// PROPS: student

import StatusBadge from '../../../../shared/components/StatusBadge.jsx'
import { getClassName } from '../../../services/studentService.js'
import { getCgpa } from '../../../services/marksService.js'
import { getAverageAttendance } from '../../../services/attendanceService.js'
import { getFeeForStudent } from '../../../services/feeService.js'
import { formatDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function StudentInfoCard(props) {
  const student = props.student
  const cgpa = getCgpa(student.id)
  const fee = getFeeForStudent(student.id)

  // Each item is one [label, value] pair shown in the grid.
  const details = [
    ['Father Name', student.fatherName],
    ['Gender', student.gender],
    ['Class', getClassName(student.semester, student.section)],
    ['Batch', student.batch],
    ['Email', student.email],
    ['Phone', student.phone],
    ['Address', student.address],
    ['Admission Date', formatDate(student.admissionDate)],
  ]

  return (
    <div className="content-card">
      <div className="row g-3">
        <div className="col-lg-8">
          <div className="row g-2">
            {details.map(function (item) {
              return (
                <div key={item[0]} className="col-md-6">
                  <div className="small text-muted">{item[0]}</div>
                  <div className="fw-semibold">{item[1]}</div>
                </div>
              )
            })}
          </div>
        </div>
        <div className="col-lg-4">
          <div className="border rounded p-3 text-center mb-2">
            <div className="small text-muted">CGPA</div>
            <div className="fs-3 fw-bold">{cgpa === null ? 'N/A' : cgpa.toFixed(2)}</div>
          </div>
          <div className="border rounded p-3 text-center mb-2">
            <div className="small text-muted">Average Attendance</div>
            <div className="fs-3 fw-bold">{getAverageAttendance(student.id)}%</div>
          </div>
          <div className="border rounded p-3 text-center">
            <div className="small text-muted">Fee (Fall 2026)</div>
            {fee === null ? <span>-</span> : <StatusBadge status={fee.status} />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentInfoCard

// FILE: src/portal/pages/admin/Dashboard/ShortAttendanceCard.jsx
// PURPOSE: List of students whose attendance is below 75% in any course.

import { Link } from 'react-router-dom'
import { getAllOfferings } from '../../../services/courseService.js'
import { getShortAttendanceStudents } from '../../../services/attendanceService.js'
import PercentageBar from '../../../../shared/components/PercentageBar.jsx'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function ShortAttendanceCard() {
  // Collect short attendance students from every course.
  const rows = []
  for (const offering of getAllOfferings()) {
    const shortStudents = getShortAttendanceStudents(offering.id)
    for (const row of shortStudents) {
      rows.push(row)
    }
  }

  return (
    <div className="content-card h-100">
      <h6 className="fw-bold mb-3">
        <i className="bi bi-exclamation-triangle text-danger me-2"></i>
        Short Attendance (below 75%) <span className="badge bg-danger">{rows.length}</span>
      </h6>
      <div className="table-scroll" style={{ maxHeight: '260px' }}>
        <table className="table table-sm align-middle">
          <tbody>
            {rows.map(function (row) {
              return (
                <tr key={row.studentId + row.courseTitle}>
                  <td><Link to={'/portal/admin/students/' + row.studentId}>{row.studentName}</Link><div className="small text-muted">{row.regNo}</div></td>
                  <td className="small">{row.courseTitle}</td>
                  <td style={{ width: '140px' }}><PercentageBar percentage={row.percentage} /></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ShortAttendanceCard

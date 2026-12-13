// FILE: src/portal/pages/admin/Dashboard/TeachersTodayCard.jsx
// PURPOSE: Shows how many teachers are present, late, on leave or absent today,
//          with a link to mark today's attendance.

import { Link } from 'react-router-dom'
import { getTeacherAttendanceByDate } from '../../../services/teacherAttendanceService.js'
import { getTodayDate, formatDate } from '../../../../shared/utils/dateUtils.js'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function TeachersTodayCard() {
  const today = getTodayDate()
  const rows = getTeacherAttendanceByDate(today)

  // Count each status.
  const counts = { Present: 0, Late: 0, Leave: 0, Absent: 0, 'Not Marked': 0 }
  for (const row of rows) {
    counts[row.status] = counts[row.status] + 1
  }

  return (
    <div className="content-card h-100">
      <div className="d-flex justify-content-between mb-3">
        <h6 className="fw-bold mb-0"><i className="bi bi-person-check me-2"></i>Teacher Attendance - {formatDate(today)}</h6>
        <Link to="/portal/admin/teacher-attendance" className="small">Mark / View</Link>
      </div>
      <div className="row text-center g-2">
        <div className="col"><div className="fs-3 fw-bold text-success">{counts.Present}</div><div className="small">Present</div></div>
        <div className="col"><div className="fs-3 fw-bold text-warning">{counts.Late}</div><div className="small">Late</div></div>
        <div className="col"><div className="fs-3 fw-bold text-info">{counts.Leave}</div><div className="small">Leave</div></div>
        <div className="col"><div className="fs-3 fw-bold text-danger">{counts.Absent}</div><div className="small">Absent</div></div>
        <div className="col"><div className="fs-3 fw-bold text-secondary">{counts['Not Marked']}</div><div className="small">Not marked</div></div>
      </div>
    </div>
  )
}

export default TeachersTodayCard

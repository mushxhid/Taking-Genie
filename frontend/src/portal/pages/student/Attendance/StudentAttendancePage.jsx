// FILE: src/portal/pages/student/Attendance/StudentAttendancePage.jsx
// PURPOSE: Student's attendance in every course + warning if any course is below 75%.

import PageHeader from '../../../../shared/components/PageHeader.jsx'
import AttendanceTable from '../../../components/AttendanceTable.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getStudentAttendanceSummary } from '../../../services/attendanceService.js'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function StudentAttendancePage() {
  const rows = getStudentAttendanceSummary(getCurrentUser().id)

  // Count courses where attendance is short.
  let shortCount = 0
  for (const row of rows) {
    if (row.classesNeeded > 0) {
      shortCount = shortCount + 1
    }
  }

  return (
    <div>
      <PageHeader icon="bi-check2-square" title="Attendance" subtitle="Minimum 75% attendance is required to sit in the final exam" />
      {shortCount > 0 && (
        <div className="alert alert-danger">
          <i className="bi bi-exclamation-triangle"></i> Your attendance is short in {shortCount} course(s). Attend the classes shown below without missing any.
        </div>
      )}
      <div className="content-card">
        <AttendanceTable rows={rows} />
      </div>
    </div>
  )
}

export default StudentAttendancePage

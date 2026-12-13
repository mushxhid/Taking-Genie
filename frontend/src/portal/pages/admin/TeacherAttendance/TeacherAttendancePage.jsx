// FILE: src/portal/pages/admin/TeacherAttendance/TeacherAttendancePage.jsx
// PURPOSE: Admin marks daily attendance of teachers and sees a monthly summary.
// SECTIONS: DailyAttendanceTable (one date), MonthlySummaryTable (one month)

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import { getTodayDate } from '../../../../shared/utils/dateUtils.js'
import DailyAttendanceTable from './DailyAttendanceTable.jsx'
import MonthlySummaryTable from './MonthlySummaryTable.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function TeacherAttendancePage() {
  const [selectedDate, setSelectedDate] = useState(getTodayDate())
  const [selectedMonth, setSelectedMonth] = useState('2026-11')
  // Changing this number tells the summary to read the data again after a save.
  const [refreshCount, setRefreshCount] = useState(0)

  return (
    <div>
      <PageHeader icon="bi-person-check" title="Teacher Attendance" subtitle="Daily attendance of faculty members" />

      <div className="content-card">
        <div className="d-flex align-items-center gap-2 mb-3">
          <h6 className="fw-bold mb-0 me-auto">Daily Attendance</h6>
          <input type="date" className="form-control" style={{ width: '180px' }} value={selectedDate} onChange={function (e) { setSelectedDate(e.target.value) }} />
        </div>
        <DailyAttendanceTable dateText={selectedDate} onSaved={function () { setRefreshCount(refreshCount + 1) }} />
      </div>

      <div className="content-card">
        <div className="d-flex align-items-center gap-2 mb-3">
          <h6 className="fw-bold mb-0 me-auto">Monthly Summary</h6>
          <input type="month" className="form-control" style={{ width: '180px' }} value={selectedMonth} onChange={function (e) { setSelectedMonth(e.target.value) }} />
        </div>
        <MonthlySummaryTable month={selectedMonth} refreshCount={refreshCount} />
      </div>
    </div>
  )
}

export default TeacherAttendancePage

// FILE: src/portal/pages/admin/TeacherAttendance/MonthlySummaryTable.jsx
// PURPOSE: For each teacher: number of Present, Late, Leave and Absent days in a month.
// PROPS: month ("YYYY-MM"), refreshCount (changes after a save, so React draws again)

import PercentageBar from '../../../../shared/components/PercentageBar.jsx'
import { getMonthlySummary } from '../../../services/teacherAttendanceService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function MonthlySummaryTable(props) {
  const rows = getMonthlySummary(props.month)

  return (
    <div className="table-responsive">
      <table className="table align-middle">
        <thead className="table-light">
          <tr><th>Teacher</th><th>Present</th><th>Late</th><th>Leave</th><th>Absent</th><th style={{ width: '200px' }}>Attendance</th></tr>
        </thead>
        <tbody>
          {rows.map(function (row) {
            return (
              <tr key={row.teacherId}>
                <td className="fw-semibold">{row.teacherName}</td>
                <td className="text-success">{row.Present}</td>
                <td className="text-warning">{row.Late}</td>
                <td className="text-info">{row.Leave}</td>
                <td className="text-danger">{row.Absent}</td>
                <td><PercentageBar percentage={row.percentage} /></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default MonthlySummaryTable

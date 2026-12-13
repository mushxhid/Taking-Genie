// FILE: src/portal/pages/admin/TeacherAttendance/DailyAttendanceTable.jsx
// PURPOSE: One row per teacher with buttons to set Present / Late / Leave / Absent.
//          Each click is saved immediately.
// PROPS: dateText, onSaved()

import { useState, useEffect } from 'react'
import StatusBadge from '../../../../shared/components/StatusBadge.jsx'
import { getTeacherAttendanceByDate, setTeacherAttendance, TEACHER_STATUSES } from '../../../services/teacherAttendanceService.js'

// Button color for each status.
const BUTTON_COLORS = { Present: 'success', Late: 'warning', Leave: 'info', Absent: 'danger' }

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function DailyAttendanceTable(props) {
  const [rows, setRows] = useState([])

  // Read the attendance again whenever the selected date changes.
  useEffect(function () {
    setRows(getTeacherAttendanceByDate(props.dateText))
  }, [props.dateText])

  // Saves one teacher's status for the day. "Present" and "Late" also save the time now.
  function markStatus(teacherId, status) {
    let checkIn = ''
    if (status === 'Present' || status === 'Late') {
      const now = new Date()
      checkIn = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0')
    }
    setTeacherAttendance(teacherId, props.dateText, status, checkIn)
    setRows(getTeacherAttendanceByDate(props.dateText))
    props.onSaved()
  }

  return (
    <div className="table-responsive">
      <table className="table align-middle">
        <thead className="table-light">
          <tr><th>Teacher</th><th>Status</th><th>Check-in</th><th>Mark as</th></tr>
        </thead>
        <tbody>
          {rows.map(function (row) {
            return (
              <tr key={row.teacherId}>
                <td><div className="fw-semibold">{row.teacherName}</div><div className="small text-muted">{row.designation}</div></td>
                <td><StatusBadge status={row.status} /></td>
                <td>{row.checkIn === '' ? '-' : row.checkIn}</td>
                <td>
                  <div className="btn-group btn-group-sm">
                    {TEACHER_STATUSES.map(function (status) {
                      return (
                        <button key={status} className={'btn btn-outline-' + BUTTON_COLORS[status]} onClick={function () { markStatus(row.teacherId, status) }}>
                          {status}
                        </button>
                      )
                    })}
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default DailyAttendanceTable

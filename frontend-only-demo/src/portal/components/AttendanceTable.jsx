// FILE: src/portal/components/AttendanceTable.jsx
// PURPOSE: Table of a student's attendance in every course, with the number of
//          classes still needed to reach 75%.
// PROPS: rows (from attendanceService.getStudentAttendanceSummary)

import PercentageBar from '../../shared/components/PercentageBar.jsx'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function AttendanceTable(props) {
  return (
    <div className="table-responsive">
      <table className="table align-middle">
        <thead className="table-light">
          <tr>
            <th>Course</th>
            <th>Teacher</th>
            <th>Held</th>
            <th>Attended</th>
            <th>Absent</th>
            <th style={{ width: '180px' }}>Attendance</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {props.rows.map(function (row) {
            return (
              <tr key={row.offeringId}>
                <td><div className="fw-semibold">{row.courseTitle}</div><div className="small text-muted">{row.courseCode}</div></td>
                <td>{row.teacherName}</td>
                <td>{row.total}</td>
                <td>{row.attended}</td>
                <td>{row.absent}</td>
                <td><PercentageBar percentage={row.percentage} /></td>
                <td>
                  {row.classesNeeded === 0 && <span className="badge bg-success">OK</span>}
                  {row.classesNeeded > 0 && (
                    <span className="badge bg-danger">Attend next {row.classesNeeded} classes</span>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default AttendanceTable

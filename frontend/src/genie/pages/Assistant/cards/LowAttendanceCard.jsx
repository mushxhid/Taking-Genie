// FILE: src/genie/pages/Assistant/cards/LowAttendanceCard.jsx
// PURPOSE: For teachers - students below 75% in their courses.
// PROPS: data ({ rows })

import PercentageBar from '../../../../shared/components/PercentageBar.jsx'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function LowAttendanceCard(props) {
  return (
    <div className="border rounded mt-2 bg-white table-responsive" style={{ maxHeight: '260px' }}>
      <table className="table table-sm mb-0 small align-middle">
        <thead className="table-light">
          <tr><th>Student</th><th>Course</th><th style={{ width: '130px' }}>Attendance</th></tr>
        </thead>
        <tbody>
          {props.data.rows.map(function (row) {
            return (
              <tr key={row.studentId + row.courseTitle}>
                <td>{row.studentName}<div className="text-muted">{row.regNo}</div></td>
                <td>{row.courseTitle}</td>
                <td><PercentageBar percentage={row.percentage} /></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default LowAttendanceCard

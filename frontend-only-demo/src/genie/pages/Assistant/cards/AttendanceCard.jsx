// FILE: src/genie/pages/Assistant/cards/AttendanceCard.jsx
// PURPOSE: Attendance bars per course, with "classes needed" advice for short ones.
// PROPS: data ({ rows: attendance rows from the portal })

import PercentageBar from '../../../../shared/components/PercentageBar.jsx'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function AttendanceCard(props) {
  return (
    <div className="border rounded mt-2 p-2 bg-white">
      {props.data.rows.map(function (row) {
        return (
          <div key={row.offeringId} className="mb-2">
            <div className="d-flex justify-content-between small">
              <span className="fw-semibold">{row.shortName} <span className="text-muted">({row.attended}/{row.total})</span></span>
              {row.classesNeeded > 0 && <span className="text-danger">Next {row.classesNeeded} classes zaroori</span>}
            </div>
            <PercentageBar percentage={row.percentage} />
          </div>
        )
      })}
    </div>
  )
}

export default AttendanceCard

// FILE: src/genie/pages/Assistant/cards/AssignmentsCard.jsx
// PURPOSE: List of pending assignments with due dates.
// PROPS: data ({ rows })

import { formatDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function AssignmentsCard(props) {
  return (
    <div className="border rounded mt-2 p-2 bg-white">
      {props.data.rows.map(function (assignment) {
        return (
          <div key={assignment.id} className="d-flex justify-content-between border-bottom py-1 small">
            <span><span className="fw-semibold">{assignment.courseTitle}</span> - {assignment.title}</span>
            <span className="text-danger">{formatDate(assignment.dueDate)}</span>
          </div>
        )
      })}
    </div>
  )
}

export default AssignmentsCard

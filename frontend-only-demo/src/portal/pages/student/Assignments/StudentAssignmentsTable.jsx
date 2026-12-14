// FILE: src/portal/pages/student/Assignments/StudentAssignmentsTable.jsx
// PURPOSE: Table of assignments. Pending ones have a file picker + Submit button.
//          (Demo: only the file NAME is saved, the file itself is not uploaded.)
// PROPS: assignments, studentId, onSubmitted()

import StatusBadge from '../../../../shared/components/StatusBadge.jsx'
import { submitAssignment } from '../../../services/assignmentService.js'
import { formatDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function StudentAssignmentsTable(props) {
  // Runs when the student picks a file: submit it for that assignment at once.
  function handleFileChosen(assignmentId, event) {
    const file = event.target.files[0]
    if (file === undefined) {
      return
    }
    submitAssignment(assignmentId, props.studentId, file.name)
    props.onSubmitted()
  }

  return (
    <div className="table-responsive">
      <table className="table align-middle">
        <thead className="table-light">
          <tr><th>Course</th><th>Assignment</th><th>Due Date</th><th>Status</th><th>Submission</th></tr>
        </thead>
        <tbody>
          {props.assignments.map(function (assignment) {
            return (
              <tr key={assignment.id}>
                <td className="fw-semibold">{assignment.courseTitle}</td>
                <td><div>{assignment.title}</div><div className="small text-muted">{assignment.description}</div></td>
                <td>{formatDate(assignment.dueDate)}</td>
                <td><StatusBadge status={assignment.status} /></td>
                <td style={{ minWidth: '220px' }}>
                  {assignment.status === 'Submitted' && (
                    <span className="small"><i className="bi bi-file-earmark-pdf text-danger"></i> {assignment.submission.fileName}</span>
                  )}
                  {assignment.status === 'Pending' && (
                    <input type="file" className="form-control form-control-sm" onChange={function (e) { handleFileChosen(assignment.id, e) }} />
                  )}
                  {assignment.status === 'Missed' && <span className="small text-muted">Due date passed</span>}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default StudentAssignmentsTable

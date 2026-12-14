// FILE: src/portal/pages/teacher/Assignments/TeacherAssignmentsTable.jsx
// PURPOSE: All assignments of the teacher's courses with submission counts.
// PROPS: offerings (teacher's courses), refreshCount (changes after a new assignment)

import { getAssignmentsForOffering, countSubmissions } from '../../../services/assignmentService.js'
import { getStudentsBySemester } from '../../../services/studentService.js'
import { formatDate, getTodayDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function TeacherAssignmentsTable(props) {
  const today = getTodayDate()

  // Step 1: make one simple list of rows from all courses.
  const rows = []
  for (const offering of props.offerings) {
    const classSize = getStudentsBySemester(offering.semester).length
    for (const assignment of getAssignmentsForOffering(offering.offeringId)) {
      rows.push({
        id: assignment.id,
        courseTitle: offering.courseTitle,
        className: offering.className,
        title: assignment.title,
        dueDate: assignment.dueDate,
        submitted: countSubmissions(assignment.id),
        classSize: classSize,
      })
    }
  }

  // Step 2: show the rows in a table.
  return (
    <div className="content-card">
      <h6 className="fw-bold mb-3">My Assignments</h6>
      <table className="table align-middle">
        <thead className="table-light">
          <tr><th>Course</th><th>Title</th><th>Due Date</th><th>Submitted</th></tr>
        </thead>
        <tbody>
          {rows.map(function (row) {
            return (
              <tr key={row.id}>
                <td><div className="fw-semibold small">{row.courseTitle}</div><div className="small text-muted">{row.className}</div></td>
                <td>{row.title}</td>
                <td>
                  {formatDate(row.dueDate)}
                  {row.dueDate < today && <span className="badge bg-secondary ms-1">Closed</span>}
                </td>
                <td>{row.submitted} / {row.classSize}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default TeacherAssignmentsTable

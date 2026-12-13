// FILE: src/portal/components/TranscriptTable.jsx
// PURPOSE: Semester-wise result (transcript) with GPA of each semester.
// PROPS: semesters (from marksService.getTranscript)

import EmptyState from '../../shared/components/EmptyState.jsx'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function TranscriptTable(props) {
  if (props.semesters.length === 0) {
    return <EmptyState icon="bi-hourglass" message="No result yet. First semester result will come after final exams." />
  }

  return (
    <div className="row g-3">
      {props.semesters.map(function (semester) {
        return (
          <div key={semester.semester} className="col-lg-6">
            <div className="border rounded p-3 h-100">
              <div className="d-flex justify-content-between mb-2">
                <h6 className="fw-bold mb-0">Semester {semester.semester}</h6>
                <span className="badge bg-primary">GPA {semester.gpa.toFixed(2)}</span>
              </div>
              <table className="table table-sm mb-0">
                <thead>
                  <tr><th>Course</th><th>Cr.</th><th>Marks</th><th>Grade</th></tr>
                </thead>
                <tbody>
                  {semester.courses.map(function (course) {
                    return (
                      <tr key={course.courseCode}>
                        <td className="small">{course.courseTitle}</td>
                        <td>{course.creditHours}</td>
                        <td>{course.totalMarks}</td>
                        <td className={course.grade === 'F' ? 'text-danger fw-bold' : 'fw-semibold'}>{course.grade}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default TranscriptTable

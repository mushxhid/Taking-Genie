// FILE: src/portal/components/CurrentMarksTable.jsx
// PURPOSE: Table of the current semester marks of a student.
// PROPS: rows (from marksService.getMarksForStudent)

// Shows "-" when marks are not entered yet.
function showMarks(value) {
  if (value === null || value === '') {
    return '-'
  }
  return value
}

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function CurrentMarksTable(props) {
  return (
    <div className="table-responsive">
      <table className="table align-middle">
        <thead className="table-light">
          <tr>
            <th>Course</th>
            <th>Quiz 1 (5)</th>
            <th>Quiz 2 (5)</th>
            <th>Assign. 1 (5)</th>
            <th>Assign. 2 (5)</th>
            <th>Mid (30)</th>
            <th>Final (50)</th>
            <th>Obtained</th>
          </tr>
        </thead>
        <tbody>
          {props.rows.map(function (row) {
            return (
              <tr key={row.offeringId}>
                <td><div className="fw-semibold">{row.courseTitle}</div><div className="small text-muted">{row.courseCode}</div></td>
                <td>{showMarks(row.quiz1)}</td>
                <td>{showMarks(row.quiz2)}</td>
                <td>{showMarks(row.assignment1)}</td>
                <td>{showMarks(row.assignment2)}</td>
                <td>{showMarks(row.mid)}</td>
                <td>{showMarks(row.final)}</td>
                <td className="fw-bold">{row.obtained}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default CurrentMarksTable

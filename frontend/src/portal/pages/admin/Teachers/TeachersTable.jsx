// FILE: src/portal/pages/admin/Teachers/TeachersTable.jsx
// PURPOSE: Table of teachers with their courses and office hours.
// PROPS: teachers (list)

import { getOfferingsForTeacher, getCourseByCode } from '../../../services/courseService.js'

// Returns the short names of the courses a teacher teaches, e.g. "DSA, PF".
function getCourseNames(teacherId) {
  const names = []
  for (const offering of getOfferingsForTeacher(teacherId)) {
    names.push(getCourseByCode(offering.courseCode).shortName)
  }
  return names.join(', ')
}

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function TeachersTable(props) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Designation</th>
            <th>Email / Phone</th>
            <th>Courses</th>
            <th>Office Hours</th>
          </tr>
        </thead>
        <tbody>
          {props.teachers.map(function (teacher) {
            return (
              <tr key={teacher.id}>
                <td><div className="fw-semibold">{teacher.name}</div><div className="small text-muted">{teacher.qualification}</div></td>
                <td>{teacher.designation}</td>
                <td><div className="small">{teacher.email}</div><div className="small text-muted">{teacher.phone}</div></td>
                <td>{getCourseNames(teacher.id)}</td>
                <td className="small">
                  {teacher.officeHours.map(function (hour) {
                    return <div key={hour.day}>{hour.day} {hour.startTime}-{hour.endTime}</div>
                  })}
                  <div className="text-muted">{teacher.officeRoom}</div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default TeachersTable

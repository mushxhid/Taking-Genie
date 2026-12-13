// FILE: src/portal/pages/admin/Students/StudentsTable.jsx
// PURPOSE: The table of students. Clicking "View" opens the student's profile.
// PROPS: students (list)

import { Link } from 'react-router-dom'
import StatusBadge from '../../../../shared/components/StatusBadge.jsx'
import EmptyState from '../../../../shared/components/EmptyState.jsx'
import { getClassName } from '../../../services/studentService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function StudentsTable(props) {
  if (props.students.length === 0) {
    return <EmptyState icon="bi-search" message="No student found." />
  }

  return (
    <div className="table-responsive table-scroll">
      <table className="table table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th>Reg No</th>
            <th>Name</th>
            <th>Father Name</th>
            <th>Class</th>
            <th>Phone</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {props.students.map(function (student) {
            return (
              <tr key={student.id}>
                <td className="fw-semibold">{student.regNo}</td>
                <td>{student.name}</td>
                <td>{student.fatherName}</td>
                <td>{getClassName(student.semester, student.section)}</td>
                <td>{student.phone}</td>
                <td><StatusBadge status={student.status} /></td>
                <td><Link to={'/portal/admin/students/' + student.id} className="btn btn-sm btn-outline-primary">View</Link></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default StudentsTable

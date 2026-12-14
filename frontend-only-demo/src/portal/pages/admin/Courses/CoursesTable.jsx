// FILE: src/portal/pages/admin/Courses/CoursesTable.jsx
// PURPOSE: Courses of one semester. If the course is running this semester,
//          it also shows the teacher.
// PROPS: semester (number)

import { getAllCourses, getOfferingForCourse } from '../../../services/courseService.js'
import { getTeacherById } from '../../../services/teacherService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function CoursesTable(props) {
  const courses = []
  let totalCredits = 0
  for (const course of getAllCourses()) {
    if (course.semester === props.semester) {
      courses.push(course)
      totalCredits = totalCredits + course.creditHours
    }
  }

  // Returns the teacher's name if the course is offered this semester.
  function getTeacherName(courseCode) {
    const offering = getOfferingForCourse(courseCode)
    if (offering === null) {
      return <span className="text-muted">Not offered in Fall 2026</span>
    }
    return getTeacherById(offering.teacherId).name
  }

  return (
    <table className="table align-middle">
      <thead className="table-light">
        <tr>
          <th>Code</th>
          <th>Course Title</th>
          <th>Credit Hours</th>
          <th>Lab</th>
          <th>Teacher (Fall 2026)</th>
        </tr>
      </thead>
      <tbody>
        {courses.map(function (course) {
          return (
            <tr key={course.code}>
              <td className="fw-semibold">{course.code}</td>
              <td>{course.title}</td>
              <td>{course.creditHours}</td>
              <td>{course.hasLab ? <i className="bi bi-check-circle text-success"></i> : '-'}</td>
              <td>{getTeacherName(course.code)}</td>
            </tr>
          )
        })}
      </tbody>
      <tfoot>
        <tr><th colSpan="2">Total</th><th colSpan="3">{totalCredits} credit hours</th></tr>
      </tfoot>
    </table>
  )
}

export default CoursesTable

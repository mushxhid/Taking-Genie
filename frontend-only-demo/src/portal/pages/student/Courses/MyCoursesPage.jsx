// FILE: src/portal/pages/student/Courses/MyCoursesPage.jsx
// PURPOSE: The courses a student is studying this semester (one card per course).
// SECTIONS: CourseCard (repeated)

import PageHeader from '../../../../shared/components/PageHeader.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getStudentById } from '../../../services/studentService.js'
import { getOfferingsForClass, describeOffering } from '../../../services/courseService.js'
import CourseCard from './CourseCard.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function MyCoursesPage() {
  const student = getStudentById(getCurrentUser().id)
  const offerings = getOfferingsForClass(student.semester, student.section)

  let totalCredits = 0
  const courses = []
  for (const offering of offerings) {
    const details = describeOffering(offering.id)
    courses.push(details)
    totalCredits = totalCredits + details.creditHours
  }

  return (
    <div>
      <PageHeader icon="bi-journal-bookmark" title="My Courses" subtitle={'Fall 2026 | ' + courses.length + ' courses | ' + totalCredits + ' credit hours'} />
      <div className="row g-3">
        {courses.map(function (course) {
          return (
            <div key={course.offeringId} className="col-md-6 col-xl-4">
              <CourseCard course={course} studentId={student.id} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default MyCoursesPage

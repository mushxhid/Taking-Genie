// FILE: src/portal/pages/teacher/Dashboard/MyCoursesCard.jsx
// PURPOSE: The teacher's courses with lectures held and short-attendance students.
// PROPS: teacherId

import { getOfferingsForTeacher, describeOffering } from '../../../services/courseService.js'
import { getSessionsForOffering, getShortAttendanceStudents } from '../../../services/attendanceService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function MyCoursesCard(props) {
  const offerings = getOfferingsForTeacher(props.teacherId)

  return (
    <div className="content-card h-100">
      <h6 className="fw-bold mb-3"><i className="bi bi-journal-bookmark me-2"></i>My Courses</h6>
      {offerings.map(function (offering) {
        const details = describeOffering(offering.id)
        const lecturesHeld = getSessionsForOffering(offering.id).length
        const shortCount = getShortAttendanceStudents(offering.id).length
        return (
          <div key={offering.id} className="border rounded p-3 mb-2">
            <div className="fw-semibold">{details.courseTitle}</div>
            <div className="small text-muted mb-2">{details.courseCode} | {details.className}</div>
            <span className="badge bg-light text-dark border me-2">{lecturesHeld} lectures held</span>
            {shortCount > 0 && <span className="badge bg-danger">{shortCount} students below 75%</span>}
          </div>
        )
      })}
    </div>
  )
}

export default MyCoursesCard

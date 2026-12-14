// FILE: src/portal/pages/student/Courses/CourseCard.jsx
// PURPOSE: One course card: title, teacher, credit hours and the student's attendance.
// PROPS: course (from describeOffering), studentId

import PercentageBar from '../../../../shared/components/PercentageBar.jsx'
import { getStudentAttendanceForOffering } from '../../../services/attendanceService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function CourseCard(props) {
  const course = props.course
  const attendance = getStudentAttendanceForOffering(props.studentId, course.offeringId)

  return (
    <div className="content-card h-100 mb-0">
      <div className="d-flex justify-content-between mb-2">
        <span className="badge bg-primary">{course.courseCode}</span>
        <span className="small text-muted">{course.creditHours} credit hours</span>
      </div>
      <h6 className="fw-bold">{course.courseTitle}</h6>
      <div className="small text-muted mb-3"><i className="bi bi-person"></i> {course.teacherName}</div>
      <div className="small mb-1">Attendance</div>
      <PercentageBar percentage={attendance.percentage} />
    </div>
  )
}

export default CourseCard

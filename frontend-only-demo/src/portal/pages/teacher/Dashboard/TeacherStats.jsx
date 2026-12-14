// FILE: src/portal/pages/teacher/Dashboard/TeacherStats.jsx
// PURPOSE: Number boxes on the teacher dashboard.
// PROPS: teacherId

import StatCard from '../../../../shared/components/StatCard.jsx'
import { getOfferingsForTeacher } from '../../../services/courseService.js'
import { getStudentsBySemester } from '../../../services/studentService.js'
import { getMeetingsForTeacher } from '../../../services/meetingService.js'
import { getQuizzesForTeacher } from '../../../services/quizService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function TeacherStats(props) {
  const offerings = getOfferingsForTeacher(props.teacherId)

  let studentCount = 0
  for (const offering of offerings) {
    studentCount = studentCount + getStudentsBySemester(offering.semester).length
  }

  let pendingMeetings = 0
  for (const meeting of getMeetingsForTeacher(props.teacherId)) {
    if (meeting.status === 'Pending') {
      pendingMeetings = pendingMeetings + 1
    }
  }

  return (
    <div className="row g-3">
      <div className="col-md-3"><StatCard icon="bi-journal-bookmark" label="My courses" value={offerings.length} color="primary" /></div>
      <div className="col-md-3"><StatCard icon="bi-people" label="Total students" value={studentCount} color="success" /></div>
      <div className="col-md-3"><StatCard icon="bi-patch-question" label="Quizzes published" value={getQuizzesForTeacher(props.teacherId).length} color="info" /></div>
      <div className="col-md-3"><StatCard icon="bi-calendar-event" label="Pending meetings" value={pendingMeetings} color="warning" /></div>
    </div>
  )
}

export default TeacherStats

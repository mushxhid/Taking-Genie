// FILE: src/portal/pages/teacher/Meetings/MeetingsPage.jsx
// PURPOSE: Meetings booked by students in the teacher's office hours.
//          The teacher can accept or decline them.
// SECTIONS: office hours box, MeetingsTable

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getTeacherById } from '../../../services/teacherService.js'
import { getMeetingsForTeacher } from '../../../services/meetingService.js'
import MeetingsTable from './MeetingsTable.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function MeetingsPage() {
  const user = getCurrentUser()
  const teacher = getTeacherById(user.id)
  const [meetings, setMeetings] = useState(getMeetingsForTeacher(user.id))

  return (
    <div>
      <PageHeader icon="bi-people" title="Meetings" subtitle="Student meeting requests in your office hours" />
      <div className="content-card">
        <h6 className="fw-bold">My Office Hours</h6>
        {teacher.officeHours.map(function (hour) {
          return <span key={hour.day} className="badge bg-light text-dark border me-2 p-2">{hour.day} {hour.startTime} - {hour.endTime}</span>
        })}
        <span className="text-muted small">{teacher.officeRoom}</span>
      </div>
      <div className="content-card">
        <MeetingsTable meetings={meetings} onChanged={function () { setMeetings(getMeetingsForTeacher(user.id)) }} />
      </div>
    </div>
  )
}

export default MeetingsPage

// FILE: src/portal/pages/admin/StudentProfile/StudentProfilePage.jsx
// PURPOSE: Full record of one student for the admin: personal info, attendance,
//          current marks and transcript. The student id comes from the address (URL).
// SECTIONS: StudentInfoCard, AttendanceTable, CurrentMarksTable, TranscriptTable

import { useParams, Link } from 'react-router-dom'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import { getStudentById } from '../../../services/studentService.js'
import { getStudentAttendanceSummary } from '../../../services/attendanceService.js'
import { getMarksForStudent, getTranscript } from '../../../services/marksService.js'
import AttendanceTable from '../../../components/AttendanceTable.jsx'
import CurrentMarksTable from '../../../components/CurrentMarksTable.jsx'
import TranscriptTable from '../../../components/TranscriptTable.jsx'
import StudentInfoCard from './StudentInfoCard.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function StudentProfilePage() {
  const params = useParams() // e.g. /portal/admin/students/S031 -> params.studentId = "S031"
  const student = getStudentById(params.studentId)

  if (student === null) {
    return <div className="alert alert-warning">Student not found.</div>
  }

  return (
    <div>
      <PageHeader icon="bi-person-vcard" title={student.name} subtitle={student.regNo + ' | ' + student.program}>
        <Link to="/portal/admin/students" className="btn btn-outline-secondary"><i className="bi bi-arrow-left"></i> Back</Link>
      </PageHeader>
      <StudentInfoCard student={student} />
      <div className="content-card">
        <h6 className="fw-bold mb-3">Attendance</h6>
        <AttendanceTable rows={getStudentAttendanceSummary(student.id)} />
      </div>
      <div className="content-card">
        <h6 className="fw-bold mb-3">Current Semester Marks</h6>
        <CurrentMarksTable rows={getMarksForStudent(student.id)} />
      </div>
      <div className="content-card">
        <h6 className="fw-bold mb-3">Transcript</h6>
        <TranscriptTable semesters={getTranscript(student.id)} />
      </div>
    </div>
  )
}

export default StudentProfilePage

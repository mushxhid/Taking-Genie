// FILE: src/portal/pages/student/Dashboard/StudentDashboardPage.jsx
// PURPOSE: First page of a student: numbers, today's classes, notices.
// SECTIONS: StudentStats, TodayClassesCard, RecentNotices

import PageHeader from '../../../../shared/components/PageHeader.jsx'
import TodayClassesCard from '../../../components/TodayClassesCard.jsx'
import RecentNotices from '../../../components/RecentNotices.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getStudentById, getClassName } from '../../../services/studentService.js'
import { getTimetableForClass, filterSlotsByDay } from '../../../services/timetableService.js'
import { getTodayDate, getDayName } from '../../../../shared/utils/dateUtils.js'
import StudentStats from './StudentStats.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function StudentDashboardPage() {
  const user = getCurrentUser()
  const student = getStudentById(user.id)
  const todayName = getDayName(getTodayDate())
  const todaySlots = filterSlotsByDay(getTimetableForClass(student.semester, student.section), todayName)

  return (
    <div>
      <PageHeader
        icon="bi-speedometer2"
        title={'Welcome, ' + student.name}
        subtitle={student.regNo + ' | ' + getClassName(student.semester, student.section) + ' | ' + todayName}
      />
      <StudentStats studentId={student.id} />
      <div className="row g-3 mt-1">
        <div className="col-lg-6"><TodayClassesCard slots={todaySlots} showTeacher={true} /></div>
        <div className="col-lg-6"><RecentNotices count={4} /></div>
      </div>
    </div>
  )
}

export default StudentDashboardPage

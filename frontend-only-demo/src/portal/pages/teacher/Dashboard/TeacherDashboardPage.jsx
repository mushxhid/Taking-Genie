// FILE: src/portal/pages/teacher/Dashboard/TeacherDashboardPage.jsx
// PURPOSE: First page of a teacher: numbers, today's classes, my courses, notices.
// SECTIONS: TeacherStats, TodayClassesCard, MyCoursesCard, RecentNotices

import PageHeader from '../../../../shared/components/PageHeader.jsx'
import TodayClassesCard from '../../../components/TodayClassesCard.jsx'
import RecentNotices from '../../../components/RecentNotices.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getTimetableForTeacher, filterSlotsByDay } from '../../../services/timetableService.js'
import { getTodayDate, getDayName } from '../../../../shared/utils/dateUtils.js'
import TeacherStats from './TeacherStats.jsx'
import MyCoursesCard from './MyCoursesCard.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function TeacherDashboardPage() {
  const user = getCurrentUser()
  const todayName = getDayName(getTodayDate())
  const todaySlots = filterSlotsByDay(getTimetableForTeacher(user.id), todayName)

  return (
    <div>
      <PageHeader icon="bi-speedometer2" title={'Welcome, ' + user.name} subtitle={todayName + ' - Teacher Dashboard'} />
      <TeacherStats teacherId={user.id} />
      <div className="row g-3 mt-1">
        <div className="col-lg-6"><TodayClassesCard slots={todaySlots} showTeacher={false} /></div>
        <div className="col-lg-6"><MyCoursesCard teacherId={user.id} /></div>
        <div className="col-12"><RecentNotices count={3} /></div>
      </div>
    </div>
  )
}

export default TeacherDashboardPage

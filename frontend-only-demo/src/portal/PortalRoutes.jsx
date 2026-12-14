// FILE: src/portal/PortalRoutes.jsx
// PURPOSE: All pages of the Campus Portal (our mock university CRM / LMS).
//          Every page is protected by <RequireLogin> with the role that may open it.

import { Routes, Route } from 'react-router-dom'
import RequireLogin from '../shared/components/RequireLogin.jsx'
import PortalLayout from './layout/PortalLayout.jsx'
import PortalLoginPage from './pages/Login/PortalLoginPage.jsx'

// Admin pages
import AdminDashboardPage from './pages/admin/Dashboard/AdminDashboardPage.jsx'
import StudentsPage from './pages/admin/Students/StudentsPage.jsx'
import StudentProfilePage from './pages/admin/StudentProfile/StudentProfilePage.jsx'
import TeachersPage from './pages/admin/Teachers/TeachersPage.jsx'
import CoursesPage from './pages/admin/Courses/CoursesPage.jsx'
import AdminTimetablePage from './pages/admin/Timetable/AdminTimetablePage.jsx'
import TeacherAttendancePage from './pages/admin/TeacherAttendance/TeacherAttendancePage.jsx'
import RoomsPage from './pages/admin/Rooms/RoomsPage.jsx'
import FeesPage from './pages/admin/Fees/FeesPage.jsx'
import NoticesPage from './pages/admin/Notices/NoticesPage.jsx'

// Teacher pages
import TeacherDashboardPage from './pages/teacher/Dashboard/TeacherDashboardPage.jsx'
import TeacherTimetablePage from './pages/teacher/Timetable/TeacherTimetablePage.jsx'
import MarkAttendancePage from './pages/teacher/Attendance/MarkAttendancePage.jsx'
import EnterMarksPage from './pages/teacher/Marks/EnterMarksPage.jsx'
import TeacherAssignmentsPage from './pages/teacher/Assignments/TeacherAssignmentsPage.jsx'
import TeacherQuizzesPage from './pages/teacher/Quizzes/TeacherQuizzesPage.jsx'
import MeetingsPage from './pages/teacher/Meetings/MeetingsPage.jsx'

// Student pages
import StudentDashboardPage from './pages/student/Dashboard/StudentDashboardPage.jsx'
import MyCoursesPage from './pages/student/Courses/MyCoursesPage.jsx'
import StudentTimetablePage from './pages/student/Timetable/StudentTimetablePage.jsx'
import StudentAttendancePage from './pages/student/Attendance/StudentAttendancePage.jsx'
import ResultsPage from './pages/student/Results/ResultsPage.jsx'
import StudentAssignmentsPage from './pages/student/Assignments/StudentAssignmentsPage.jsx'
import StudentQuizzesPage from './pages/student/Quizzes/StudentQuizzesPage.jsx'
import QuizAttemptPage from './pages/student/Quizzes/QuizAttemptPage.jsx'
import FeeVoucherPage from './pages/student/Fees/FeeVoucherPage.jsx'

const LOGIN_PATH = '/portal/login'

// Routes component: decides which page to show for each web address (URL).
function PortalRoutes() {
  return (
    <Routes>
      <Route path="login" element={<PortalLoginPage />} />

      {/* ---------- Admin ---------- */}
      <Route path="admin" element={<RequireLogin allowedRoles={['admin']} loginPath={LOGIN_PATH}><PortalLayout /></RequireLogin>}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="students" element={<StudentsPage />} />
        <Route path="students/:studentId" element={<StudentProfilePage />} />
        <Route path="teachers" element={<TeachersPage />} />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="timetable" element={<AdminTimetablePage />} />
        <Route path="teacher-attendance" element={<TeacherAttendancePage />} />
        <Route path="rooms" element={<RoomsPage />} />
        <Route path="fees" element={<FeesPage />} />
        <Route path="notices" element={<NoticesPage />} />
      </Route>

      {/* ---------- Teacher ---------- */}
      <Route path="teacher" element={<RequireLogin allowedRoles={['teacher']} loginPath={LOGIN_PATH}><PortalLayout /></RequireLogin>}>
        <Route index element={<TeacherDashboardPage />} />
        <Route path="timetable" element={<TeacherTimetablePage />} />
        <Route path="attendance" element={<MarkAttendancePage />} />
        <Route path="marks" element={<EnterMarksPage />} />
        <Route path="assignments" element={<TeacherAssignmentsPage />} />
        <Route path="quizzes" element={<TeacherQuizzesPage />} />
        <Route path="meetings" element={<MeetingsPage />} />
      </Route>

      {/* ---------- Student ---------- */}
      <Route path="student" element={<RequireLogin allowedRoles={['student']} loginPath={LOGIN_PATH}><PortalLayout /></RequireLogin>}>
        <Route index element={<StudentDashboardPage />} />
        <Route path="courses" element={<MyCoursesPage />} />
        <Route path="timetable" element={<StudentTimetablePage />} />
        <Route path="attendance" element={<StudentAttendancePage />} />
        <Route path="results" element={<ResultsPage />} />
        <Route path="assignments" element={<StudentAssignmentsPage />} />
        <Route path="quizzes" element={<StudentQuizzesPage />} />
        <Route path="quizzes/:quizId" element={<QuizAttemptPage />} />
        <Route path="fees" element={<FeeVoucherPage />} />
      </Route>

      {/* Any other /portal address goes to login */}
      <Route path="*" element={<PortalLoginPage />} />
    </Routes>
  )
}

export default PortalRoutes

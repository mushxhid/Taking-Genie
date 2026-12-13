// FILE: src/portal/pages/admin/Dashboard/AdminDashboardPage.jsx
// PURPOSE: First page of the admin. Shows numbers and important lists at a glance.
// SECTIONS: AdminStats, TeachersTodayCard, ShortAttendanceCard, RecentNotices

import PageHeader from '../../../../shared/components/PageHeader.jsx'
import RecentNotices from '../../../components/RecentNotices.jsx'
import AdminStats from './AdminStats.jsx'
import TeachersTodayCard from './TeachersTodayCard.jsx'
import ShortAttendanceCard from './ShortAttendanceCard.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function AdminDashboardPage() {
  return (
    <div>
      <PageHeader icon="bi-speedometer2" title="Admin Dashboard" subtitle="Overview of the college for Fall 2026" />
      <AdminStats />
      <div className="row g-3 mt-1">
        <div className="col-lg-6"><TeachersTodayCard /></div>
        <div className="col-lg-6"><ShortAttendanceCard /></div>
        <div className="col-12"><RecentNotices count={3} /></div>
      </div>
    </div>
  )
}

export default AdminDashboardPage

// FILE: src/portal/pages/admin/Dashboard/AdminStats.jsx
// PURPOSE: The row of number boxes on the admin dashboard.

import StatCard from '../../../../shared/components/StatCard.jsx'
import { getAllStudents } from '../../../services/studentService.js'
import { getAllTeachers } from '../../../services/teacherService.js'
import { getAllOfferings } from '../../../services/courseService.js'
import { getAllFees } from '../../../services/feeService.js'
import { getAllBookings } from '../../../services/roomService.js'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function AdminStats() {
  // Count unpaid fee vouchers.
  let unpaidCount = 0
  for (const fee of getAllFees()) {
    if (fee.status === 'Unpaid') {
      unpaidCount = unpaidCount + 1
    }
  }

  return (
    <div className="row g-3">
      <div className="col-md-4 col-xl"><StatCard icon="bi-people" label="Students" value={getAllStudents().length} color="primary" /></div>
      <div className="col-md-4 col-xl"><StatCard icon="bi-person-badge" label="Teachers" value={getAllTeachers().length} color="success" /></div>
      <div className="col-md-4 col-xl"><StatCard icon="bi-journal-bookmark" label="Courses running" value={getAllOfferings().length} color="info" /></div>
      <div className="col-md-6 col-xl"><StatCard icon="bi-cash-stack" label="Unpaid fee vouchers" value={unpaidCount} color="danger" /></div>
      <div className="col-md-6 col-xl"><StatCard icon="bi-door-open" label="Room bookings" value={getAllBookings().length} color="warning" /></div>
    </div>
  )
}

export default AdminStats

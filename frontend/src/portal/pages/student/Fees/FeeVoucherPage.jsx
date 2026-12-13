// FILE: src/portal/pages/student/Fees/FeeVoucherPage.jsx
// PURPOSE: The student's fee voucher of this semester (with print button).
// SECTIONS: FeeVoucher

import PageHeader from '../../../../shared/components/PageHeader.jsx'
import EmptyState from '../../../../shared/components/EmptyState.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getStudentById } from '../../../services/studentService.js'
import { getFeeForStudent } from '../../../services/feeService.js'
import FeeVoucher from './FeeVoucher.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function FeeVoucherPage() {
  const student = getStudentById(getCurrentUser().id)
  const fee = getFeeForStudent(student.id)

  return (
    <div>
      <PageHeader icon="bi-cash-stack" title="Fee Voucher" subtitle="Fall 2026">
        <button className="btn btn-outline-dark" onClick={function () { window.print() }}><i className="bi bi-printer"></i> Print</button>
      </PageHeader>
      {fee === null && <EmptyState icon="bi-receipt" message="No fee voucher issued yet." />}
      {fee !== null && <FeeVoucher fee={fee} student={student} />}
    </div>
  )
}

export default FeeVoucherPage

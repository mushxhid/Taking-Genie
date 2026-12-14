// FILE: src/portal/pages/student/Fees/FeeVoucher.jsx
// PURPOSE: Looks like a printed bank fee voucher: student details + fee breakdown.
// PROPS: fee, student

import StatusBadge from '../../../../shared/components/StatusBadge.jsx'
import { calculateLateFee } from '../../../services/feeService.js'
import { formatDate } from '../../../../shared/utils/dateUtils.js'
import { getClassName } from '../../../services/studentService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function FeeVoucher(props) {
  const fee = props.fee
  const student = props.student
  const lateFee = calculateLateFee(fee)

  return (
    <div className="content-card" style={{ maxWidth: '640px' }}>
      <div className="d-flex justify-content-between border-bottom pb-2 mb-3">
        <div>
          <div className="fw-bold">Campus Portal - Fee Voucher</div>
          <div className="small text-muted">Voucher No: {fee.voucherNo}</div>
        </div>
        <StatusBadge status={fee.status} />
      </div>
      <div className="row small mb-3">
        <div className="col-6"><b>Name:</b> {student.name}</div>
        <div className="col-6"><b>Reg No:</b> {student.regNo}</div>
        <div className="col-6"><b>Class:</b> {getClassName(student.semester, student.section)}</div>
        <div className="col-6"><b>Due Date:</b> {formatDate(fee.dueDate)}</div>
      </div>
      <table className="table table-sm">
        <tbody>
          <tr><td>Tuition Fee</td><td className="text-end">Rs. {fee.tuitionFee.toLocaleString()}</td></tr>
          <tr><td>Examination Fee</td><td className="text-end">Rs. {fee.examFee.toLocaleString()}</td></tr>
          <tr><td>Other Charges (library, sports, lab)</td><td className="text-end">Rs. {fee.otherCharges.toLocaleString()}</td></tr>
          {lateFee > 0 && <tr className="text-danger"><td>Late Fee (Rs. 50 per day)</td><td className="text-end">Rs. {lateFee.toLocaleString()}</td></tr>}
          <tr className="fw-bold"><td>Total</td><td className="text-end">Rs. {(fee.totalAmount + lateFee).toLocaleString()}</td></tr>
        </tbody>
      </table>
      {fee.status === 'Paid' && <div className="text-success small">Paid on {formatDate(fee.paidOn)}. Thank you.</div>}
      {fee.status === 'Unpaid' && <div className="text-danger small">Please pay at the bank as soon as possible. Admit card is not issued with unpaid fee.</div>}
    </div>
  )
}

export default FeeVoucher

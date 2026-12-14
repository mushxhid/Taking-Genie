// FILE: src/portal/pages/admin/Fees/FeesTable.jsx
// PURPOSE: Table of fee vouchers with late fee and a "Mark Paid" button.
// PROPS: fees (list), onChanged() - called after a voucher is marked paid

import StatusBadge from '../../../../shared/components/StatusBadge.jsx'
import { markFeeAsPaid, calculateLateFee } from '../../../services/feeService.js'
import { formatDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function FeesTable(props) {
  // Runs when "Mark Paid" is pressed: mark the voucher as paid, then refresh the table.
  function handleMarkPaid(feeId) {
    markFeeAsPaid(feeId)
    props.onChanged()
  }

  return (
    <div className="table-responsive table-scroll">
      <table className="table align-middle">
        <thead className="table-light">
          <tr><th>Voucher</th><th>Student</th><th>Semester</th><th>Amount</th><th>Late Fee</th><th>Status</th><th>Paid On</th><th></th></tr>
        </thead>
        <tbody>
          {props.fees.map(function (fee) {
            return (
              <tr key={fee.id}>
                <td className="small">{fee.voucherNo}</td>
                <td><div className="fw-semibold">{fee.studentName}</div><div className="small text-muted">{fee.regNo}</div></td>
                <td>{fee.semester}</td>
                <td>Rs. {fee.totalAmount.toLocaleString()}</td>
                <td className="text-danger">{calculateLateFee(fee) > 0 ? 'Rs. ' + calculateLateFee(fee).toLocaleString() : '-'}</td>
                <td><StatusBadge status={fee.status} /></td>
                <td>{formatDate(fee.paidOn)}</td>
                <td>
                  {fee.status === 'Unpaid' && (
                    <button className="btn btn-sm btn-outline-success" onClick={function () { handleMarkPaid(fee.id) }}>Mark Paid</button>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default FeesTable

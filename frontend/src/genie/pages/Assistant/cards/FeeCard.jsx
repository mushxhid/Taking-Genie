// FILE: src/genie/pages/Assistant/cards/FeeCard.jsx
// PURPOSE: Fee voucher summary inside the chat.
// PROPS: data (fee voucher + lateFee)

import { Link } from 'react-router-dom'
import StatusBadge from '../../../../shared/components/StatusBadge.jsx'
import { formatDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function FeeCard(props) {
  const fee = props.data
  return (
    <div className="border rounded mt-2 p-2 bg-white small">
      <div className="d-flex justify-content-between mb-1">
        <span className="fw-bold">Voucher {fee.voucherNo}</span>
        <StatusBadge status={fee.status} />
      </div>
      <div>Amount: Rs. {fee.totalAmount.toLocaleString()}</div>
      <div>Due date: {formatDate(fee.dueDate)}</div>
      {fee.lateFee > 0 && <div className="text-danger">Late fee: Rs. {fee.lateFee.toLocaleString()}</div>}
      <Link to="/portal/student/fees" className="btn btn-sm btn-outline-primary mt-2">Open voucher on portal</Link>
    </div>
  )
}

export default FeeCard

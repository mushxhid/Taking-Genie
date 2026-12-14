// FILE: src/portal/pages/admin/Fees/FeeSummary.jsx
// PURPOSE: Totals of collected and pending fee.
// PROPS: fees (list of all vouchers)

import StatCard from '../../../../shared/components/StatCard.jsx'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function FeeSummary(props) {
  let collected = 0
  let pending = 0
  let unpaidCount = 0
  for (const fee of props.fees) {
    if (fee.status === 'Paid') {
      collected = collected + fee.totalAmount
    } else {
      pending = pending + fee.totalAmount
      unpaidCount = unpaidCount + 1
    }
  }

  return (
    <div className="row g-3 mb-3">
      <div className="col-md-4"><StatCard icon="bi-wallet2" label="Fee collected" value={'Rs. ' + collected.toLocaleString()} color="success" /></div>
      <div className="col-md-4"><StatCard icon="bi-hourglass-split" label="Fee pending" value={'Rs. ' + pending.toLocaleString()} color="danger" /></div>
      <div className="col-md-4"><StatCard icon="bi-person-exclamation" label="Students with unpaid fee" value={unpaidCount} color="warning" /></div>
    </div>
  )
}

export default FeeSummary

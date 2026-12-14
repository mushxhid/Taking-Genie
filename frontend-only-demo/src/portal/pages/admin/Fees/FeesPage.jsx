// FILE: src/portal/pages/admin/Fees/FeesPage.jsx
// PURPOSE: Fee vouchers of all students. Admin can filter and mark a voucher as paid.
// SECTIONS: FeeSummary, FeesTable

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import { getAllFees } from '../../../services/feeService.js'
import FeeSummary from './FeeSummary.jsx'
import FeesTable from './FeesTable.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function FeesPage() {
  const [fees, setFees] = useState(getAllFees())
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredFees = []
  for (const fee of fees) {
    if (statusFilter === 'All' || fee.status === statusFilter) {
      filteredFees.push(fee)
    }
  }

  return (
    <div>
      <PageHeader icon="bi-cash-stack" title="Fees" subtitle="Fee vouchers - Fall 2026" />
      <FeeSummary fees={fees} />
      <div className="content-card">
        <div className="btn-group mb-3">
          {['All', 'Paid', 'Unpaid'].map(function (status) {
            return (
              <button key={status} className={statusFilter === status ? 'btn btn-dark' : 'btn btn-outline-dark'} onClick={function () { setStatusFilter(status) }}>
                {status}
              </button>
            )
          })}
        </div>
        <FeesTable fees={filteredFees} onChanged={function () { setFees(getAllFees()) }} />
      </div>
    </div>
  )
}

export default FeesPage

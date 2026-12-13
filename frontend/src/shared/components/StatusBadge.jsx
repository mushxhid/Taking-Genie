// FILE: src/shared/components/StatusBadge.jsx
// PURPOSE: A colored label for a status, e.g. "Paid" (green), "Unpaid" (red).
// PROPS: status (text)

// Which Bootstrap color to use for each status.
const STATUS_COLORS = {
  Paid: 'success',
  Unpaid: 'danger',
  Present: 'success',
  Late: 'warning',
  Leave: 'info',
  Absent: 'danger',
  'Not Marked': 'secondary',
  Submitted: 'success',
  Pending: 'warning',
  Missed: 'danger',
  Accepted: 'success',
  Declined: 'danger',
  Published: 'success',
  Indexed: 'success',
  Active: 'success',
}

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function StatusBadge(props) {
  let color = STATUS_COLORS[props.status]
  if (color === undefined) {
    color = 'secondary'
  }
  return <span className={'badge bg-' + color}>{props.status}</span>
}

export default StatusBadge

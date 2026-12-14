// FILE: src/shared/components/PercentageBar.jsx
// PURPOSE: A small progress bar for attendance %. Red if below 75, green otherwise.
// PROPS: percentage (number)

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function PercentageBar(props) {
  let color = 'bg-success'
  if (props.percentage < 75) {
    color = 'bg-danger'
  }
  return (
    <div className="d-flex align-items-center gap-2">
      <div className="progress flex-grow-1" style={{ height: '8px', minWidth: '80px' }}>
        <div className={'progress-bar ' + color} style={{ width: props.percentage + '%' }}></div>
      </div>
      <span className="small fw-semibold">{props.percentage}%</span>
    </div>
  )
}

export default PercentageBar

// FILE: src/shared/components/StatCard.jsx
// PURPOSE: A small box with a label, a big number and a colored left edge (used on dashboards).
// PROPS: icon, label, value, color (bootstrap color name like "primary", "success")

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function StatCard(props) {
  // The left edge takes the Bootstrap color, e.g. color "danger" -> var(--bs-danger) (red).
  const leftEdgeColor = 'var(--bs-' + props.color + ')'
  return (
    <div className="stat-card" style={{ borderLeftColor: leftEdgeColor }}>
      <div className="d-flex justify-content-between">
        <span className="stat-label">{props.label}</span>
        <i className={'bi ' + props.icon + ' text-secondary'}></i>
      </div>
      <div className="stat-value">{props.value}</div>
    </div>
  )
}

export default StatCard

// FILE: src/genie/pages/Alerts/AlertItem.jsx
// PURPOSE: One alert box (red = danger, yellow = warning, blue = info).
// PROPS: alert ({ level, icon, title, message, link })

import { Link } from 'react-router-dom'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function AlertItem(props) {
  const alert = props.alert
  return (
    <div className={'alert alert-' + alert.level + ' d-flex align-items-start'}>
      <i className={'bi ' + alert.icon + ' fs-4 me-3'}></i>
      <div className="flex-grow-1">
        <div className="fw-bold">{alert.title}</div>
        <div>{alert.message}</div>
      </div>
      {alert.link !== null && (
        <Link to={alert.link} className={'btn btn-sm btn-outline-' + alert.level + ' ms-2 text-nowrap'}>Open</Link>
      )}
    </div>
  )
}

export default AlertItem

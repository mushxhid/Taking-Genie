// FILE: src/home/SystemCard.jsx
// PURPOSE: One panel on the home page that opens a system (Portal or Genie).
// PROPS: type ("portal" or "genie"), logo (image file), title, subtitle, description,
//        points (list of text), link, buttonText
// USED IN: HomePage.jsx

import { Link } from 'react-router-dom'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function SystemCard(props) {
  let panelClass = 'system-panel'
  let buttonClass = 'btn btn-primary'
  if (props.type === 'genie') {
    panelClass = 'system-panel genie'
    buttonClass = 'btn btn-genie'
  }

  return (
    <div className={panelClass}>
      <div className="d-flex align-items-center gap-3 mb-2">
        <img src={props.logo} alt={props.title + ' logo'} className="system-logo" />
        <div>
          <div className="text-muted small text-uppercase">{props.subtitle}</div>
          <h2 className="h4 fw-semibold mt-1 mb-0">{props.title}</h2>
        </div>
      </div>
      <p className="text-muted system-description">{props.description}</p>
      <ul className="small mb-4 ps-3">
        {props.points.map(function (point) {
          return <li key={point}>{point}</li>
        })}
      </ul>
      <Link to={props.link} className={buttonClass}>{props.buttonText}</Link>
    </div>
  )
}

export default SystemCard

// FILE: src/shared/components/CollegeHeader.jsx
// PURPOSE: The navy bar at the very top with the college name (like a real university system).
// PROPS: children (optional things on the right side, e.g. user name + logout)
// USED IN: HomePage, PortalLoginPage, PortalHeader

import { Link } from 'react-router-dom'
import { COLLEGE_NAME, SYSTEM_NAME } from '../collegeInfo.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function CollegeHeader(props) {
  return (
    <header className="portal-header d-flex justify-content-between align-items-center">
      <Link to="/" className="text-white text-decoration-none d-flex align-items-center gap-2">
        <i className="bi bi-mortarboard fs-4"></i>
        <div>
          <div className="college-name">{COLLEGE_NAME}</div>
          <div className="small opacity-75 hide-on-phone">{SYSTEM_NAME}</div>
        </div>
      </Link>
      <div className="d-flex align-items-center gap-2">{props.children}</div>
    </header>
  )
}

export default CollegeHeader

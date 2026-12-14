// FILE: src/portal/components/CollegeHeader.jsx
// PURPOSE: The maroon bar at the very top of the Portal with the college logo and name
//          (like a real university system). Used ONLY in the Portal, not in Genie.
// PROPS: children (optional things on the right side, e.g. user name + logout)
// USED IN: PortalLoginPage, PortalHeader

import { Link } from 'react-router-dom'
import { COLLEGE_NAME, SYSTEM_NAME } from '../../shared/collegeInfo.js'
import collegeLogo from '../../assets/college-logo.png'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function CollegeHeader(props) {
  return (
    <header className="portal-header d-flex justify-content-between align-items-center">
      <Link to="/" className="text-white text-decoration-none d-flex align-items-center gap-2">
        {/* The logo file is imported above, so Vite adds it to the app for us. */}
        <img src={collegeLogo} alt={COLLEGE_NAME + ' logo'} className="college-logo" />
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

// FILE: src/portal/layout/PortalHeader.jsx
// PURPOSE: Top bar of the Portal: college name (left); session, Genie link, user and logout (right).
// USED IN: PortalLayout.jsx

import { useNavigate, Link } from 'react-router-dom'
import { getCurrentUser, logout } from '../../shared/services/authService.js'
import { CURRENT_SESSION } from '../../shared/collegeInfo.js'
import CollegeHeader from '../../shared/components/CollegeHeader.jsx'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function PortalHeader() {
  const navigate = useNavigate()
  const user = getCurrentUser()

  // Runs when "Logout" is pressed: forget the user, then go to the Portal login page.
  function handleLogout() {
    logout()
    navigate('/portal/login')
  }

  return (
    <CollegeHeader>
      <span className="small opacity-75 me-2 hide-on-phone">Session: {CURRENT_SESSION}</span>
      {user.role !== 'admin' && (
        <Link to="/genie" className="btn btn-sm btn-outline-light">Talkly Genie</Link>
      )}
      <span className="small ms-2 text-end hide-on-phone">
        {user.name}
        <span className="d-block opacity-75 text-capitalize">{user.role}</span>
      </span>
      <button className="btn btn-sm btn-light ms-2" onClick={handleLogout}>Logout</button>
    </CollegeHeader>
  )
}

export default PortalHeader

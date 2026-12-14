// FILE: src/portal/layout/PortalHeader.jsx
// PURPOSE: Top bar of the Portal: college logo and name (left); session, Genie link, user and logout (right).
// USED IN: PortalLayout.jsx

import { useNavigate, Link } from 'react-router-dom'
import { getCurrentUser, logout } from '../../shared/services/authService.js'
import { CURRENT_SESSION } from '../../shared/collegeInfo.js'
import CollegeHeader from '../components/CollegeHeader.jsx'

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
      {/* gap-3 keeps clear space between the parts on the right (same as the Genie bar) */}
      <div className="d-flex align-items-center gap-3">
        <span className="small opacity-75 hide-on-phone">
          <i className="bi bi-calendar3 me-1"></i>Session: {CURRENT_SESSION}
        </span>
        {user.role !== 'admin' && (
          <Link to="/genie" className="btn btn-sm btn-outline-light">
            <i className="bi bi-mic me-1"></i>Talkly Genie
          </Link>
        )}
        {/* User name + role, with thin lines on both sides ("on-dark" = light lines for the maroon bar) */}
        <div className="header-user on-dark hide-on-phone">
          <i className="bi bi-person-circle fs-4"></i>
          <div className="lh-sm">
            <div className="small fw-semibold">{user.name}</div>
            <div className="small opacity-75 text-capitalize">{user.role}</div>
          </div>
        </div>
        <button className="btn btn-sm btn-light" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-1"></i>Logout
        </button>
      </div>
    </CollegeHeader>
  )
}

export default PortalHeader

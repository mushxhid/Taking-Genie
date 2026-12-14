// FILE: src/genie/layout/GenieHeader.jsx
// PURPOSE: Top bar of Talkly Genie: name (left); Portal link, user and logout (right).
// USED IN: GenieLayout.jsx

import { Link, useNavigate } from 'react-router-dom'
import { getCurrentUser, logout } from '../../shared/services/authService.js'
import GenieBrand from './GenieBrand.jsx'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function GenieHeader() {
  const navigate = useNavigate()
  const user = getCurrentUser()

  // Runs when "Logout" is pressed: forget the user, then go to the Genie login page.
  function handleLogout() {
    logout()
    navigate('/genie/login')
  }

  return (
    <header className="genie-header d-flex justify-content-between align-items-center">
      <GenieBrand />
      {/* gap-3 keeps clear space between the three parts on the right */}
      <div className="d-flex align-items-center gap-3">
        <Link to={'/portal/' + user.role} className="btn btn-sm btn-outline-secondary">
          <i className="bi bi-building me-1"></i>Campus Portal
        </Link>
        {/* User name + role, with a thin line on its left to separate it from the button */}
        <div className="header-user hide-on-phone">
          <i className="bi bi-person-circle fs-4 text-secondary"></i>
          <div className="lh-sm">
            <div className="small fw-semibold">{user.name}</div>
            <div className="small text-muted text-capitalize">{user.role}</div>
          </div>
        </div>
        <button className="btn btn-sm btn-outline-dark" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-1"></i>Logout
        </button>
      </div>
    </header>
  )
}

export default GenieHeader

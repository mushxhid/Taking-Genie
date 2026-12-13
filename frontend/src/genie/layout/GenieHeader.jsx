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
      <div className="d-flex align-items-center gap-2">
        <Link to={'/portal/' + user.role} className="btn btn-sm btn-outline-secondary">Campus Portal</Link>
        <span className="small ms-2 text-end hide-on-phone">
          {user.name}
          <span className="d-block text-muted text-capitalize">{user.role}</span>
        </span>
        <button className="btn btn-sm btn-outline-dark ms-2" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  )
}

export default GenieHeader

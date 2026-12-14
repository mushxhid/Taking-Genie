// FILE: src/portal/pages/Login/PortalLoginPage.jsx
// PURPOSE: Login page of the Campus Portal (admin, teacher, student).
//          After login, each role goes to its own dashboard.

import { useNavigate, Link } from 'react-router-dom'
import CollegeHeader from '../../components/CollegeHeader.jsx'
import { COLLEGE_NAME } from '../../../shared/collegeInfo.js'
import collegeLogo from '../../../assets/college-logo.png'
import LoginForm from '../../../shared/components/LoginForm.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function PortalLoginPage() {
  const navigate = useNavigate()

  // Called after a successful login: open the dashboard of the user's role.
  function goToDashboard(user) {
    // admin -> /portal/admin, teacher -> /portal/teacher, student -> /portal/student
    navigate('/portal/' + user.role)
  }

  return (
    <div>
      {/* Things inside CollegeHeader are shown on the right side of the maroon bar */}
      <CollegeHeader>
        <Link to="/" className="btn btn-sm btn-outline-light">
          <i className="bi bi-arrow-left me-1"></i>Back to home
        </Link>
      </CollegeHeader>
      <div className="login-page">
        <div className="login-box">
          <div className="text-center mb-3">
            <img src={collegeLogo} alt={COLLEGE_NAME + ' logo'} className="login-logo" />
            <div className="fw-semibold mt-2">{COLLEGE_NAME}</div>
          </div>
          <h1 className="h5 fw-semibold mb-1">Sign in to Campus Portal</h1>
          <p className="text-muted small mb-4">Use your college email or registration number.</p>
          <LoginForm roles={['admin', 'teacher', 'student']} onLoginSuccess={goToDashboard} buttonClass="btn-primary" />
        </div>
      </div>
    </div>
  )
}

export default PortalLoginPage

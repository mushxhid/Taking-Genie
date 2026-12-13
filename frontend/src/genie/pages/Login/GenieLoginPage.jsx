// FILE: src/genie/pages/Login/GenieLoginPage.jsx
// PURPOSE: Login page of Talkly Genie (students and teachers, same accounts as the Portal).

import { useNavigate, Link } from 'react-router-dom'
import GenieBrand from '../../layout/GenieBrand.jsx'
import LoginForm from '../../../shared/components/LoginForm.jsx'
import genieLogo from '../../../assets/genie-logo.png'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function GenieLoginPage() {
  const navigate = useNavigate()

  return (
    <div>
      {/* Top bar: logo + name on the left, "Back to home" on the right */}
      <header className="genie-header d-flex justify-content-between align-items-center">
        <GenieBrand />
        <Link to="/" className="btn btn-sm btn-outline-secondary">
          <i className="bi bi-arrow-left me-1"></i>Back to home
        </Link>
      </header>
      <div className="login-page">
        <div className="login-box">
          <div className="text-center mb-3">
            <img src={genieLogo} alt="Talkly Genie" className="genie-login-logo" />
          </div>
          {/* The logo already shows the name "Talkly Genie", so the heading does not repeat it */}
          <h1 className="h5 fw-semibold mb-1">Welcome back</h1>
          <p className="text-muted small mb-4">Sign in with the same account you use on the Campus Portal.</p>
          <LoginForm roles={['student', 'teacher']} onLoginSuccess={function () { navigate('/genie') }} buttonClass="btn-genie" />
        </div>
      </div>
    </div>
  )
}

export default GenieLoginPage

// FILE: src/genie/pages/Login/GenieLoginPage.jsx
// PURPOSE: Login page of Talkly Genie (students and teachers, same accounts as the Portal).

import { useNavigate, Link } from 'react-router-dom'
import GenieBrand from '../../layout/GenieBrand.jsx'
import LoginForm from '../../../shared/components/LoginForm.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function GenieLoginPage() {
  const navigate = useNavigate()

  return (
    <div>
      <header className="genie-header"><GenieBrand /></header>
      <div className="login-page">
        <div className="login-box">
          <h1 className="h5 fw-semibold mb-1">Sign in to Talkly Genie</h1>
          <p className="text-muted small mb-4">Use the same account you use on the Campus Portal.</p>
          <LoginForm roles={['student', 'teacher']} onLoginSuccess={function () { navigate('/genie') }} buttonClass="btn-genie" />
          <div className="mt-3 small">
            <Link to="/">Back to home</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GenieLoginPage

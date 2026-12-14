// FILE: src/home/HomeFooter.jsx
// PURPOSE: Bottom part of the home page: the college name and a link to "How the system works".
// USED IN: HomePage.jsx

import { Link } from 'react-router-dom'
import { COLLEGE_NAME } from '../shared/collegeInfo.js'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function HomeFooter() {
  return (
    <div className="container border-top py-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
      <span className="text-muted small">
        Talkly Genie - Final Year Project, {COLLEGE_NAME}
      </span>
      <Link to="/genie/how-it-works" className="btn btn-sm btn-outline-secondary">How the system works</Link>
    </div>
  )
}

export default HomeFooter

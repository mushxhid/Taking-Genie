// FILE: src/genie/layout/GenieBrand.jsx
// PURPOSE: The Talkly Genie name with its small square "T" mark (top-left of Genie pages).
// USED IN: GenieHeader, GenieLoginPage

import { Link } from 'react-router-dom'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function GenieBrand() {
  return (
    <Link to="/genie" className="d-inline-flex align-items-center gap-2 text-decoration-none text-dark">
      <span className="brand-mark">T</span>
      <span className="fw-semibold">Talkly Genie</span>
    </Link>
  )
}

export default GenieBrand

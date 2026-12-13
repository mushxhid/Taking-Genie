// FILE: src/genie/layout/GenieBrand.jsx
// PURPOSE: The Talkly Genie logo + name + short line (top-left of Genie pages, same look as the home bar).
// USED IN: GenieHeader, GenieLoginPage, HowItWorksPage

import { Link } from 'react-router-dom'
import genieIcon from '../../assets/genie-icon.png'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function GenieBrand() {
  return (
    <Link to="/genie" className="d-inline-flex align-items-center gap-2 text-decoration-none text-dark">
      <img src={genieIcon} alt="Talkly Genie logo" className="genie-icon large" />
      {/* Name + small line under it, like the home page bar */}
      <div>
        <div className="fw-semibold">Talkly Genie</div>
        <div className="small text-muted hide-on-phone">AI Voice Assistant for Campus</div>
      </div>
    </Link>
  )
}

export default GenieBrand

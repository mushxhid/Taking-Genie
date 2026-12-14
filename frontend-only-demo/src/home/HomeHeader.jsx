// FILE: src/home/HomeHeader.jsx
// PURPOSE: Top bar of the home page with the Talkly Genie logo and the project name.
//          (The college logo and name are shown only inside the Portal.)
// USED IN: HomePage.jsx

import { Link } from 'react-router-dom'
import { SYSTEM_NAME } from '../shared/collegeInfo.js'
import genieIcon from '../assets/genie-icon.png'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function HomeHeader() {
  return (
    <header className="home-header d-flex align-items-center">
      <Link to="/" className="text-dark text-decoration-none d-flex align-items-center gap-2">
        {/* The BLACK logo is used here because the bar is white */}
        <img src={genieIcon} alt="Talkly Genie logo" className="genie-icon large" />
        <div>
          <div className="fw-semibold">Talkly Genie - Final Year Project</div>
          <div className="small text-muted hide-on-phone">{SYSTEM_NAME} + AI Voice Assistant</div>
        </div>
      </Link>
    </header>
  )
}

export default HomeHeader

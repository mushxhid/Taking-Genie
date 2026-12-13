// FILE: src/home/HomeHeader.jsx
// PURPOSE: Plain top bar of the home page with the project name.
//          (The college logo and name are shown only inside the Portal.)
// USED IN: HomePage.jsx

import { Link } from 'react-router-dom'
import { SYSTEM_NAME } from '../shared/collegeInfo.js'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function HomeHeader() {
  return (
    <header className="portal-header d-flex align-items-center">
      <Link to="/" className="text-white text-decoration-none d-flex align-items-center gap-2">
        <i className="bi bi-mortarboard fs-4"></i>
        <div>
          <div className="college-name">Talkly Genie - Final Year Project</div>
          <div className="small opacity-75 hide-on-phone">{SYSTEM_NAME} + AI Voice Assistant</div>
        </div>
      </Link>
    </header>
  )
}

export default HomeHeader

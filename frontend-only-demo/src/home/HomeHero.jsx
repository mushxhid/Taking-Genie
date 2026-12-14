// FILE: src/home/HomeHero.jsx
// PURPOSE: The white introduction block at the top of the home page.
// USED IN: HomePage.jsx

import { PROGRAM_NAME } from '../shared/collegeInfo.js'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function HomeHero() {
  return (
    <div className="home-intro">
      <div className="container">
        <div className="text-muted small mb-1">Final Year Project 2026 &middot; {PROGRAM_NAME}</div>
        <h1 className="h2 fw-semibold mb-2">Talkly Genie</h1>
        <p className="mb-0 text-muted" style={{ maxWidth: '640px' }}>
          A voice assistant for students and teachers that understands Roman Urdu and English.
          It answers questions from college documents and does everyday tasks on the campus system.
        </p>
      </div>
    </div>
  )
}

export default HomeHero

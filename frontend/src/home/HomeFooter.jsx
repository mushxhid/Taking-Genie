// FILE: src/home/HomeFooter.jsx
// PURPOSE: Bottom part of the home page: short note about the demo data + reset button.
// USED IN: HomePage.jsx

import { Link } from 'react-router-dom'
import ResetDataButton from '../shared/components/ResetDataButton.jsx'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function HomeFooter() {
  return (
    <div className="container border-top py-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
      <span className="text-muted small">
        All names, marks and records are sample data. Changes are saved in this browser only.
      </span>
      <span className="d-flex gap-2">
        <Link to="/genie/how-it-works" className="btn btn-sm btn-outline-secondary">How the system works</Link>
        <ResetDataButton />
      </span>
    </div>
  )
}

export default HomeFooter

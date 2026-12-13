// FILE: src/shared/components/ResetDataButton.jsx
// PURPOSE: A button that removes all changes and brings back the original sample data.
// USED IN: HomeFooter, PortalSidebar

import { resetDatabase } from '../../database/fakeDatabase.js'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function ResetDataButton() {
  // Runs when the button is pressed: ask first, then bring back the original sample data.
  function handleReset() {
    const isSure = window.confirm('All your changes will be removed and the original sample data will come back. Continue?')
    if (isSure) {
      resetDatabase()
      window.location.reload()
    }
  }

  return (
    <button className="btn btn-sm btn-outline-secondary" onClick={handleReset}>
      <i className="bi bi-arrow-counterclockwise"></i> Reset Demo Data
    </button>
  )
}

export default ResetDataButton

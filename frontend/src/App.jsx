// FILE: src/App.jsx
// PURPOSE: The main router. Our project has TWO separate systems:
//            1. /portal/...  -> Campus Portal (our mock university CRM / LMS)
//            2. /genie/...   -> Talkly Genie (the AI voice assistant = our FYP)
//          Each system has its own routes file, so they stay separate.

import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './home/HomePage.jsx'
import PortalRoutes from './portal/PortalRoutes.jsx'
import GenieRoutes from './genie/GenieRoutes.jsx'

// Routes component: decides which page to show for each web address (URL).
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {/* "/*" means: every page that starts with /portal/ is handled by PortalRoutes */}
      <Route path="/portal/*" element={<PortalRoutes />} />
      <Route path="/genie/*" element={<GenieRoutes />} />
      {/* "*" = any other address (e.g. a typing mistake): go back to the home page */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App

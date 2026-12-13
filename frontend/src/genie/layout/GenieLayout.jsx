// FILE: src/genie/layout/GenieLayout.jsx
// PURPOSE: The frame around every Genie page: header (top), menu (left), page content (right).
//          <Outlet /> is where React Router shows the current page.
// USED IN: GenieRoutes.jsx

import { Outlet } from 'react-router-dom'
import GenieHeader from './GenieHeader.jsx'
import GenieSidebar from './GenieSidebar.jsx'

// Layout component: draws the frame (header + menu) and puts the current page inside it.
function GenieLayout() {
  return (
    <div>
      <GenieHeader />
      <div className="app-shell">
        <GenieSidebar />
        <main className="main-area">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default GenieLayout

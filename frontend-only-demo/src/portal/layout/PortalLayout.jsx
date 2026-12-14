// FILE: src/portal/layout/PortalLayout.jsx
// PURPOSE: The frame around every Portal page: header (top), menu (left), page content (right).
//          <Outlet /> is the place where React Router shows the current page.
// USED IN: PortalRoutes.jsx

import { Outlet } from 'react-router-dom'
import PortalHeader from './PortalHeader.jsx'
import PortalSidebar from './PortalSidebar.jsx'

// Layout component: draws the frame (header + menu) and puts the current page inside it.
function PortalLayout() {
  return (
    <div>
      <PortalHeader />
      <div className="app-shell">
        <PortalSidebar />
        <main className="main-area">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default PortalLayout

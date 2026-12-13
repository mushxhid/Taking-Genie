// FILE: src/portal/layout/PortalSidebar.jsx
// PURPOSE: The menu on the left side of the Portal. Shows links for the user's role,
//          and a "Reset Demo Data" button at the bottom.
//          On phones the menu is closed and opens with the "Menu" button.
// USED IN: PortalLayout.jsx

import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { getCurrentUser } from '../../shared/services/authService.js'
import ResetDataButton from '../../shared/components/ResetDataButton.jsx'
import MenuToggleButton from '../../shared/components/MenuToggleButton.jsx'
import { ADMIN_LINKS, TEACHER_LINKS, STUDENT_LINKS } from './sidebarLinks.js'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function PortalSidebar() {
  const user = getCurrentUser()
  const [isOpen, setIsOpen] = useState(false) // only matters on phones

  let links = STUDENT_LINKS
  let menuTitle = 'Student Menu'
  if (user.role === 'admin') {
    links = ADMIN_LINKS
    menuTitle = 'Administration'
  }
  if (user.role === 'teacher') {
    links = TEACHER_LINKS
    menuTitle = 'Faculty Menu'
  }

  let menuClass = 'side-menu'
  if (isOpen) {
    menuClass = 'side-menu open'
  }

  return (
    <nav className={menuClass}>
      <MenuToggleButton isOpen={isOpen} onClick={function () { setIsOpen(!isOpen) }} />
      <div className="side-menu-title">{menuTitle}</div>
      <div className="side-menu-links">
        {links.map(function (link) {
          return (
            // "end" makes the Dashboard link active only on its exact path.
            // Clicking a link closes the menu (on phones).
            <NavLink key={link.path} to={link.path} end className="sidebar-link" onClick={function () { setIsOpen(false) }}>
              <i className={'bi ' + link.icon + ' me-2'}></i>
              {link.label}
            </NavLink>
          )
        })}
      </div>
      <div className="px-3 pt-3 reset-area">
        <ResetDataButton />
      </div>
    </nav>
  )
}

export default PortalSidebar

// FILE: src/genie/layout/GenieSidebar.jsx
// PURPOSE: White menu on the left of Talkly Genie. Teacher-only links are hidden from students.
//          On phones the menu is closed and opens with the "Menu" button.
// USED IN: GenieLayout.jsx

import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { getCurrentUser } from '../../shared/services/authService.js'
import MenuToggleButton from '../../shared/components/MenuToggleButton.jsx'
import { GENIE_LINKS } from './genieLinks.js'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function GenieSidebar() {
  const user = getCurrentUser()
  const [isOpen, setIsOpen] = useState(false) // only matters on phones

  let menuClass = 'side-menu genie-menu'
  if (isOpen) {
    menuClass = 'side-menu genie-menu open'
  }

  return (
    <nav className={menuClass}>
      <MenuToggleButton isOpen={isOpen} onClick={function () { setIsOpen(!isOpen) }} />
      <div className="side-menu-title">Menu</div>
      <div className="side-menu-links">
        {GENIE_LINKS.map(function (link) {
          if (link.onlyFor !== null && link.onlyFor !== user.role) {
            return null
          }
          return (
            <NavLink key={link.path} to={link.path} end className="sidebar-link" onClick={function () { setIsOpen(false) }}>
              <i className={'bi ' + link.icon + ' me-2'}></i>{link.label}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}

export default GenieSidebar

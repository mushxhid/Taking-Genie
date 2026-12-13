// FILE: src/shared/components/RequireLogin.jsx
// PURPOSE: Protects pages. If nobody is logged in, or the user has the wrong role,
//          it sends the user to the login page. Otherwise it shows the page.
// PROPS: allowedRoles (e.g. ["admin"]), loginPath (e.g. "/portal/login"), children (the page)

import { Navigate } from 'react-router-dom'
import { getCurrentUser } from '../services/authService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function RequireLogin(props) {
  const user = getCurrentUser()

  if (user === null) {
    return <Navigate to={props.loginPath} />
  }
  if (!props.allowedRoles.includes(user.role)) {
    return <Navigate to={props.loginPath} />
  }
  return props.children
}

export default RequireLogin

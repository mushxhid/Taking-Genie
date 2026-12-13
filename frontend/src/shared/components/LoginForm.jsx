// FILE: src/shared/components/LoginForm.jsx
// PURPOSE: The login form used by BOTH systems (Portal and Genie).
//          The user picks a role, types username + password and presses Login.
// PROPS: roles (e.g. ["admin", "teacher", "student"]), onLoginSuccess(user),
//        buttonClass (e.g. "btn-primary" for the Portal, "btn-genie" for Genie)

import { useState } from 'react'
import { login } from '../services/authService.js'
import DemoAccounts from './DemoAccounts.jsx'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function LoginForm(props) {
  const [role, setRole] = useState(props.roles[0])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  // Runs when "Sign in" is pressed: check the username and password.
  function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    const user = login(role, username, password)
    if (user === null) {
      setErrorMessage('Wrong username or password. Please try again.')
      return
    }
    props.onLoginSuccess(user)
  }

  // Called when the user clicks one of the demo accounts.
  function fillDemoAccount(demoRole, demoUsername, demoPassword) {
    setRole(demoRole)
    setUsername(demoUsername)
    setPassword(demoPassword)
    setErrorMessage('')
  }

  let usernameLabel = 'Email'
  if (role === 'student') {
    usernameLabel = 'Registration No (e.g. 2025-FLC-01)'
  }

  return (
    <form onSubmit={handleSubmit}>
      <label className="form-label">Sign in as</label>
      <select className="form-select mb-3 text-capitalize" value={role} onChange={function (event) { setRole(event.target.value) }}>
        {props.roles.map(function (roleName) {
          return <option key={roleName} value={roleName}>{roleName}</option>
        })}
      </select>

      <label className="form-label">{usernameLabel}</label>
      <input className="form-control mb-3" value={username} onChange={function (event) { setUsername(event.target.value) }} required />

      <label className="form-label">Password</label>
      <input type="password" className="form-control mb-3" value={password} onChange={function (event) { setPassword(event.target.value) }} required />

      {errorMessage !== '' && <div className="alert alert-danger py-2">{errorMessage}</div>}

      <button type="submit" className={'btn w-100 ' + props.buttonClass}>
        Sign in
      </button>

      <DemoAccounts roles={props.roles} onPick={fillDemoAccount} />
    </form>
  )
}

export default LoginForm

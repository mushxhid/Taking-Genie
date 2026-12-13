// FILE: src/shared/components/DemoAccounts.jsx
// PURPOSE: Shows ready-made demo accounts under the login form.
//          Clicking one fills the form, so the demo is quick during the viva.
// PROPS: roles (which roles to show), onPick(role, username, password)

const DEMO_ACCOUNTS = [
  { role: 'admin', username: 'admin@campus.demo', password: 'admin123', note: 'Admin Office' },
  { role: 'teacher', username: 'ali.raza@campus.demo', password: 'teacher123', note: 'Mr. Ali Raza' },
  { role: 'student', username: '2025-FLC-01', password: 'student123', note: '3rd semester' },
  { role: 'student', username: '2023-FLC-01', password: 'student123', note: '7th semester' },
]

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function DemoAccounts(props) {
  return (
    <div className="mt-4 pt-3 border-top">
      <div className="small text-muted mb-2">Demo accounts (click to fill)</div>
      <table className="table table-sm table-hover small mb-0">
        <tbody>
          {DEMO_ACCOUNTS.map(function (account) {
            if (!props.roles.includes(account.role)) {
              return null
            }
            return (
              <tr
                key={account.username}
                style={{ cursor: 'pointer' }}
                onClick={function () { props.onPick(account.role, account.username, account.password) }}
              >
                <td className="text-capitalize text-muted">{account.role}</td>
                <td>{account.username}</td>
                <td className="text-muted text-end">{account.note}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default DemoAccounts

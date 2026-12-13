// FILE: src/genie/pages/Alerts/AlertsPage.jsx
// PURPOSE: PROACTIVE ACADEMIC INTERVENTION - Genie checks the user's data by itself
//          and shows warnings + advice (no question needed).
// SECTIONS: AlertItem (repeated), CalendarExportCard

import PageHeader from '../../../shared/components/PageHeader.jsx'
import EmptyState from '../../../shared/components/EmptyState.jsx'
import { getCurrentUser } from '../../../shared/services/authService.js'
import { getAlerts } from '../../services/alertService.js'
import { speak } from '../../services/voiceService.js'
import AlertItem from './AlertItem.jsx'
import CalendarExportCard from './CalendarExportCard.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function AlertsPage() {
  const user = getCurrentUser()
  const alerts = getAlerts(user)

  // Reads a short summary of all alerts aloud.
  function readAlertsAloud() {
    let text = 'Aap ke liye ' + alerts.length + ' alerts hain. '
    for (const alert of alerts) {
      text = text + alert.title + '. '
    }
    speak(text, 1)
  }

  return (
    <div>
      <PageHeader icon="bi-bell" title="Smart Alerts" subtitle="Genie checked your record and found these things for you">
        <button className="btn btn-outline-dark" onClick={readAlertsAloud} disabled={alerts.length === 0}>
          <i className="bi bi-volume-up"></i> Read aloud
        </button>
      </PageHeader>
      <div className="row g-3">
        <div className="col-lg-8">
          {alerts.length === 0 && <div className="content-card"><EmptyState icon="bi-emoji-smile" message="Sab theek hai! Koi alert nahi." /></div>}
          {alerts.map(function (alert, index) {
            return <AlertItem key={index} alert={alert} />
          })}
        </div>
        <div className="col-lg-4">
          <CalendarExportCard />
        </div>
      </div>
    </div>
  )
}

export default AlertsPage

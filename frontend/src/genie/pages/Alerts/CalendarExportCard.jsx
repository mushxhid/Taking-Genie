// FILE: src/genie/pages/Alerts/CalendarExportCard.jsx
// PURPOSE: Button to download the weekly classes as a calendar file, so the phone
//          reminds the user 15 minutes before each class (automated class reminders).

import { getCurrentUser } from '../../../shared/services/authService.js'
import { getMyWeekTimetable } from '../../services/portalAdapter.js'
import { downloadCalendarFile } from '../../services/calendarService.js'

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function CalendarExportCard() {
  const slots = getMyWeekTimetable(getCurrentUser())

  return (
    <div className="content-card">
      <h6 className="fw-bold"><i className="bi bi-calendar-plus me-2"></i>Class Reminders</h6>
      <p className="small text-muted">
        Apni {slots.length} weekly classes ko phone ya Google Calendar mein add karein. Har class se 15 minute pehle reminder aayega.
      </p>
      <button className="btn w-100 btn-genie" onClick={function () { downloadCalendarFile(slots) }}>
        <i className="bi bi-download"></i> Download calendar (.ics)
      </button>
    </div>
  )
}

export default CalendarExportCard

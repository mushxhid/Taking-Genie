// FILE: src/portal/pages/teacher/Attendance/MarkAttendancePage.jsx
// PURPOSE: Teacher picks a course and a date, then marks each student present or absent.
// SECTIONS: OfferingSelector + date box, AttendanceSheet

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import OfferingSelector from '../../../components/OfferingSelector.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getOfferingsForTeacher, describeOffering } from '../../../services/courseService.js'
import { getTodayDate } from '../../../../shared/utils/dateUtils.js'
import AttendanceSheet from './AttendanceSheet.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function MarkAttendancePage() {
  const user = getCurrentUser()

  // Make a readable list of the teacher's courses for the dropdown.
  const myOfferings = []
  for (const offering of getOfferingsForTeacher(user.id)) {
    myOfferings.push(describeOffering(offering.id))
  }

  const [offeringId, setOfferingId] = useState(myOfferings[0].offeringId)
  const [dateText, setDateText] = useState(getTodayDate())

  return (
    <div>
      <PageHeader icon="bi-check2-square" title="Mark Attendance" subtitle="Untick the students who are absent, then press Save" />
      <div className="content-card">
        <div className="row g-2 mb-3">
          <div className="col-md-8">
            <OfferingSelector offerings={myOfferings} selectedId={offeringId} onSelect={setOfferingId} />
          </div>
          <div className="col-md-4">
            <input type="date" className="form-control" value={dateText} onChange={function (e) { setDateText(e.target.value) }} />
          </div>
        </div>
        {/* "key" makes React start a fresh sheet when the course or date changes */}
        <AttendanceSheet key={offeringId + dateText} offeringId={offeringId} dateText={dateText} />
      </div>
    </div>
  )
}

export default MarkAttendancePage

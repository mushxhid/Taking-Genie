// FILE: src/portal/pages/teacher/Marks/EnterMarksPage.jsx
// PURPOSE: Teacher picks a course and types marks of every student.
// SECTIONS: OfferingSelector, MarksSheet

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import OfferingSelector from '../../../components/OfferingSelector.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getOfferingsForTeacher, describeOffering } from '../../../services/courseService.js'
import MarksSheet from './MarksSheet.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function EnterMarksPage() {
  const user = getCurrentUser()

  const myOfferings = []
  for (const offering of getOfferingsForTeacher(user.id)) {
    myOfferings.push(describeOffering(offering.id))
  }

  const [offeringId, setOfferingId] = useState(myOfferings[0].offeringId)

  return (
    <div>
      <PageHeader icon="bi-pencil-square" title="Enter Marks" subtitle="Quiz (5+5) + Assignment (5+5) + Mid (30) + Final (50) = 100" />
      <div className="content-card">
        <div className="mb-3">
          <OfferingSelector offerings={myOfferings} selectedId={offeringId} onSelect={setOfferingId} />
        </div>
        <MarksSheet key={offeringId} offeringId={offeringId} />
      </div>
    </div>
  )
}

export default EnterMarksPage

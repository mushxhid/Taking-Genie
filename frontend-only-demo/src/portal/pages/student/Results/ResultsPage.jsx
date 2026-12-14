// FILE: src/portal/pages/student/Results/ResultsPage.jsx
// PURPOSE: Current semester marks + transcript of past semesters with CGPA.
// SECTIONS: CurrentMarksTable, TranscriptTable

import PageHeader from '../../../../shared/components/PageHeader.jsx'
import CurrentMarksTable from '../../../components/CurrentMarksTable.jsx'
import TranscriptTable from '../../../components/TranscriptTable.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getMarksForStudent, getTranscript, getCgpa } from '../../../services/marksService.js'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function ResultsPage() {
  const studentId = getCurrentUser().id
  const cgpa = getCgpa(studentId)

  return (
    <div>
      <PageHeader icon="bi-award" title="Marks & Results" subtitle="Current semester marks and your transcript">
        <span className="badge bg-primary fs-6 p-2">CGPA: {cgpa === null ? 'N/A' : cgpa.toFixed(2)}</span>
      </PageHeader>
      <div className="content-card">
        <h6 className="fw-bold mb-3">Fall 2026 - Current Semester</h6>
        <CurrentMarksTable rows={getMarksForStudent(studentId)} />
      </div>
      <div className="content-card">
        <h6 className="fw-bold mb-3">Transcript</h6>
        <TranscriptTable semesters={getTranscript(studentId)} />
      </div>
    </div>
  )
}

export default ResultsPage

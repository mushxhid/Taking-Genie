// FILE: src/genie/pages/Documents/DocumentsPage.jsx
// PURPOSE: INTERACTIVE DOCUMENT RAG - documents Genie uses to answer questions
//          (handbook, syllabus, slides, past papers). Users can upload more.
// SECTIONS: UploadDocumentForm, DocumentsTable

import { useState } from 'react'
import PageHeader from '../../../shared/components/PageHeader.jsx'
import { getDocuments } from '../../services/documentService.js'
import UploadDocumentForm from './UploadDocumentForm.jsx'
import DocumentsTable from './DocumentsTable.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function DocumentsPage() {
  const [documents, setDocuments] = useState(getDocuments())

  return (
    <div>
      <PageHeader icon="bi-file-earmark-pdf" title="Documents (RAG)" subtitle="Genie answers policy and course questions ONLY from these documents" />
      <div className="alert alert-light border small">
        <i className="bi bi-lightbulb text-warning"></i> Try asking on the Assistant page:
        <i> "What are the main steps of merge sort in lecture 4 slide 12?"</i> or <i>"How many books can I borrow from the library?"</i>
      </div>
      <div className="row g-3">
        <div className="col-lg-4"><UploadDocumentForm onUploaded={function () { setDocuments(getDocuments()) }} /></div>
        <div className="col-lg-8"><DocumentsTable documents={documents} /></div>
      </div>
    </div>
  )
}

export default DocumentsPage

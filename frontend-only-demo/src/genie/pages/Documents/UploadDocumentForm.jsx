// FILE: src/genie/pages/Documents/UploadDocumentForm.jsx
// PURPOSE: Form to upload a PDF (title, type, file).
//          Demo: only the details are saved; the backend will read and index the PDF.
// PROPS: onUploaded()

import { useState } from 'react'
import { getCurrentUser } from '../../../shared/services/authService.js'
import { addDocument, DOCUMENT_TYPES } from '../../services/documentService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function UploadDocumentForm(props) {
  const [title, setTitle] = useState('')
  const [type, setType] = useState(DOCUMENT_TYPES[0])
  const [file, setFile] = useState(null)

  // Runs when the form is sent: save the document details, then clear the form.
  function handleSubmit(event) {
    event.preventDefault()
    addDocument(title, file.name, type, getCurrentUser().name)
    setTitle('')
    event.target.reset() // clears the file box
    setFile(null)
    props.onUploaded()
  }

  return (
    <form className="content-card" onSubmit={handleSubmit}>
      <h6 className="fw-bold mb-3"><i className="bi bi-cloud-upload me-2"></i>Upload Document</h6>
      <label className="form-label">Title</label>
      <input className="form-control mb-2" placeholder="e.g. Lecture 5 - Trees" value={title} onChange={function (e) { setTitle(e.target.value) }} required />
      <label className="form-label">Type</label>
      <select className="form-select mb-2" value={type} onChange={function (e) { setType(e.target.value) }}>
        {DOCUMENT_TYPES.map(function (each) {
          return <option key={each}>{each}</option>
        })}
      </select>
      <label className="form-label">PDF File</label>
      <input type="file" accept=".pdf" className="form-control mb-3" onChange={function (e) { setFile(e.target.files[0]) }} required />
      <button type="submit" className="btn w-100 btn-genie">
        <i className="bi bi-upload"></i> Upload
      </button>
    </form>
  )
}

export default UploadDocumentForm

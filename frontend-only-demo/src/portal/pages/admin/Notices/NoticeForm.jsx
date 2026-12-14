// FILE: src/portal/pages/admin/Notices/NoticeForm.jsx
// PURPOSE: Form to post a new notice.
// PROPS: onPosted() - called after the notice is saved

import { useState } from 'react'
import { addNotice } from '../../../services/noticeService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function NoticeForm(props) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('General')
  const [text, setText] = useState('')

  // Runs when the form is sent: save the notice, clear the boxes, refresh the list.
  function handleSubmit(event) {
    event.preventDefault()
    addNotice(title, category, text)
    setTitle('')
    setText('')
    props.onPosted()
  }

  return (
    <form className="content-card" onSubmit={handleSubmit}>
      <h6 className="fw-bold mb-3"><i className="bi bi-plus-circle me-2"></i>Post Notice</h6>
      <label className="form-label">Title</label>
      <input className="form-control mb-2" value={title} onChange={function (e) { setTitle(e.target.value) }} required />
      <label className="form-label">Category</label>
      <select className="form-select mb-2" value={category} onChange={function (e) { setCategory(e.target.value) }}>
        <option>General</option>
        <option>Academic</option>
        <option>Exams</option>
        <option>Events</option>
        <option>Fee</option>
      </select>
      <label className="form-label">Details</label>
      <textarea className="form-control mb-3" rows="4" value={text} onChange={function (e) { setText(e.target.value) }} required></textarea>
      <button type="submit" className="btn btn-primary w-100"><i className="bi bi-send"></i> Post</button>
    </form>
  )
}

export default NoticeForm

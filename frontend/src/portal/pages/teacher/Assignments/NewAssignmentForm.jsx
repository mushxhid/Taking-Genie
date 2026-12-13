// FILE: src/portal/pages/teacher/Assignments/NewAssignmentForm.jsx
// PURPOSE: Form to create a new assignment for one of the teacher's courses.
// PROPS: offerings (teacher's courses), onCreated()

import { useState } from 'react'
import OfferingSelector from '../../../components/OfferingSelector.jsx'
import { addAssignment } from '../../../services/assignmentService.js'
import { addDays, getTodayDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function NewAssignmentForm(props) {
  const [offeringId, setOfferingId] = useState(props.offerings[0].offeringId)
  const [title, setTitle] = useState('Assignment 3')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState(addDays(getTodayDate(), 7))

  // Runs when the form is sent: save the assignment, then refresh the table.
  function handleSubmit(event) {
    event.preventDefault()
    addAssignment(offeringId, title, description, dueDate)
    setDescription('')
    props.onCreated()
  }

  return (
    <form className="content-card" onSubmit={handleSubmit}>
      <h6 className="fw-bold mb-3"><i className="bi bi-plus-circle me-2"></i>New Assignment</h6>
      <label className="form-label">Course</label>
      <div className="mb-2"><OfferingSelector offerings={props.offerings} selectedId={offeringId} onSelect={setOfferingId} /></div>
      <label className="form-label">Title</label>
      <input className="form-control mb-2" value={title} onChange={function (e) { setTitle(e.target.value) }} required />
      <label className="form-label">Instructions</label>
      <textarea className="form-control mb-2" rows="3" value={description} onChange={function (e) { setDescription(e.target.value) }} required></textarea>
      <label className="form-label">Due Date</label>
      <input type="date" className="form-control mb-3" value={dueDate} onChange={function (e) { setDueDate(e.target.value) }} required />
      <button type="submit" className="btn btn-primary w-100"><i className="bi bi-send"></i> Publish Assignment</button>
    </form>
  )
}

export default NewAssignmentForm

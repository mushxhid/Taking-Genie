// FILE: src/genie/pages/Assistant/cards/SubmitAssignmentCard.jsx
// PURPOSE: ACTION card - the student picks a pending assignment and a file,
//          and Genie submits it on the Campus Portal.
// PROPS: data ({ rows: pending assignments, selectedId: the assignment chosen from the question })

import { useState } from 'react'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { submitMyAssignment } from '../../../services/portalAdapter.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function SubmitAssignmentCard(props) {
  const [assignmentId, setAssignmentId] = useState(props.data.selectedId)
  const [file, setFile] = useState(null)
  const [doneMessage, setDoneMessage] = useState('')

  // Runs when "Submit on Portal" is pressed: upload the chosen file for the chosen assignment.
  function handleSubmit() {
    if (file === null) {
      alert('Please choose a file first.')
      return
    }
    submitMyAssignment(assignmentId, getCurrentUser().id, file.name)
    setDoneMessage('Submitted. "' + file.name + '" has been uploaded to the portal.')
  }

  if (doneMessage !== '') {
    return <div className="alert alert-success mt-2 mb-0 py-2 small"><i className="bi bi-check-circle"></i> {doneMessage}</div>
  }

  return (
    <div className="border rounded mt-2 p-2 bg-white small">
      <select className="form-select form-select-sm mb-2" value={assignmentId} onChange={function (e) { setAssignmentId(e.target.value) }}>
        {props.data.rows.map(function (assignment) {
          return <option key={assignment.id} value={assignment.id}>{assignment.courseTitle} - {assignment.title}</option>
        })}
      </select>
      <input type="file" className="form-control form-control-sm mb-2" onChange={function (e) { setFile(e.target.files[0]) }} />
      <button className="btn btn-sm btn-success" onClick={handleSubmit}><i className="bi bi-upload"></i> Submit on Portal</button>
    </div>
  )
}

export default SubmitAssignmentCard

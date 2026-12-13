// FILE: src/portal/pages/teacher/Marks/MarksSheet.jsx
// PURPOSE: Editable marks table of one course. Press "Save Marks" to store.
// PROPS: offeringId

import { useState } from 'react'
import { getMarksForOffering, saveMarksForOffering, calculateObtainedMarks } from '../../../services/marksService.js'
import { getStudentById } from '../../../services/studentService.js'

// Columns of the sheet: [field name, heading, maximum marks]
const COLUMNS = [
  ['quiz1', 'Quiz 1', 5],
  ['quiz2', 'Quiz 2', 5],
  ['assignment1', 'Assign. 1', 5],
  ['assignment2', 'Assign. 2', 5],
  ['mid', 'Mid', 30],
  ['final', 'Final', 50],
]

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function MarksSheet(props) {
  const [rows, setRows] = useState(getMarksForOffering(props.offeringId))
  const [message, setMessage] = useState('')

  // Changes one mark of one student. Empty box = null (not entered yet).
  function changeMark(studentId, fieldName, value, maximum) {
    let newValue = null
    if (value !== '') {
      newValue = Number(value)
      if (newValue > maximum) {
        newValue = maximum
      }
    }
    const newRows = []
    for (const row of rows) {
      if (row.studentId === studentId) {
        newRows.push({ ...row, [fieldName]: newValue })
      } else {
        newRows.push(row)
      }
    }
    setRows(newRows)
    setMessage('')
  }

  // Runs when "Save Marks" is pressed: store the marks of every student.
  function handleSave() {
    saveMarksForOffering(rows)
    setMessage('Marks saved. Students can now see them on the portal and through Talkly Genie.')
  }

  return (
    <div>
      <div className="table-responsive table-scroll">
        <table className="table table-sm align-middle">
          <thead className="table-light">
            <tr>
              <th>Student</th>
              {COLUMNS.map(function (column) {
                return <th key={column[0]}>{column[1]} ({column[2]})</th>
              })}
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(function (row) {
              const student = getStudentById(row.studentId)
              return (
                <tr key={row.studentId}>
                  <td><div className="fw-semibold small">{student.name}</div><div className="small text-muted">{student.regNo}</div></td>
                  {COLUMNS.map(function (column) {
                    return (
                      <td key={column[0]}>
                        <input
                          type="number" min="0" max={column[2]} step="0.5"
                          className="form-control form-control-sm" style={{ width: '75px' }}
                          value={row[column[0]] === null ? '' : row[column[0]]}
                          onChange={function (e) { changeMark(row.studentId, column[0], e.target.value, column[2]) }}
                        />
                      </td>
                    )
                  })}
                  <td className="fw-bold">{calculateObtainedMarks(row)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <button className="btn btn-success mt-3" onClick={handleSave}><i className="bi bi-save"></i> Save Marks</button>
      {message !== '' && <span className="text-success fw-semibold ms-3">{message}</span>}
    </div>
  )
}

export default MarksSheet

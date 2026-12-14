// FILE: src/portal/pages/teacher/Attendance/AttendanceSheet.jsx
// PURPOSE: List of students with a checkbox each (ticked = present).
//          If attendance of that date was already saved, it is loaded.
// PROPS: offeringId, dateText

import { useState } from 'react'
import { describeOffering } from '../../../services/courseService.js'
import { getStudentsBySemester } from '../../../services/studentService.js'
import { findSession, saveAttendance } from '../../../services/attendanceService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function AttendanceSheet(props) {
  const details = describeOffering(props.offeringId)
  const students = getStudentsBySemester(details.semester)
  const oldSession = findSession(props.offeringId, props.dateText)

  // Start with the saved absent list, or nobody absent for a new lecture.
  let startingAbsentIds = []
  if (oldSession !== null) {
    startingAbsentIds = oldSession.absentStudentIds
  }
  const [absentIds, setAbsentIds] = useState(startingAbsentIds)
  const [savedMessage, setSavedMessage] = useState('')

  // Ticking / unticking a student: adds or removes the student from the absent list.
  function togglePresent(studentId) {
    if (absentIds.includes(studentId)) {
      // remove from absent list = present
      const newList = []
      for (const id of absentIds) {
        if (id !== studentId) {
          newList.push(id)
        }
      }
      setAbsentIds(newList)
    } else {
      setAbsentIds([...absentIds, studentId])
    }
    setSavedMessage('')
  }

  // Runs when "Save Attendance" is pressed: store the absent list for this date.
  function handleSave() {
    saveAttendance(props.offeringId, props.dateText, '', absentIds)
    setSavedMessage('Attendance saved: ' + (students.length - absentIds.length) + ' present, ' + absentIds.length + ' absent.')
  }

  return (
    <div>
      {oldSession !== null && <div className="alert alert-info py-2">Attendance of this date is already marked. You can change it.</div>}
      <div className="table-responsive table-scroll">
        <table className="table align-middle">
          <thead className="table-light">
            <tr><th>#</th><th>Reg No</th><th>Name</th><th>Present</th></tr>
          </thead>
          <tbody>
            {students.map(function (student, index) {
              const isPresent = !absentIds.includes(student.id)
              return (
                <tr key={student.id} className={isPresent ? '' : 'table-danger'}>
                  <td>{index + 1}</td>
                  <td>{student.regNo}</td>
                  <td>{student.name}</td>
                  <td>
                    <input type="checkbox" className="form-check-input" checked={isPresent} onChange={function () { togglePresent(student.id) }} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div className="d-flex align-items-center gap-3 mt-3">
        <button className="btn btn-success" onClick={handleSave}><i className="bi bi-save"></i> Save Attendance</button>
        <span className="text-muted">Present: {students.length - absentIds.length} | Absent: {absentIds.length}</span>
        {savedMessage !== '' && <span className="text-success fw-semibold">{savedMessage}</span>}
      </div>
    </div>
  )
}

export default AttendanceSheet

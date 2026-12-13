// FILE: src/genie/pages/Assistant/cards/MeetingCard.jsx
// PURPOSE: ACTION card - pick a teacher and one of his/her office hours, then book
//          a meeting. The teacher's NEXT office hour is selected by itself.
//          The teacher sees the request on the portal's Meetings page.
// PROPS: data ({ teacherId } - empty text if no teacher was found in the sentence)

import { useState } from 'react'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getTeacherList, getTeacherProfile, bookMeeting } from '../../../services/portalAdapter.js'
import { getNextDateForDay, formatDate } from '../../../../shared/utils/dateUtils.js'
import { findNextOfficeHourIndex } from '../../../services/officeHourService.js'

/**
 * Returns the position of the teacher's next office hour (0 if no teacher is chosen yet).
 */
function getStartHourIndex(teacherId) {
  if (teacherId === '') {
    return 0
  }
  return findNextOfficeHourIndex(getTeacherProfile(teacherId).officeHours)
}

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function MeetingCard(props) {
  const [teacherId, setTeacherId] = useState(props.data.teacherId)
  const [hourIndex, setHourIndex] = useState(getStartHourIndex(props.data.teacherId))
  const [purpose, setPurpose] = useState('')
  const [doneMessage, setDoneMessage] = useState('')

  let teacher = null
  if (teacherId !== '') {
    teacher = getTeacherProfile(teacherId)
  }

  // Runs when "Book Meeting" is pressed: send the meeting request to the chosen teacher.
  function handleBook() {
    const hour = teacher.officeHours[hourIndex]
    const dateText = getNextDateForDay(hour.day)
    bookMeeting(teacher.id, getCurrentUser(), dateText, hour.startTime, purpose)
    setDoneMessage('Meeting request sent to ' + teacher.name + ' for ' + formatDate(dateText) + ' at ' + hour.startTime + '. It is confirmed when the teacher accepts it.')
  }

  if (doneMessage !== '') {
    return <div className="alert alert-success mt-2 mb-0 py-2 small"><i className="bi bi-check-circle"></i> {doneMessage}</div>
  }

  return (
    <div className="border rounded mt-2 p-2 bg-white small">
      <select className="form-select form-select-sm mb-2" value={teacherId} onChange={function (e) { setTeacherId(e.target.value); setHourIndex(getStartHourIndex(e.target.value)) }}>
        <option value="">-- Choose a teacher --</option>
        {getTeacherList().map(function (each) {
          return <option key={each.id} value={each.id}>{each.name}</option>
        })}
      </select>
      {teacher !== null && (
        <div>
          <select className="form-select form-select-sm mb-2" value={hourIndex} onChange={function (e) { setHourIndex(Number(e.target.value)) }}>
            {teacher.officeHours.map(function (hour, index) {
              return <option key={hour.day} value={index}>{hour.day} ({formatDate(getNextDateForDay(hour.day))}) {hour.startTime} - {hour.endTime}</option>
            })}
          </select>
          <input className="form-control form-control-sm mb-2" placeholder="Purpose of the meeting, e.g. assignment discussion" value={purpose} onChange={function (e) { setPurpose(e.target.value) }} />
          <button className="btn btn-sm btn-primary" onClick={handleBook} disabled={purpose === ''}><i className="bi bi-calendar-plus"></i> Book Meeting</button>
        </div>
      )}
    </div>
  )
}

export default MeetingCard

// FILE: src/portal/components/TimetableGrid.jsx
// PURPOSE: Shows a weekly timetable as a table: days are rows, time slots are columns.
// PROPS: slots (list from timetableService), showTeacher (true = show teacher name,
//        false = show class name instead, used for teachers' own timetable)

import { WEEK_DAYS } from '../../shared/utils/dateUtils.js'
import { TIME_SLOTS } from '../services/timetableService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function TimetableGrid(props) {
  // Finds the slot of a given day and start time (or null if the period is free).
  function findSlot(day, startTime) {
    for (const slot of props.slots) {
      if (slot.day === day && slot.startTime === startTime) {
        return slot
      }
    }
    return null
  }

  return (
    <div className="table-responsive">
      <table className="table table-bordered align-middle mb-0">
        <thead className="table-light">
          <tr>
            <th>Day</th>
            {TIME_SLOTS.map(function (timeSlot) {
              return <th key={timeSlot.startTime}>{timeSlot.startTime} - {timeSlot.endTime}</th>
            })}
          </tr>
        </thead>
        <tbody>
          {WEEK_DAYS.map(function (day) {
            return (
              <tr key={day}>
                <th className="table-light">{day}</th>
                {TIME_SLOTS.map(function (timeSlot) {
                  const slot = findSlot(day, timeSlot.startTime)
                  if (slot === null) {
                    return <td key={timeSlot.startTime} className="timetable-cell text-muted text-center">-</td>
                  }
                  return (
                    <td key={timeSlot.startTime} className="timetable-cell">
                      <div className="fw-semibold">{slot.courseTitle}</div>
                      <div className="text-muted">
                        <i className="bi bi-geo-alt"></i> {slot.roomName}
                        {slot.type === 'Lab' && <span className="badge bg-info ms-1">Lab</span>}
                      </div>
                      <div className="text-muted">
                        {props.showTeacher ? slot.teacherName : slot.className}
                      </div>
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default TimetableGrid

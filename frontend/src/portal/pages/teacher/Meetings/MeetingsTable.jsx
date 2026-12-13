// FILE: src/portal/pages/teacher/Meetings/MeetingsTable.jsx
// PURPOSE: Table of meeting requests with Accept / Decline buttons.
// PROPS: meetings (list), onChanged()

import StatusBadge from '../../../../shared/components/StatusBadge.jsx'
import EmptyState from '../../../../shared/components/EmptyState.jsx'
import { updateMeetingStatus } from '../../../services/meetingService.js'
import { formatDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function MeetingsTable(props) {
  // Runs when "Accept" or "Decline" is pressed: save the new status of the meeting.
  function changeStatus(meetingId, newStatus) {
    updateMeetingStatus(meetingId, newStatus)
    props.onChanged()
  }

  if (props.meetings.length === 0) {
    return <EmptyState icon="bi-calendar-x" message="No meeting requests yet." />
  }

  return (
    <table className="table align-middle">
      <thead className="table-light">
        <tr><th>Student</th><th>Date</th><th>Time</th><th>Purpose</th><th>Status</th><th></th></tr>
      </thead>
      <tbody>
        {props.meetings.map(function (meeting) {
          return (
            <tr key={meeting.id}>
              <td className="fw-semibold">{meeting.studentName}</td>
              <td>{formatDate(meeting.date)}</td>
              <td>{meeting.startTime}</td>
              <td>{meeting.purpose}</td>
              <td><StatusBadge status={meeting.status} /></td>
              <td>
                {meeting.status === 'Pending' && (
                  <div className="btn-group btn-group-sm">
                    <button className="btn btn-outline-success" onClick={function () { changeStatus(meeting.id, 'Accepted') }}>Accept</button>
                    <button className="btn btn-outline-danger" onClick={function () { changeStatus(meeting.id, 'Declined') }}>Decline</button>
                  </div>
                )}
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export default MeetingsTable

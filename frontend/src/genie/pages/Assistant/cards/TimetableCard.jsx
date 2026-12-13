// FILE: src/genie/pages/Assistant/cards/TimetableCard.jsx
// PURPOSE: Card listing classes (time, course, room, teacher or class).
// PROPS: data ({ title, slots, isTeacher })

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function TimetableCard(props) {
  return (
    <div className="border rounded mt-2 p-2 bg-light">
      <div className="small fw-bold mb-1"><i className="bi bi-calendar-week me-1"></i>{props.data.title}</div>
      {props.data.slots.map(function (slot) {
        return (
          <div key={slot.id} className="d-flex align-items-center bg-white rounded border p-2 mb-1">
            <div className="fw-bold text-primary me-3 small" style={{ width: '90px' }}>
              {slot.day.substring(0, 3)} {slot.startTime}
            </div>
            <div className="flex-grow-1">
              <div className="fw-semibold small">{slot.courseTitle} {slot.type === 'Lab' && <span className="badge bg-info">Lab</span>}</div>
              <div className="small text-muted">{props.data.isTeacher ? slot.className : slot.teacherName}</div>
            </div>
            <span className="badge bg-light text-dark border"><i className="bi bi-geo-alt"></i> {slot.roomName}</span>
          </div>
        )
      })}
    </div>
  )
}

export default TimetableCard

// FILE: src/portal/components/TodayClassesCard.jsx
// PURPOSE: Card that lists today's classes (used on teacher and student dashboards).
// PROPS: slots (today's slots), showTeacher (true for students, false for teachers)

import EmptyState from '../../shared/components/EmptyState.jsx'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function TodayClassesCard(props) {
  return (
    <div className="content-card h-100">
      <h6 className="fw-bold mb-3"><i className="bi bi-clock me-2"></i>Today's Classes</h6>
      {props.slots.length === 0 && <EmptyState icon="bi-cup-hot" message="No classes today." />}
      {props.slots.map(function (slot) {
        return (
          <div key={slot.id} className="d-flex align-items-center border-bottom py-2">
            <div className="text-primary fw-bold me-3" style={{ width: '95px' }}>{slot.startTime} - {slot.endTime}</div>
            <div className="flex-grow-1">
              <div className="fw-semibold">{slot.courseTitle}</div>
              <div className="small text-muted">{props.showTeacher ? slot.teacherName : slot.className}</div>
            </div>
            <span className="badge bg-light text-dark border"><i className="bi bi-geo-alt"></i> {slot.roomName}</span>
          </div>
        )
      })}
    </div>
  )
}

export default TodayClassesCard

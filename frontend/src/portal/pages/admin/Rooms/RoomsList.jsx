// FILE: src/portal/pages/admin/Rooms/RoomsList.jsx
// PURPOSE: Small cards showing every room with its type and capacity.

import { getAllRooms } from '../../../services/roomService.js'

// Icon for each room type.
const ROOM_ICONS = { Classroom: 'bi-easel', Lab: 'bi-pc-display', Hall: 'bi-building', 'Meeting Room': 'bi-people' }

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function RoomsList() {
  const rooms = getAllRooms()

  return (
    <div className="row g-2 mb-3">
      {rooms.map(function (room) {
        return (
          <div key={room.id} className="col-6 col-md-4 col-xl">
            <div className="content-card text-center mb-0 p-3">
              <i className={'bi ' + ROOM_ICONS[room.type] + ' fs-3 text-primary'}></i>
              <div className="fw-semibold small">{room.name}</div>
              <div className="small text-muted">{room.type} - {room.capacity} seats</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default RoomsList

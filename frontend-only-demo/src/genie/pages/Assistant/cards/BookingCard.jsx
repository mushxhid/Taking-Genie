// FILE: src/genie/pages/Assistant/cards/BookingCard.jsx
// PURPOSE: ACTION card - pick a time, see FREE rooms, and book one on the Campus Portal.
// PROPS: data ({ dateText, dayLabel })

import { useState } from 'react'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getTimeSlots, findFreeRooms, bookRoom } from '../../../services/portalAdapter.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function BookingCard(props) {
  const timeSlots = getTimeSlots()
  const [slotIndex, setSlotIndex] = useState(0)
  const [roomId, setRoomId] = useState('')
  const [purpose, setPurpose] = useState('Group study')
  const [doneMessage, setDoneMessage] = useState('')

  const freeRooms = findFreeRooms(props.data.dateText, timeSlots[slotIndex].startTime)

  // Runs when "Book" is pressed: save the booking on the portal and show a confirmation.
  function handleBook() {
    if (roomId === '') {
      alert('Please choose a room first.')
      return
    }
    bookRoom(getCurrentUser(), roomId, props.data.dateText, timeSlots[slotIndex], purpose)
    let roomName = ''
    for (const room of freeRooms) {
      if (room.id === roomId) {
        roomName = room.name
      }
    }
    setDoneMessage(roomName + ' is booked: ' + props.data.dayLabel + ', ' + timeSlots[slotIndex].startTime + ' - ' + timeSlots[slotIndex].endTime + '.')
  }

  if (doneMessage !== '') {
    return <div className="alert alert-success mt-2 mb-0 py-2 small"><i className="bi bi-check-circle"></i> {doneMessage}</div>
  }

  return (
    <div className="border rounded mt-2 p-2 bg-white small">
      <div className="fw-bold mb-2"><i className="bi bi-door-open me-1"></i>{props.data.dayLabel}</div>
      <div className="row g-2">
        <div className="col-sm-6">
          <select className="form-select form-select-sm" value={slotIndex} onChange={function (e) { setSlotIndex(Number(e.target.value)); setRoomId('') }}>
            {timeSlots.map(function (slot, index) {
              return <option key={slot.startTime} value={index}>{slot.startTime} - {slot.endTime}</option>
            })}
          </select>
        </div>
        <div className="col-sm-6">
          <select className="form-select form-select-sm" value={roomId} onChange={function (e) { setRoomId(e.target.value) }}>
            <option value="">Choose a room ({freeRooms.length} free)</option>
            {freeRooms.map(function (room) {
              return <option key={room.id} value={room.id}>{room.name} ({room.type})</option>
            })}
          </select>
        </div>
        <div className="col-12">
          <input className="form-control form-control-sm" value={purpose} onChange={function (e) { setPurpose(e.target.value) }} placeholder="Purpose" />
        </div>
      </div>
      <button className="btn btn-sm btn-primary mt-2" onClick={handleBook}><i className="bi bi-calendar-check"></i> Book</button>
    </div>
  )
}

export default BookingCard

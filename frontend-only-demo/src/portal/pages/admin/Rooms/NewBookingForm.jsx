// FILE: src/portal/pages/admin/Rooms/NewBookingForm.jsx
// PURPOSE: Form to book a room. Only FREE rooms (no lecture, no booking) are shown.
// PROPS: onBooked() - called after the booking is saved

import { useState } from 'react'
import { getFreeRooms, addBooking } from '../../../services/roomService.js'
import { TIME_SLOTS } from '../../../services/timetableService.js'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getTodayDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function NewBookingForm(props) {
  const [dateText, setDateText] = useState(getTodayDate())
  const [slotIndex, setSlotIndex] = useState(0)
  const [roomId, setRoomId] = useState('')
  const [purpose, setPurpose] = useState('')

  const timeSlot = TIME_SLOTS[slotIndex]
  const freeRooms = getFreeRooms(dateText, timeSlot.startTime)

  // Runs when the form is sent: save the booking, then refresh the bookings table.
  function handleSubmit(event) {
    event.preventDefault()
    const user = getCurrentUser()
    addBooking({
      roomId: roomId,
      date: dateText,
      startTime: timeSlot.startTime,
      endTime: timeSlot.endTime,
      purpose: purpose,
      bookedBy: user.id,
      bookedByName: user.name,
    })
    setRoomId('')
    setPurpose('')
    props.onBooked()
  }

  return (
    <form className="content-card" onSubmit={handleSubmit}>
      <h6 className="fw-bold mb-3"><i className="bi bi-plus-circle me-2"></i>New Booking</h6>
      <label className="form-label">Date</label>
      <input type="date" className="form-control mb-2" value={dateText} onChange={function (e) { setDateText(e.target.value); setRoomId('') }} required />

      <label className="form-label">Time</label>
      <select className="form-select mb-2" value={slotIndex} onChange={function (e) { setSlotIndex(Number(e.target.value)); setRoomId('') }}>
        {TIME_SLOTS.map(function (slot, index) {
          return <option key={slot.startTime} value={index}>{slot.startTime} - {slot.endTime}</option>
        })}
      </select>

      <label className="form-label">Free Room ({freeRooms.length} available)</label>
      <select className="form-select mb-2" value={roomId} onChange={function (e) { setRoomId(e.target.value) }} required>
        <option value="">-- Select room --</option>
        {freeRooms.map(function (room) {
          return <option key={room.id} value={room.id}>{room.name} ({room.type}, {room.capacity})</option>
        })}
      </select>

      <label className="form-label">Purpose</label>
      <input className="form-control mb-3" placeholder="e.g. Extra class, seminar" value={purpose} onChange={function (e) { setPurpose(e.target.value) }} required />

      <button type="submit" className="btn btn-primary w-100"><i className="bi bi-calendar-check"></i> Book Room</button>
    </form>
  )
}

export default NewBookingForm

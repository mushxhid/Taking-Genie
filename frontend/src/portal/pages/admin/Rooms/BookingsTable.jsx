// FILE: src/portal/pages/admin/Rooms/BookingsTable.jsx
// PURPOSE: Table of all room bookings with a Cancel button.
// PROPS: bookings (list), onChanged() - called after a booking is cancelled

import { getRoomById, cancelBooking } from '../../../services/roomService.js'
import { formatDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function BookingsTable(props) {
  // Runs when "Cancel" is pressed: ask first, then remove the booking.
  function handleCancel(bookingId) {
    if (window.confirm('Cancel this booking?')) {
      cancelBooking(bookingId)
      props.onChanged()
    }
  }

  return (
    <div className="content-card">
      <h6 className="fw-bold mb-3"><i className="bi bi-list-check me-2"></i>All Bookings</h6>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead className="table-light">
            <tr><th>Date</th><th>Time</th><th>Room</th><th>Purpose</th><th>Booked By</th><th></th></tr>
          </thead>
          <tbody>
            {props.bookings.map(function (booking) {
              return (
                <tr key={booking.id}>
                  <td>{formatDate(booking.date)}</td>
                  <td>{booking.startTime} - {booking.endTime}</td>
                  <td className="fw-semibold">{getRoomById(booking.roomId).name}</td>
                  <td>{booking.purpose}</td>
                  <td className="small">{booking.bookedByName}</td>
                  <td><button className="btn btn-sm btn-outline-danger" onClick={function () { handleCancel(booking.id) }}>Cancel</button></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default BookingsTable

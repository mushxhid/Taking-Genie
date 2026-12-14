// FILE: src/portal/pages/admin/Rooms/RoomsPage.jsx
// PURPOSE: Rooms, labs and halls of the college, plus booking them.
// SECTIONS: RoomsList, NewBookingForm, BookingsTable

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import { getAllBookings } from '../../../services/roomService.js'
import RoomsList from './RoomsList.jsx'
import NewBookingForm from './NewBookingForm.jsx'
import BookingsTable from './BookingsTable.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function RoomsPage() {
  const [bookings, setBookings] = useState(getAllBookings())

  // Read the bookings again after a new booking or a cancel.
  function refreshBookings() {
    setBookings(getAllBookings())
  }

  return (
    <div>
      <PageHeader icon="bi-door-open" title="Rooms & Bookings" subtitle="Book a free room, lab or hall for an event or extra class" />
      <RoomsList />
      <div className="row g-3">
        <div className="col-lg-4"><NewBookingForm onBooked={refreshBookings} /></div>
        <div className="col-lg-8"><BookingsTable bookings={bookings} onChanged={refreshBookings} /></div>
      </div>
    </div>
  )
}

export default RoomsPage

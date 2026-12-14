// FILE: src/portal/services/roomService.js
// PURPOSE: Rooms, labs, halls and their bookings.
//          A room is FREE at a time if there is no lecture and no booking in it.
// CALLED BY: Rooms page, Talkly Genie booking card (through portalAdapter)

import { readTable, saveTable, createId } from '../../database/fakeDatabase.js'
import { getDayName } from '../../shared/utils/dateUtils.js'

/**
 * Returns all rooms.
 */
export function getAllRooms() {
  return readTable('rooms')
}

/**
 * Returns one room by id, or null.
 */
export function getRoomById(roomId) {
  const rooms = readTable('rooms')
  for (const room of rooms) {
    if (room.id === roomId) {
      return room
    }
  }
  return null
}

/**
 * Returns all bookings, newest date first.
 */
export function getAllBookings() {
  const bookings = readTable('bookings')
  bookings.sort(function (first, second) {
    if (first.date > second.date) {
      return -1
    }
    return 1
  })
  return bookings
}

/**
 * Returns true if the room has no lecture and no booking on that date and time.
 */
export function isRoomFree(roomId, dateText, startTime) {
  // 1. Check the weekly timetable (lectures happen every week on the same day).
  const dayName = getDayName(dateText)
  const timetable = readTable('timetable')
  for (const slot of timetable) {
    if (slot.roomId === roomId && slot.day === dayName && slot.startTime === startTime) {
      return false
    }
  }
  // 2. Check the bookings made for that date.
  const bookings = readTable('bookings')
  for (const booking of bookings) {
    if (booking.roomId === roomId && booking.date === dateText && booking.startTime === startTime) {
      return false
    }
  }
  return true
}

/**
 * Returns the list of rooms that are free on a date and time.
 */
export function getFreeRooms(dateText, startTime) {
  const rooms = readTable('rooms')
  const freeRooms = []
  for (const room of rooms) {
    if (isRoomFree(room.id, dateText, startTime)) {
      freeRooms.push(room)
    }
  }
  return freeRooms
}

/**
 * Saves a new booking and returns it.
 * newBooking = { roomId, date, startTime, endTime, purpose, bookedBy, bookedByName }
 */
export function addBooking(newBooking) {
  const bookings = readTable('bookings')
  const booking = {
    id: createId('BK'),
    roomId: newBooking.roomId,
    date: newBooking.date,
    startTime: newBooking.startTime,
    endTime: newBooking.endTime,
    bookedBy: newBooking.bookedBy,
    bookedByName: newBooking.bookedByName,
    purpose: newBooking.purpose,
  }
  bookings.push(booking)
  saveTable('bookings', bookings)
  return booking
}

/**
 * Deletes (cancels) a booking.
 */
export function cancelBooking(bookingId) {
  const bookings = readTable('bookings')
  const remaining = []
  for (const booking of bookings) {
    if (booking.id !== bookingId) {
      remaining.push(booking)
    }
  }
  saveTable('bookings', remaining)
}

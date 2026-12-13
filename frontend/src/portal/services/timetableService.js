// FILE: src/portal/services/timetableService.js
// PURPOSE: Weekly timetable: classes of a class (e.g. BSIT-3A) or of a teacher.
// CALLED BY: timetable pages, dashboards, Talkly Genie (through portalAdapter)

import { readTable } from '../../database/fakeDatabase.js'
import { getOfferingById, describeOffering } from './courseService.js'
import { getRoomById } from './roomService.js'
import { WEEK_DAYS } from '../../shared/utils/dateUtils.js'

// The 4 lecture slots of every day.
export const TIME_SLOTS = [
  { startTime: '08:30', endTime: '10:00' },
  { startTime: '10:00', endTime: '11:30' },
  { startTime: '11:30', endTime: '13:00' },
  { startTime: '13:30', endTime: '15:00' },
]

/**
 * Adds readable details (course title, teacher, room name) to one timetable slot.
 */
export function describeSlot(slot) {
  const details = describeOffering(slot.offeringId)
  const room = getRoomById(slot.roomId)
  return {
    id: slot.id,
    day: slot.day,
    startTime: slot.startTime,
    endTime: slot.endTime,
    type: slot.type,
    roomId: slot.roomId,
    roomName: room.name,
    offeringId: slot.offeringId,
    courseCode: details.courseCode,
    courseTitle: details.courseTitle,
    shortName: details.shortName,
    teacherName: details.teacherName,
    className: details.className,
  }
}

/**
 * Sorts slots by day (Monday first), then by start time (earliest first).
 * The compare function returns a negative number if "first" should come before "second".
 */
function sortByTime(slots) {
  slots.sort(function (first, second) {
    const dayDifference = WEEK_DAYS.indexOf(first.day) - WEEK_DAYS.indexOf(second.day)
    if (dayDifference !== 0) {
      return dayDifference
    }
    if (first.startTime < second.startTime) {
      return -1
    }
    return 1
  })
  return slots
}

/**
 * Returns the full week timetable of one class (semester + section).
 */
export function getTimetableForClass(semester, section) {
  const allSlots = readTable('timetable')
  const result = []
  for (const slot of allSlots) {
    const offering = getOfferingById(slot.offeringId)
    if (offering.semester === semester && offering.section === section) {
      result.push(describeSlot(slot))
    }
  }
  return sortByTime(result)
}

/**
 * Returns the full week timetable of one teacher.
 */
export function getTimetableForTeacher(teacherId) {
  const allSlots = readTable('timetable')
  const result = []
  for (const slot of allSlots) {
    const offering = getOfferingById(slot.offeringId)
    if (offering.teacherId === teacherId) {
      result.push(describeSlot(slot))
    }
  }
  return sortByTime(result)
}

/**
 * From a list of slots, keeps only the slots of one day (e.g. "Monday").
 */
export function filterSlotsByDay(slots, dayName) {
  const result = []
  for (const slot of slots) {
    if (slot.day === dayName) {
      result.push(slot)
    }
  }
  return result
}

/**
 * Returns all timetable slots (raw) of a given day, for every class.
 * Used to check if a room is free.
 */
export function getAllSlotsOfDay(dayName) {
  const allSlots = readTable('timetable')
  return filterSlotsByDay(allSlots, dayName)
}

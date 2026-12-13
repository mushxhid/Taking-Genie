// FILE: src/shared/utils/dateUtils.js
// PURPOSE: Small helper functions for dates and days.
//          Dates are always stored as text in "YYYY-MM-DD" format, e.g. "2026-12-14".
// CALLED BY: services and pages that show or compare dates

import { DEMO_TODAY } from '../collegeInfo.js'

export const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

const ALL_DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/**
 * Turns a JavaScript Date object into "YYYY-MM-DD" text.
 */
export function dateToText(dateObject) {
  const year = dateObject.getFullYear()
  const month = String(dateObject.getMonth() + 1).padStart(2, '0')
  const day = String(dateObject.getDate()).padStart(2, '0')
  return year + '-' + month + '-' + day
}

/**
 * Returns today's date as "YYYY-MM-DD".
 * If a demo date is set in collegeInfo.js, that date is used as "today".
 */
export function getTodayDate() {
  if (DEMO_TODAY !== '') {
    return DEMO_TODAY
  }
  return dateToText(new Date())
}

/**
 * Returns the date after "daysToAdd" days, e.g. addDays("2026-12-14", 1) -> "2026-12-15".
 */
export function addDays(dateText, daysToAdd) {
  const dateObject = new Date(dateText + 'T00:00:00')
  dateObject.setDate(dateObject.getDate() + daysToAdd)
  return dateToText(dateObject)
}

/**
 * Returns the day name of a date, e.g. "2026-12-14" -> "Monday".
 */
export function getDayName(dateText) {
  const dateObject = new Date(dateText + 'T00:00:00')
  return ALL_DAY_NAMES[dateObject.getDay()]
}

/**
 * Makes a date easy to read, e.g. "2026-12-14" -> "14 Dec 2026".
 */
export function formatDate(dateText) {
  if (!dateText) {
    return '-'
  }
  const parts = dateText.split('-')
  const monthName = MONTH_NAMES[Number(parts[1]) - 1]
  return Number(parts[2]) + ' ' + monthName + ' ' + parts[0]
}

/**
 * Returns the next date (starting from today) that falls on the given day name.
 * Example: if today is Monday, getNextDateForDay("Wednesday") gives this Wednesday.
 */
export function getNextDateForDay(dayName) {
  let dateText = getTodayDate()
  for (let i = 0; i < 7; i++) {
    if (getDayName(dateText) === dayName) {
      return dateText
    }
    dateText = addDays(dateText, 1)
  }
  return dateText
}

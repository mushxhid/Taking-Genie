// FILE: src/genie/services/replies/replyHelpers.js
// PURPOSE: Small helpers used by many reply files:
//          - find which day the user is asking about ("aaj", "kal", "monday")
//          - find which course the user is talking about ("DSA", "database")
//          - pick the Roman Urdu or the English sentence (reply in the user's language)
// CALLED BY: all reply files

import { getTodayDate, addDays, getDayName } from '../../../shared/utils/dateUtils.js'
import { textHasWord } from '../intentService.js'

// Roman Urdu / English day words -> day name
const DAY_WORDS = {
  monday: 'Monday', somwar: 'Monday', peer: 'Monday',
  tuesday: 'Tuesday', mangal: 'Tuesday',
  wednesday: 'Wednesday', budh: 'Wednesday',
  thursday: 'Thursday', jumeraat: 'Thursday',
  friday: 'Friday', jumma: 'Friday', juma: 'Friday',
}

/**
 * Finds the day the user means. Returns { dateText, dayName, label }.
 * "kal" / "tomorrow" = tomorrow, a day name = that day this week, otherwise today.
 */
export function findDayInText(text) {
  const today = getTodayDate()
  if (textHasWord(text, 'kal') || textHasWord(text, 'tomorrow')) {
    const tomorrow = addDays(today, 1)
    return { dateText: tomorrow, dayName: getDayName(tomorrow), label: 'Kal', englishLabel: 'Tomorrow' }
  }
  for (const word in DAY_WORDS) {
    if (textHasWord(text, word)) {
      // find the next date that has this day name
      let dateText = today
      while (getDayName(dateText) !== DAY_WORDS[word]) {
        dateText = addDays(dateText, 1)
      }
      return { dateText: dateText, dayName: DAY_WORDS[word], label: DAY_WORDS[word], englishLabel: DAY_WORDS[word] }
    }
  }
  return { dateText: today, dayName: getDayName(today), label: 'Aaj', englishLabel: 'Today' }
}

/**
 * Finds a course in the text from a list of courses (from describeOffering).
 * Matches the short name ("DSA") or the full title ("database systems").
 * Returns the course, or null.
 */
export function findCourseInText(text, courses) {
  for (const course of courses) {
    const shortName = course.shortName.toLowerCase()
    const title = course.courseTitle.toLowerCase()
    // "se" is also an Urdu word ("Ali se milna"), so for SE we need the full title.
    const shortNameMatches = shortName !== 'se' && textHasWord(text, shortName)
    if (shortNameMatches || text.includes(title)) {
      return course
    }
  }
  // Students say "English" for the course of the English department (code starts with "EN"),
  // e.g. "Technical & Business Writing" in semester 3.
  if (textHasWord(text, 'english')) {
    for (const course of courses) {
      if (course.courseCode.startsWith('EN')) {
        return course
      }
    }
  }
  return null
}

/**
 * Returns the sentence in the user's language.
 * language is 'urdu' or 'english' (from languageService.js).
 */
export function chooseText(language, urduText, englishText) {
  if (language === 'english') {
    return englishText
  }
  return urduText
}

/**
 * Returns the first name of a person, e.g. "Ali Malik" -> "Ali".
 */
export function getFirstName(fullName) {
  return fullName.split(' ')[0]
}

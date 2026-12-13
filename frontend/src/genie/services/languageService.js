// FILE: src/genie/services/languageService.js
// PURPOSE: Finds out if the user asked in Roman Urdu or in English,
//          so Genie can reply in the SAME style (code-switching support).
// CALLED BY: replyService.js
//
// HOW IT WORKS: Roman Urdu sentences almost always contain small words like
// "hai", "kya", "meri", "mein". If the sentence has even one of these words,
// we treat it as Roman Urdu. Otherwise it is English.
// (Words that are ALSO English, like "do" or "me", are NOT in the list.)

import { textHasWord } from './intentService.js'

const ROMAN_URDU_WORDS = [
  'hai', 'hain', 'tha', 'thi', 'kya', 'kab', 'kahan', 'kis', 'kin', 'kaun', 'kaunsi', 'kitni', 'kitne', 'kitna',
  'mera', 'meri', 'mere', 'mujhe', 'aap', 'apni', 'apna', 'ka', 'ki', 'ke', 'ko', 'se', 'mein', 'par', 'aur',
  'aaj', 'kal', 'batao', 'bataen', 'bata', 'karo', 'kar', 'karna', 'karni', 'banao', 'bana', 'chahiye',
  'nahi', 'agar', 'jaye', 'hoga', 'wala', 'wali', 'koi', 'abhi', 'sab', 'jama', 'shukriya', 'salam',
]

/**
 * Takes the cleaned (lower-case) question.
 * Returns 'urdu' for Roman Urdu, or 'english'.
 */
export function detectLanguage(text) {
  for (const word of ROMAN_URDU_WORDS) {
    if (textHasWord(text, word)) {
      return 'urdu'
    }
  }
  return 'english'
}

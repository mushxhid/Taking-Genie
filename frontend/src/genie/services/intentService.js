// FILE: src/genie/services/intentService.js
// PURPOSE: STEP 3 of the pipeline - finds the INTENT (what the user wants).
//          Example: "meri attendance kitni hai" -> intent "attendance".
// HOW:     Simple keyword rules, checked from top to bottom. The FIRST rule that
//          matches wins, so the order of the rules is important.
// LATER:   The backend will use an LLM (Groq / Gemini) with function calling for this.
// CALLED BY: replyService.js

// Each rule: the intent name + words that point to it.
// Greeting and thanks are LAST, so "Assalam o alaikum, meri attendance batao" means attendance.
const INTENT_RULES = [
  { intent: 'generate_quiz', words: ['quiz bana', 'quiz generate', 'generate quiz', 'create quiz', 'quiz create', 'make a quiz', 'quiz tayyar'] },
  { intent: 'policy', words: ['policy', 'rule', 'qanoon', 'allowed', 'makeup', 'make up', 'plagiarism', 'scholarship', 'library',
    'slide', 'past paper', 'outline', 'syllabus', 'withdraw', 'freeze', 'dress', 'grading', 'probation', 'recheck',
    'late fee', 'installment', 'merge sort', 'bubble sort', 'date sheet', 'datesheet', 'leave application', 'mobile phone', 'kya hota', 'kya hoga',
    'what happens', 'what if', 'am i allowed'] },
  { intent: 'meeting', words: ['meeting', 'office hour', 'appointment', 'milna', 'mulaqat'] },
  { intent: 'room_booking', words: ['book', 'booking', 'reserve', 'free room', 'khali room', 'khali hall'] },
  { intent: 'submit_assignment', words: ['submit', 'jama karwa', 'upload'] },
  { intent: 'assignments', words: ['assignment', 'deadline', 'homework'] },
  { intent: 'result', words: ['gpa', 'cgpa', 'transcript', 'result'] },
  { intent: 'low_attendance', words: ['low attendance', 'short attendance', 'kam attendance', 'defaulter', 'students ki attendance'] },
  { intent: 'marks', words: ['marks', 'number', 'score', 'mid', 'quiz'] },
  { intent: 'attendance', words: ['attendance', 'haazri', 'hazri', 'absent', 'present'] },
  { intent: 'fee', words: ['fee', 'voucher', 'challan', 'dues'] },
  { intent: 'timetable', words: ['timetable', 'class', 'lecture', 'schedule', 'period', 'lab', 'room', 'hall', 'kab hai', 'kahan hai'] },
  { intent: 'notices', words: ['notice', 'announcement', 'news', 'khabar', 'chuttiyan', 'vacation'] },
  { intent: 'greeting', words: ['assalam', 'hello', 'hi', 'hey', 'aoa', 'help', 'madad', 'kya kar sakte'] },
  { intent: 'thanks', words: ['shukriya', 'thanks', 'thank you', 'jazakallah'] },
]

/**
 * Returns true if the text has the given word.
 * Short words (like "hi", "mid") must match a full word, so "this" does not count as "hi".
 */
function textHasWord(text, word) {
  if (word.includes(' ')) {
    return text.includes(word) // a phrase like "office hour"
  }
  const textWords = text.split(' ')
  for (const textWord of textWords) {
    // "classes" starts with "class", "assignments" starts with "assignment"
    if (textWord === word || (word.length > 3 && textWord.startsWith(word))) {
      return true
    }
  }
  return false
}

/**
 * Finds the intent of a normalized text. Returns an intent name or "unknown".
 */
export function detectIntent(normalizedText) {
  for (const rule of INTENT_RULES) {
    for (const word of rule.words) {
      if (textHasWord(normalizedText, word)) {
        return rule.intent
      }
    }
  }
  return 'unknown'
}

export { textHasWord }

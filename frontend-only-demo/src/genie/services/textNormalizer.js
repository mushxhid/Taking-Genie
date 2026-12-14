// FILE: src/genie/services/textNormalizer.js
// PURPOSE: STEP 2 of the pipeline - cleans the spoken text before we try to understand it.
//          People write Roman Urdu in many spellings ("kia", "kya", "kiya"), so we change
//          common spellings into one standard spelling.
// LATER:   The backend will also use an LLM for this step (see proposal, Technical Note).
// CALLED BY: replyService.js

// wrong / different spelling  ->  standard spelling
const SPELLING_FIXES = {
  kia: 'kya',
  kiya: 'kya',
  hy: 'hai',
  hain: 'hain',
  mujhay: 'mujhe',
  muje: 'mujhe',
  mjhe: 'mujhe',
  meri: 'meri',
  attendence: 'attendance',
  atendance: 'attendance',
  attandance: 'attendance',
  timetabel: 'timetable',
  timtable: 'timetable',
  asignment: 'assignment',
  assignmnt: 'assignment',
  assigment: 'assignment',
  fees: 'fee',
  nmbr: 'number',
  numbr: 'number',
  tmrw: 'tomorrow',
  tomorow: 'tomorrow',
  plz: 'please',
  pls: 'please',
  salam: 'assalam',
  aslam: 'assalam',
}

/**
 * Example: "Kia meri Attendence 75% hy??"  ->  "kya meri attendance 75% hai"
 */
export function normalizeText(text) {
  // 1. small letters, and "time table" -> "timetable"
  let cleanText = text.toLowerCase().replace('time table', 'timetable')

  // 2. remove punctuation like ? ! , .  (but keep : for times like 10:30 and % for 75%)
  cleanText = cleanText.replace(/[?!,."']/g, ' ')

  // 3. fix spellings word by word
  const words = cleanText.split(' ')
  const fixedWords = []
  for (const word of words) {
    if (word === '') {
      continue // skip extra spaces
    }
    if (SPELLING_FIXES[word] !== undefined) {
      fixedWords.push(SPELLING_FIXES[word])
    } else {
      fixedWords.push(word)
    }
  }
  return fixedWords.join(' ')
}

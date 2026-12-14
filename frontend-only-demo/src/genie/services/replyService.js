// FILE: src/genie/services/replyService.js
// PURPOSE: The heart of Talkly Genie. It runs the pipeline for one question:
//            1. (voice was already turned into text by voiceService)
//            2. normalize the text        -> textNormalizer.js
//            3. find the intent            -> intentService.js
//            4. find the language (Roman Urdu or English) -> languageService.js
//            5. build the reply for that intent, in that language (one reply file per intent)
//          It also returns a "trace" so the screen can show HOW Genie understood it.
// CALLED BY: AssistantPage.jsx

import { normalizeText } from './textNormalizer.js'
import { detectIntent } from './intentService.js'
import { detectLanguage } from './languageService.js'
import { buildTimetableReply } from './replies/timetableReply.js'
import { buildMarksReply } from './replies/marksReply.js'
import { buildAttendanceReply } from './replies/attendanceReply.js'
import { buildResultReply } from './replies/resultReply.js'
import { buildFeeReply } from './replies/feeReply.js'
import { buildAssignmentsReply, buildSubmitAssignmentReply } from './replies/assignmentReply.js'
import { buildBookingReply } from './replies/bookingReply.js'
import { buildMeetingReply } from './replies/meetingReply.js'
import { buildPolicyReply, tryPolicyReply } from './replies/policyReply.js'
import {
  buildNoticesReply, buildLowAttendanceReply, buildQuizReply,
  buildGreetingReply, buildThanksReply, buildUnknownReply,
} from './replies/otherReplies.js'

// Where the answer comes from, for each intent (shown in the "How Genie understood" box).
const DATA_SOURCES = {
  timetable: 'Campus Portal API (timetable)',
  marks: 'Campus Portal API (marks)',
  attendance: 'Campus Portal API (attendance)',
  low_attendance: 'Campus Portal API (attendance)',
  result: 'Campus Portal API (results)',
  fee: 'Campus Portal API (fee vouchers)',
  assignments: 'Campus Portal API (assignments)',
  submit_assignment: 'Campus Portal API (submit assignment)',
  room_booking: 'Campus Portal API (rooms & bookings)',
  meeting: 'Campus Portal API (office hours & meetings)',
  notices: 'Campus Portal API (notices)',
  policy: 'RAG - college documents',
  generate_quiz: 'Quiz Generator (question bank)',
  greeting: 'Genie (no data needed)',
  thanks: 'Genie (no data needed)',
  unknown: 'RAG - college documents (fallback)',
}

/**
 * Chooses the right reply function for an intent.
 * language is 'urdu' or 'english', so the reply comes in the user's own style.
 */
function buildReplyForIntent(intent, text, user, language) {
  if (intent === 'timetable') return buildTimetableReply(text, user, language)
  if (intent === 'marks') return buildMarksReply(text, user, language)
  if (intent === 'attendance') return buildAttendanceReply(text, user, language)
  if (intent === 'result') return buildResultReply(text, user, language)
  if (intent === 'fee') return buildFeeReply(text, user, language)
  if (intent === 'assignments') return buildAssignmentsReply(text, user, language)
  if (intent === 'submit_assignment') return buildSubmitAssignmentReply(text, user, language)
  if (intent === 'room_booking') return buildBookingReply(text, user, language)
  if (intent === 'meeting') return buildMeetingReply(text, user, language)
  if (intent === 'policy') return buildPolicyReply(text, language)
  if (intent === 'notices') return buildNoticesReply(language)
  if (intent === 'generate_quiz') return buildQuizReply(text, user, language)
  if (intent === 'greeting') return buildGreetingReply(user, language)
  if (intent === 'thanks') return buildThanksReply(language)

  if (intent === 'low_attendance') {
    const reply = buildLowAttendanceReply(text, user, language)
    if (reply !== null) return reply
    return buildAttendanceReply(text, user, language)
  }

  // unknown: maybe the answer is in the documents
  const policyReply = tryPolicyReply(text, language)
  if (policyReply !== null) return policyReply
  return buildUnknownReply(language)
}

/**
 * Main function: takes what the user said and returns
 * { text, cardType, cardData, trace }
 */
export function getGenieReply(spokenText, user) {
  const normalizedText = normalizeText(spokenText)
  const intent = detectIntent(normalizedText)
  const language = detectLanguage(normalizedText)
  const reply = buildReplyForIntent(intent, normalizedText, user, language)

  reply.trace = {
    spokenText: spokenText,
    normalizedText: normalizedText,
    intent: intent,
    language: language,
    dataSource: DATA_SOURCES[intent],
  }
  return reply
}

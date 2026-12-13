// FILE: src/genie/services/replies/otherReplies.js
// PURPOSE: Small replies: notices, teacher's low attendance list, quiz generation,
//          greeting, thanks and "not understood".
// RETURNS: { text, cardType, cardData }

import { getLatestNotices, getLowAttendanceForTeacher } from '../portalAdapter.js'
import { detectTopic, TOPIC_NAMES } from '../quizGeneratorService.js'
import { getFirstName, chooseText } from './replyHelpers.js'

// Reply for "Latest notice?" - the newest notice + a card with the last 3.
export function buildNoticesReply(language) {
  const notices = getLatestNotices(3)
  return {
    text: chooseText(language, 'Taaza notice: ', 'Latest notice: ') + notices[0].title + '. ' + notices[0].text,
    cardType: 'notices',
    cardData: { rows: notices },
  }
}

// Reply for a teacher asking "Which students have low attendance?"
export function buildLowAttendanceReply(text, user, language) {
  if (user.role !== 'teacher') {
    return null // students get the normal attendance reply instead
  }
  const rows = getLowAttendanceForTeacher(user.id)
  if (rows.length === 0) {
    return { text: chooseText(language, 'Aap ke kisi course mein kisi student ki attendance 75% se kam nahi hai.', 'No student is below 75% attendance in your courses.'), cardType: null, cardData: null }
  }
  return {
    text: chooseText(language,
      'Aap ke courses mein ' + rows.length + ' students ki attendance 75% se kam hai. List neeche hai.',
      rows.length + ' students in your courses are below 75% attendance. The list is below.'),
    cardType: 'low_attendance',
    cardData: { rows: rows },
  }
}

// Reply for "Make a quiz on sorting" - a button that opens the Quiz Generator.
export function buildQuizReply(text, user, language) {
  if (user.role !== 'teacher') {
    return {
      text: chooseText(language,
        'Quiz sirf teachers bana sakte hain. Published quizzes aap Portal ke "Quizzes" page par attempt kar sakte hain.',
        'Only teachers can create quizzes. You can attempt published quizzes on the "Quizzes" page of the Portal.'),
      cardType: null,
      cardData: null,
    }
  }
  const topic = detectTopic(text)
  let topicText = chooseText(language, 'kisi bhi topic', 'any topic')
  if (topic !== null) {
    topicText = TOPIC_NAMES[topic]
  }
  return {
    text: chooseText(language,
      'Theek hai! ' + topicText + ' par quiz banane ke liye Quiz Generator tayyar hai. Review kar ke approve karein, phir main portal par publish kar doon ga.',
      'Sure! The Quiz Generator is ready for a quiz on ' + topicText + '. Review and approve it, then I will publish it on the portal.'),
    cardType: 'quiz_link',
    cardData: { topic: topic },
  }
}

// Reply for "Hello / Assalam o Alaikum" - says what Genie can do.
export function buildGreetingReply(user, language) {
  const name = getFirstName(user.name)
  return {
    text: chooseText(language,
      'Assalam o Alaikum ' + name + '! Main Talkly Genie hoon. Aap mujh se timetable, marks, attendance, fee, assignments, room booking, teacher se meeting ya college ke rules ke baare mein pooch sakte hain.',
      'Hello ' + name + '! I am Talkly Genie. You can ask me about your timetable, marks, attendance, fee, assignments, room booking, meetings with teachers or college rules.'),
    cardType: null,
    cardData: null,
  }
}

// Reply for "Thank you / Shukriya".
export function buildThanksReply(language) {
  return { text: chooseText(language, 'Koi baat nahi! Aur kuch poochna hai?', 'You are welcome! Anything else?'), cardType: null, cardData: null }
}

// Reply when Genie did not understand the question - shows example questions.
export function buildUnknownReply(language) {
  return {
    text: chooseText(language,
      'Maaf kijiye, main yeh samajh nahi saka. Aap aisa pooch sakte hain: "Aaj meri classes kab hain?" ya "Meri attendance kitni hai?"',
      'Sorry, I did not understand that. You can ask: "When are my classes today?" or "What is my attendance?"'),
    cardType: null,
    cardData: null,
  }
}

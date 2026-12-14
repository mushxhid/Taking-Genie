// FILE: src/genie/services/quizGeneratorService.js
// PURPOSE: Makes a quiz on a topic for the Faculty Module.
//          Right now it picks random MCQs from our question bank.
// LATER:   The backend will ask the LLM to write NEW questions on the topic.
// CALLED BY: QuizGeneratorPage, replies/otherReplies.js

import questionBank from '../../data/questionBank.json'
import { textHasWord } from './intentService.js'

// Readable name of each topic.
export const TOPIC_NAMES = {
  sorting: 'Sorting Algorithms',
  stack: 'Stacks, Queues & Linked Lists',
  database: 'Databases & SQL',
  web: 'Web Development',
  ai: 'Artificial Intelligence',
  security: 'Information Security',
  programming: 'Programming Fundamentals',
  sdlc: 'Software Engineering',
}

// Words that point to each topic.
const TOPIC_WORDS = {
  sorting: ['sort', 'sorting', 'merge', 'quick', 'bubble'],
  stack: ['stack', 'queue', 'linked list', 'linked'],
  database: ['database', 'sql', 'normalization', 'dbms'],
  web: ['web', 'html', 'css', 'react', 'javascript'],
  ai: ['ai', 'artificial', 'search', 'agent'],
  security: ['security', 'cyber', 'password', 'phishing', 'malware'],
  programming: ['programming', 'loop', 'array', 'c++', 'pf'],
  sdlc: ['software engineering', 'sdlc', 'scrum', 'agile', 'waterfall', 'testing'],
}

/**
 * Finds the topic written in the text, e.g. "sorting par quiz banao" -> "sorting".
 * Returns the topic key or null.
 */
export function detectTopic(text) {
  const lowerText = text.toLowerCase()
  for (const topic in TOPIC_WORDS) {
    for (const word of TOPIC_WORDS[topic]) {
      if (textHasWord(lowerText, word)) {
        return topic
      }
    }
  }
  return null
}

/**
 * Picks "count" random questions of a topic. Each question is copied,
 * so the teacher can edit it without changing the question bank.
 */
export function generateQuiz(topic, count) {
  // 1. collect the questions of this topic
  const topicQuestions = []
  for (const question of questionBank) {
    if (question.topic === topic) {
      topicQuestions.push({ ...question, options: [...question.options] })
    }
  }
  // 2. pick random questions one by one
  const chosen = []
  while (chosen.length < count && topicQuestions.length > 0) {
    const randomIndex = Math.floor(Math.random() * topicQuestions.length)
    chosen.push(topicQuestions[randomIndex])
    topicQuestions.splice(randomIndex, 1) // remove it so it is not picked again
  }
  return chosen
}

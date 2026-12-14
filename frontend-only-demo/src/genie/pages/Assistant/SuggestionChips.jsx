// FILE: src/genie/pages/Assistant/SuggestionChips.jsx
// PURPOSE: Ready-made example questions. Clicking one asks Genie straight away.
//          Only the first 5 are shown; "More questions" shows the rest.
// PROPS: role ("student" or "teacher"), onPick(questionText)

import { useState } from 'react'

const STUDENT_QUESTIONS = [
  'When are my classes today?',
  'Where is the DSA lab today?',
  'What is my attendance?',
  'Show my marks',
  'What is my CGPA?',
  'Which assignments are pending?',
  'Submit my assignment',
  'Book a room for tomorrow',
  'Book a meeting with Sir Ali',
  'Is my fee paid?',
  'What happens if I miss the mid exam?',
  'What are the main steps of merge sort in lecture 4 slide 12?',
]

const TEACHER_QUESTIONS = [
  'When are my classes today?',
  'Which students have low attendance?',
  'Make a quiz on sorting',
  'Book a lab for tomorrow',
  'How many meetings are pending?',
  'What is the makeup exam policy?',
  'What is the latest notice?',
]

// How many questions to show before the "More questions" button is pressed.
const FIRST_SHOWN = 5

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function SuggestionChips(props) {
  const [showAll, setShowAll] = useState(false)

  let questions = STUDENT_QUESTIONS
  if (props.role === 'teacher') {
    questions = TEACHER_QUESTIONS
  }

  // Keep only the first few questions until the user asks for more.
  const shownQuestions = []
  for (let i = 0; i < questions.length; i++) {
    if (showAll || i < FIRST_SHOWN) {
      shownQuestions.push(questions[i])
    }
  }
  const hasMore = !showAll && questions.length > FIRST_SHOWN

  return (
    // The buttons wrap onto new lines (no sideways scrolling).
    <div className="d-flex flex-wrap gap-2 mb-3">
      {shownQuestions.map(function (question) {
        return (
          <button key={question} className="btn btn-sm btn-outline-secondary suggestion-chip text-start" onClick={function () { props.onPick(question) }}>
            {question}
          </button>
        )
      })}
      {hasMore && (
        <button className="btn btn-sm btn-link text-decoration-none" onClick={function () { setShowAll(true) }}>
          More questions ({questions.length - FIRST_SHOWN})
        </button>
      )}
    </div>
  )
}

export default SuggestionChips

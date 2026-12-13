// FILE: src/genie/pages/Assistant/SuggestionChips.jsx
// PURPOSE: Ready-made example questions. Clicking one asks Genie straight away.
//          Only the first 5 are shown; "More questions" shows the rest.
// PROPS: role ("student" or "teacher"), onPick(questionText)

import { useState } from 'react'

const STUDENT_QUESTIONS = [
  'Aaj meri classes kab hain?',
  'Aaj DSA ki lab kis hall mein hai?',
  'Meri attendance kitni hai?',
  'Mere marks batao',
  'Meri CGPA kitni hai?',
  'Meri kaunsi assignments pending hain?',
  'Meri assignment submit kar do',
  'Kal ke liye room book karna hai',
  'Sir Ali se meeting book kar do',
  'Meri fee jama hui hai?',
  'Agar mid exam miss ho jaye to kya hoga?',
  'Lecture 4 slide 12 par merge sort ke main steps kya hain?',
]

const TEACHER_QUESTIONS = [
  'Aaj meri classes kab hain?',
  'Kin students ki attendance kam hai?',
  'Sorting par quiz banao',
  'Kal ke liye lab book karni hai',
  'Meri meetings kitni pending hain?',
  'Makeup exam ki policy kya hai?',
  'Taaza notice kya hai?',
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

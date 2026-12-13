// FILE: src/genie/pages/QuizGenerator/QuizPreview.jsx
// PURPOSE: STEP 2 + 3 - the teacher reviews the questions (can edit or remove them),
//          ticks "I have reviewed", and publishes the quiz.
// PROPS: title, questions, onChange(newQuestions), onPublish()

import { useState } from 'react'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function QuizPreview(props) {
  const [isApproved, setIsApproved] = useState(false)

  // Makes a new list without the question at "indexToRemove" and sends it to the parent.
  function removeQuestion(indexToRemove) {
    const newQuestions = []
    for (let i = 0; i < props.questions.length; i++) {
      if (i !== indexToRemove) {
        newQuestions.push(props.questions[i])
      }
    }
    props.onChange(newQuestions)
  }

  // Makes a new list where only one question has new text, and sends it to the parent.
  function editQuestionText(indexToEdit, newText) {
    const newQuestions = []
    for (let i = 0; i < props.questions.length; i++) {
      if (i === indexToEdit) {
        newQuestions.push({ ...props.questions[i], question: newText })
      } else {
        newQuestions.push(props.questions[i])
      }
    }
    props.onChange(newQuestions)
  }

  return (
    <div className="content-card">
      <h6 className="fw-bold mb-3">2. Review: {props.title} ({props.questions.length} questions)</h6>
      {props.questions.map(function (question, index) {
        return (
          <div key={question.id} className="border rounded p-3 mb-2">
            <div className="d-flex gap-2 mb-2">
              <span className="fw-bold">Q{index + 1}.</span>
              <input className="form-control form-control-sm" value={question.question} onChange={function (e) { editQuestionText(index, e.target.value) }} />
              <button className="btn btn-sm btn-outline-danger" onClick={function () { removeQuestion(index) }} title="Remove question">
                <i className="bi bi-trash"></i>
              </button>
            </div>
            <div className="row small">
              {question.options.map(function (option, optionIndex) {
                const isAnswer = optionIndex === question.answerIndex
                return (
                  <div key={optionIndex} className={'col-6 ' + (isAnswer ? 'text-success fw-bold' : '')}>
                    {isAnswer ? <i className="bi bi-check-circle-fill"></i> : <i className="bi bi-circle"></i>} {option}
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}

      <h6 className="fw-bold mt-3">3. Approve & Publish</h6>
      <div className="form-check mb-2">
        <input className="form-check-input" type="checkbox" id="approve" checked={isApproved} onChange={function (e) { setIsApproved(e.target.checked) }} />
        <label className="form-check-label" htmlFor="approve">I have reviewed all questions and answers.</label>
      </div>
      <button className="btn btn-success" disabled={!isApproved || props.questions.length === 0} onClick={props.onPublish}>
        <i className="bi bi-send-check"></i> Publish to Campus Portal
      </button>
    </div>
  )
}

export default QuizPreview

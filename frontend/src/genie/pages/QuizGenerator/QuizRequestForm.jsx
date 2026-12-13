// FILE: src/genie/pages/QuizGenerator/QuizRequestForm.jsx
// PURPOSE: STEP 1 - teacher picks the course, topic, number of questions and a title.
// PROPS: courses (teacher's courses), startTopic (topic key or null), onGenerate(request)

import { useState } from 'react'
import { TOPIC_NAMES } from '../../services/quizGeneratorService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function QuizRequestForm(props) {
  let firstTopic = 'sorting'
  if (props.startTopic !== null && TOPIC_NAMES[props.startTopic] !== undefined) {
    firstTopic = props.startTopic
  }

  const [offeringId, setOfferingId] = useState(props.courses[0].offeringId)
  const [topic, setTopic] = useState(firstTopic)
  const [count, setCount] = useState(5)
  const [title, setTitle] = useState('Quiz 2: ' + TOPIC_NAMES[firstTopic])

  // When the topic changes, also change the quiz title to match it.
  function changeTopic(newTopic) {
    setTopic(newTopic)
    setTitle('Quiz 2: ' + TOPIC_NAMES[newTopic])
  }

  // Runs when "Generate quiz" is pressed: send the chosen options to the parent page.
  function handleSubmit(event) {
    event.preventDefault()
    props.onGenerate({ offeringId: offeringId, topic: topic, count: count, title: title })
  }

  return (
    <form className="content-card" onSubmit={handleSubmit}>
      <h6 className="fw-bold mb-3">1. What quiz do you need?</h6>
      <label className="form-label">Course</label>
      <select className="form-select mb-2" value={offeringId} onChange={function (e) { setOfferingId(e.target.value) }}>
        {props.courses.map(function (course) {
          return <option key={course.offeringId} value={course.offeringId}>{course.courseTitle} ({course.className})</option>
        })}
      </select>

      <label className="form-label">Topic</label>
      <select className="form-select mb-2" value={topic} onChange={function (e) { changeTopic(e.target.value) }}>
        {Object.keys(TOPIC_NAMES).map(function (key) {
          return <option key={key} value={key}>{TOPIC_NAMES[key]}</option>
        })}
      </select>

      <label className="form-label">Number of questions</label>
      <select className="form-select mb-2" value={count} onChange={function (e) { setCount(Number(e.target.value)) }}>
        <option value={3}>3</option>
        <option value={5}>5</option>
        <option value={6}>6</option>
      </select>

      <label className="form-label">Quiz title</label>
      <input className="form-control mb-3" value={title} onChange={function (e) { setTitle(e.target.value) }} required />

      <button type="submit" className="btn w-100 btn-genie">
        Generate quiz
      </button>
    </form>
  )
}

export default QuizRequestForm

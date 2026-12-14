// FILE: src/portal/pages/student/Quizzes/QuizAttemptPage.jsx
// PURPOSE: Student answers the MCQs of a quiz and submits to see the score.
// SECTIONS: QuizQuestion (repeated for each question)

import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getQuizById, submitAttempt } from '../../../services/quizService.js'
import QuizQuestion from './QuizQuestion.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function QuizAttemptPage() {
  const params = useParams()
  const quiz = getQuizById(params.quizId)
  const studentId = getCurrentUser().id

  // chosenAnswers[i] = option number chosen for question i (null = not answered)
  const [chosenAnswers, setChosenAnswers] = useState(new Array(quiz.questions.length).fill(null))
  const [result, setResult] = useState(null)

  // Remembers the option the student clicked for one question.
  function chooseAnswer(questionIndex, optionIndex) {
    const newAnswers = [...chosenAnswers]
    newAnswers[questionIndex] = optionIndex
    setChosenAnswers(newAnswers)
  }

  // Runs when "Submit" is pressed: check that all questions are answered, then show the score.
  function handleSubmit() {
    if (chosenAnswers.includes(null)) {
      alert('Please answer all questions first.')
      return
    }
    setResult(submitAttempt(quiz, studentId, chosenAnswers))
  }

  return (
    <div>
      <PageHeader icon="bi-patch-question" title={quiz.title} subtitle={quiz.courseTitle + ' | ' + quiz.durationMinutes + ' minutes'} />
      {result !== null && (
        <div className="alert alert-success d-flex justify-content-between align-items-center">
          <span className="fs-5">Your score: <b>{result.score} / {result.total}</b></span>
          <Link to="/portal/student/quizzes" className="btn btn-success btn-sm">Back to Quizzes</Link>
        </div>
      )}
      {quiz.questions.map(function (question, index) {
        return (
          <QuizQuestion
            key={question.id}
            number={index + 1}
            question={question}
            chosen={chosenAnswers[index]}
            showAnswer={result !== null}
            onChoose={function (optionIndex) { chooseAnswer(index, optionIndex) }}
          />
        )
      })}
      {result === null && <button className="btn btn-primary btn-lg" onClick={handleSubmit}>Submit Quiz</button>}
    </div>
  )
}

export default QuizAttemptPage

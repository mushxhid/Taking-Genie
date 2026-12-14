// FILE: src/genie/pages/QuizGenerator/QuizGeneratorPage.jsx
// PURPOSE: FACULTY MODULE - the teacher asks for a quiz, reviews it (remove / edit
//          questions), approves it, and Genie publishes it on the Campus Portal.
// SECTIONS: QuizRequestForm (step 1), QuizPreview (step 2 + 3)

import { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import PageHeader from '../../../shared/components/PageHeader.jsx'
import { getCurrentUser } from '../../../shared/services/authService.js'
import { getMyCourses, publishQuizToPortal } from '../../services/portalAdapter.js'
import { generateQuiz } from '../../services/quizGeneratorService.js'
import QuizRequestForm from './QuizRequestForm.jsx'
import QuizPreview from './QuizPreview.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function QuizGeneratorPage() {
  const user = getCurrentUser()
  const myCourses = getMyCourses(user)
  // Topic can come from the address, e.g. /genie/quiz-generator?topic=sorting
  const [searchParams] = useSearchParams()

  const [request, setRequest] = useState(null)     // what the teacher asked for
  const [questions, setQuestions] = useState([])   // generated questions
  const [isPublished, setIsPublished] = useState(false)

  // Step 1 done: make new questions for the topic the teacher chose.
  function handleGenerate(newRequest) {
    setRequest(newRequest)
    setQuestions(generateQuiz(newRequest.topic, newRequest.count))
    setIsPublished(false)
  }

  // Step 3: save the approved quiz on the Campus Portal, so students can attempt it.
  function handlePublish() {
    publishQuizToPortal(request.offeringId, user.id, request.title, request.topic, questions)
    setIsPublished(true)
  }

  return (
    <div>
      <PageHeader icon="bi-list-check" title="Quiz Generator" subtitle="Generate - Review - Approve - Publish to the Campus Portal" />
      <div className="row g-3">
        <div className="col-lg-4">
          <QuizRequestForm courses={myCourses} startTopic={searchParams.get('topic')} onGenerate={handleGenerate} />
        </div>
        <div className="col-lg-8">
          {isPublished && (
            <div className="alert alert-success d-flex justify-content-between align-items-center">
              <span><i className="bi bi-check-circle"></i> Quiz published on the portal! Students can attempt it now.</span>
              <Link to="/portal/teacher/quizzes" className="btn btn-sm btn-success">View on Portal</Link>
            </div>
          )}
          {request === null && (
            <div className="content-card text-center text-muted py-5">
              
              Choose a course and topic, then press "Generate Quiz".
            </div>
          )}
          {request !== null && !isPublished && (
            <QuizPreview title={request.title} questions={questions} onChange={setQuestions} onPublish={handlePublish} />
          )}
        </div>
      </div>
    </div>
  )
}

export default QuizGeneratorPage

// FILE: src/portal/pages/student/Quizzes/StudentQuizzesPage.jsx
// PURPOSE: Published quizzes of the student's courses. Open a quiz to attempt it.

import { Link } from 'react-router-dom'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import EmptyState from '../../../../shared/components/EmptyState.jsx'
import { getCurrentUser } from '../../../../shared/services/authService.js'
import { getQuizzesForStudent, getAttempt } from '../../../services/quizService.js'
import { formatDate } from '../../../../shared/utils/dateUtils.js'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function StudentQuizzesPage() {
  const studentId = getCurrentUser().id
  const quizzes = getQuizzesForStudent(studentId)

  return (
    <div>
      <PageHeader icon="bi-patch-question" title="Quizzes" subtitle="Online quizzes of your courses" />
      <div className="content-card">
        {quizzes.length === 0 && <EmptyState icon="bi-patch-question" message="No quiz has been published for your class yet." />}
        {quizzes.map(function (quiz) {
          const attempt = getAttempt(quiz.id, studentId)
          return (
            <div key={quiz.id} className="border rounded p-3 mb-2 d-flex align-items-center">
              <div className="flex-grow-1">
                <div className="fw-semibold">{quiz.title}</div>
                <div className="small text-muted">{quiz.courseTitle} | {quiz.questions.length} questions | {quiz.durationMinutes} minutes | {formatDate(quiz.publishedOn)}</div>
              </div>
              {attempt !== null && <span className="badge bg-success fs-6">Score: {attempt.score}/{attempt.total}</span>}
              {attempt === null && <Link to={'/portal/student/quizzes/' + quiz.id} className="btn btn-primary btn-sm">Attempt</Link>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default StudentQuizzesPage

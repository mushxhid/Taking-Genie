// FILE: src/portal/pages/teacher/Quizzes/TeacherQuizzesTable.jsx
// PURPOSE: Table of a teacher's quizzes. Shows where the quiz was made (Portal or Genie).
// PROPS: quizzes (list)

import StatusBadge from '../../../../shared/components/StatusBadge.jsx'
import { formatDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function TeacherQuizzesTable(props) {
  return (
    <table className="table align-middle">
      <thead className="table-light">
        <tr><th>Title</th><th>Course</th><th>Questions</th><th>Published</th><th>Made With</th><th>Status</th></tr>
      </thead>
      <tbody>
        {props.quizzes.map(function (quiz) {
          return (
            <tr key={quiz.id}>
              <td className="fw-semibold">{quiz.title}</td>
              <td><div className="small">{quiz.courseTitle}</div><div className="small text-muted">{quiz.className}</div></td>
              <td>{quiz.questions.length}</td>
              <td>{formatDate(quiz.publishedOn)}</td>
              <td>
                {quiz.createdWith === 'Talkly Genie'
                  ? <span className="badge text-bg-light border">Talkly Genie</span>
                  : <span className="badge text-bg-light border">Portal</span>}
              </td>
              <td><StatusBadge status={quiz.status} /></td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export default TeacherQuizzesTable

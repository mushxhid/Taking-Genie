// FILE: src/genie/pages/Assistant/cards/QuizLinkCard.jsx
// PURPOSE: Button that opens the Quiz Generator with the topic already selected.
// PROPS: data ({ topic } - topic key or null)

import { Link } from 'react-router-dom'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function QuizLinkCard(props) {
  let link = '/genie/quiz-generator'
  if (props.data.topic !== null) {
    link = link + '?topic=' + props.data.topic // e.g. /genie/quiz-generator?topic=sorting
  }
  return (
    <Link to={link} className="btn btn-sm btn-genie mt-2">
      Open Quiz Generator
    </Link>
  )
}

export default QuizLinkCard

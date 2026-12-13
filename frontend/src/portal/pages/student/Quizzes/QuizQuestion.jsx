// FILE: src/portal/pages/student/Quizzes/QuizQuestion.jsx
// PURPOSE: One MCQ with 4 options (radio buttons). After submit, shows right/wrong colors.
// PROPS: number, question, chosen (option number or null), showAnswer, onChoose(optionIndex)

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function QuizQuestion(props) {
  // Chooses the color of an option after the quiz is submitted.
  function getOptionClass(optionIndex) {
    if (!props.showAnswer) {
      return ''
    }
    if (optionIndex === props.question.answerIndex) {
      return 'text-success fw-bold'
    }
    if (optionIndex === props.chosen) {
      return 'text-danger text-decoration-line-through'
    }
    return ''
  }

  return (
    <div className="content-card">
      <div className="fw-semibold mb-2">Q{props.number}. {props.question.question}</div>
      {props.question.options.map(function (option, optionIndex) {
        return (
          <div key={optionIndex} className="form-check">
            <input
              className="form-check-input" type="radio"
              id={props.question.id + '-' + optionIndex}
              checked={props.chosen === optionIndex}
              disabled={props.showAnswer}
              onChange={function () { props.onChoose(optionIndex) }}
            />
            <label className={'form-check-label ' + getOptionClass(optionIndex)} htmlFor={props.question.id + '-' + optionIndex}>
              {option}
            </label>
          </div>
        )
      })}
    </div>
  )
}

export default QuizQuestion

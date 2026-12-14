// FILE: src/portal/components/SemesterSelector.jsx
// PURPOSE: Buttons to choose a semester (1 to 8, or only the running ones).
// PROPS: semesters (list of numbers), selected (number), onSelect(semester)

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function SemesterSelector(props) {
  return (
    <div className="btn-group flex-wrap mb-3">
      {props.semesters.map(function (semester) {
        let className = 'btn btn-outline-primary'
        if (semester === props.selected) {
          className = 'btn btn-primary'
        }
        return (
          <button key={semester} className={className} onClick={function () { props.onSelect(semester) }}>
            Semester {semester}
          </button>
        )
      })}
    </div>
  )
}

export default SemesterSelector

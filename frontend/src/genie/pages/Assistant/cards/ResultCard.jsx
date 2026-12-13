// FILE: src/genie/pages/Assistant/cards/ResultCard.jsx
// PURPOSE: CGPA + GPA of each completed semester as small bars.
// PROPS: data ({ cgpa, semesters })

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function ResultCard(props) {
  return (
    <div className="border rounded mt-2 p-2 bg-white">
      <div className="d-flex justify-content-between mb-2">
        <span className="small fw-bold">Semester-wise GPA</span>
        <span className="badge bg-primary">CGPA {props.data.cgpa.toFixed(2)}</span>
      </div>
      {props.data.semesters.map(function (semester) {
        return (
          <div key={semester.semester} className="d-flex align-items-center gap-2 small mb-1">
            <span style={{ width: '90px' }}>Semester {semester.semester}</span>
            <div className="progress flex-grow-1" style={{ height: '8px' }}>
              {/* GPA is out of 4, so GPA / 4 * 100 = width in % */}
              <div className="progress-bar" style={{ width: (semester.gpa / 4) * 100 + '%', backgroundColor: 'var(--genie-accent)' }}></div>
            </div>
            <span className="fw-semibold">{semester.gpa.toFixed(2)}</span>
          </div>
        )
      })}
    </div>
  )
}

export default ResultCard

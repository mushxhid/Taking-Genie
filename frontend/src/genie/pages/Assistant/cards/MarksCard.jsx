// FILE: src/genie/pages/Assistant/cards/MarksCard.jsx
// PURPOSE: Small marks table inside the chat.
// PROPS: data ({ rows: marks rows from the portal })

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function MarksCard(props) {
  return (
    <div className="border rounded mt-2 bg-white table-responsive">
      <table className="table table-sm mb-0 small">
        <thead className="table-light">
          <tr><th>Course</th><th>Q1</th><th>Q2</th><th>A1</th><th>Mid</th><th>Total</th></tr>
        </thead>
        <tbody>
          {props.data.rows.map(function (row) {
            return (
              <tr key={row.offeringId}>
                <td>{row.shortName}</td>
                <td>{row.quiz1}</td>
                <td>{row.quiz2}</td>
                <td>{row.assignment1}</td>
                <td>{row.mid}</td>
                <td className="fw-bold">{row.obtained}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default MarksCard

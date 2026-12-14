// FILE: src/genie/pages/Assistant/cards/PolicyCard.jsx
// PURPOSE: Shows the document parts the answer came from (the SOURCES of the RAG answer),
//          so the user can trust that Genie did not make it up.
// PROPS: data ({ answers: [{ title, text, documentTitle, page }] })

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function PolicyCard(props) {
  return (
    <div className="mt-2">
      {props.data.answers.map(function (answer, index) {
        return (
          <div key={answer.title} className="border-start border-3 bg-white p-2 mb-1 small">
            <div className="fw-bold">{index === 0 ? 'Source' : 'Related'}: {answer.title}</div>
            {index > 0 && <div>{answer.text}</div>}
            <div className="text-muted"><i className="bi bi-file-earmark-pdf text-danger"></i> {answer.documentTitle} - page {answer.page}</div>
          </div>
        )
      })}
    </div>
  )
}

export default PolicyCard

// FILE: src/genie/pages/Assistant/UnderstandingPanel.jsx
// PURPOSE: Shows HOW Genie understood the last question, step by step
//          (very useful to explain the pipeline in the viva).
// PROPS: trace ({ spokenText, normalizedText, intent, dataSource }) or null

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function UnderstandingPanel(props) {
  const trace = props.trace

  // Each step: [step title, value]
  let steps = []
  if (trace !== null) {
    steps = [
      ['Heard (speech to text)', trace.spokenText],
      ['Cleaned (normalization)', trace.normalizedText],
      ['Intent', trace.intent],
      ['Language of reply', trace.language === 'english' ? 'English' : 'Roman Urdu'],
      ['Data from', trace.dataSource],
      ['Reply', 'Spoken aloud + data card'],
    ]
  }

  return (
    <div className="content-card">
      <h6 className="fw-semibold mb-3">How the question was understood</h6>
      {trace === null && <p className="text-muted small mb-0">Ask something and each step will appear here.</p>}
      {steps.map(function (step) {
        return (
          <div key={step[0]} className="trace-step">
            <div className="small text-muted">{step[0]}</div>
            <div className="small fw-semibold">{step[1]}</div>
          </div>
        )
      })}
    </div>
  )
}

export default UnderstandingPanel

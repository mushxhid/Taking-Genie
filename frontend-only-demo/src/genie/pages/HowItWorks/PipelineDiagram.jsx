// FILE: src/genie/pages/HowItWorks/PipelineDiagram.jsx
// PURPOSE: Boxes and arrows showing the steps from voice to answer.

// Each step: [title, technology, icon]
const PIPELINE_STEPS = [
  ['Speak', 'Microphone (browser)', 'bi-mic-fill'],
  ['Speech to Text', 'Whisper / faster-whisper', 'bi-soundwave'],
  ['Clean Text', 'Roman Urdu normalizer', 'bi-funnel'],
  ['Find Intent', 'LLM (Groq / Gemini)', 'bi-bullseye'],
  ['Get Data', 'Portal API or RAG (ChromaDB)', 'bi-database'],
  ['Reply', 'edge-tts voice + data card', 'bi-volume-up'],
]

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function PipelineDiagram() {
  return (
    <div className="content-card">
      <h6 className="fw-bold mb-3">1. The Voice Pipeline (one question, start to end)</h6>
      <div className="d-flex flex-wrap align-items-center gap-2">
        {PIPELINE_STEPS.map(function (step, index) {
          return (
            <div key={step[0]} className="d-flex align-items-center gap-2">
              <div className="text-center border rounded p-3 bg-white" style={{ width: '150px' }}>
                <i className={'bi ' + step[2] + ' fs-4 text-secondary'}></i>
                <div className="fw-bold small">{step[0]}</div>
                <div className="small text-muted">{step[1]}</div>
              </div>
              {index < PIPELINE_STEPS.length - 1 && <i className="bi bi-arrow-right fs-4 text-muted"></i>}
            </div>
          )
        })}
      </div>
      <p className="small text-muted mt-3 mb-0">
        Policy questions go to <b>RAG</b> (answers only from college documents, with source).
        Task questions (timetable, marks, booking...) go to the <b>Campus Portal API</b> through function calling.
      </p>
    </div>
  )
}

export default PipelineDiagram

// FILE: src/genie/pages/HowItWorks/DemoStatusTable.jsx
// PURPOSE: Honest table: what each part uses in this frontend demo, and what the
//          backend will use in the final system.

// [part, frontend demo (now), final system (backend)]
const ROWS = [
  ['Speech to text', 'Browser speech recognition', 'Whisper (faster-whisper) on FastAPI'],
  ['Understanding (intent)', 'Keyword rules (intentService.js)', 'LLM with function calling (Groq / Gemini)'],
  ['Policy answers (RAG)', 'Keyword search on document chunks', 'ChromaDB vector search + LLM'],
  ['Text to speech', 'Browser speech synthesis', 'edge-tts'],
  ['Campus data', 'Sample JSON + browser storage', 'PostgreSQL / SQLite through FastAPI'],
  ['Quiz generation', 'Random MCQs from a question bank', 'LLM writes new MCQs on the topic'],
]

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function DemoStatusTable() {
  return (
    <div className="content-card">
      <h6 className="fw-bold mb-3">3. Frontend Demo vs Final System</h6>
      <table className="table align-middle mb-0">
        <thead className="table-light">
          <tr><th>Part</th><th>Now (frontend demo)</th><th>Final (with backend)</th></tr>
        </thead>
        <tbody>
          {ROWS.map(function (row) {
            return (
              <tr key={row[0]}>
                <td className="fw-semibold">{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default DemoStatusTable

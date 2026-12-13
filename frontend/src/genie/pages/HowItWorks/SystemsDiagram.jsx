// FILE: src/genie/pages/HowItWorks/SystemsDiagram.jsx
// PURPOSE: Shows the TWO separate systems and the adapter between them,
//          and answers "why did you build your own CRM?".

// Section component: React calls this function and shows the JSX (HTML-like code) it returns.
function SystemsDiagram() {
  return (
    <div className="content-card">
      <h6 className="fw-bold mb-3">2. Two Separate Systems</h6>
      <div className="row g-3 align-items-center text-center">
        <div className="col-md-4">
          <div className="system-panel genie">
            <div className="fw-bold">Talkly Genie (our FYP)</div>
            <div className="small text-muted">Voice, AI, RAG, alerts, quiz generator. Has NO student data of its own.</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="border rounded p-3 bg-light">
            <div className="fw-bold">Portal Adapter</div>
            <div className="small text-muted">The only connection. To use a real university CRM, only the adapter is changed.</div>
            <div className="fs-4 text-muted"><i className="bi bi-arrow-left-right"></i></div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="system-panel">
            <div className="fw-bold">Campus Portal (Mock CRM)</div>
            <div className="small text-muted">Owns the data: students, teachers, courses, timetable, attendance, marks, fees, rooms.</div>
          </div>
        </div>
      </div>
      <div className="alert alert-light border small mt-3 mb-0">
        <b>Why our own CRM?</b> The university cannot give access to its real CRM. So we built a simulated
        Campus Portal with realistic sample data. Genie talks to it exactly like it would talk to a real CRM.
      </div>
    </div>
  )
}

export default SystemsDiagram

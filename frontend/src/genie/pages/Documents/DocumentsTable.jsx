// FILE: src/genie/pages/Documents/DocumentsTable.jsx
// PURPOSE: Table of all documents in Genie's knowledge base.
// PROPS: documents (list)

import StatusBadge from '../../../shared/components/StatusBadge.jsx'
import { formatDate } from '../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function DocumentsTable(props) {
  return (
    <div className="content-card">
      <h6 className="fw-bold mb-3">Knowledge Base ({props.documents.length} documents)</h6>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead className="table-light">
            <tr><th>Document</th><th>Type</th><th>Pages</th><th>Uploaded</th><th>Status</th></tr>
          </thead>
          <tbody>
            {props.documents.map(function (document) {
              return (
                <tr key={document.id}>
                  <td>
                    <div className="fw-semibold"><i className="bi bi-file-earmark-pdf text-danger me-1"></i>{document.title}</div>
                    <div className="small text-muted">{document.fileName}</div>
                  </td>
                  <td><span className="badge bg-light text-dark border">{document.type}</span></td>
                  <td>{document.pages}</td>
                  <td className="small">{formatDate(document.uploadedOn)}<div className="text-muted">{document.uploadedBy}</div></td>
                  <td><StatusBadge status={document.status} /></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DocumentsTable

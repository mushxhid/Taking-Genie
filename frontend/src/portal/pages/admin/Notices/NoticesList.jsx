// FILE: src/portal/pages/admin/Notices/NoticesList.jsx
// PURPOSE: All notices with a Delete button.
// PROPS: notices (list), onChanged() - called after a notice is deleted

import { deleteNotice } from '../../../services/noticeService.js'
import { formatDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function NoticesList(props) {
  // Runs when "Delete" is pressed: ask first, then remove the notice.
  function handleDelete(noticeId) {
    if (window.confirm('Delete this notice?')) {
      deleteNotice(noticeId)
      props.onChanged()
    }
  }

  return (
    <div className="content-card">
      <h6 className="fw-bold mb-3">All Notices</h6>
      {props.notices.map(function (notice) {
        return (
          <div key={notice.id} className="border rounded p-3 mb-2">
            <div className="d-flex justify-content-between">
              <span className="fw-semibold">{notice.title}</span>
              <button className="btn btn-sm btn-outline-danger" onClick={function () { handleDelete(notice.id) }}>
                <i className="bi bi-trash"></i>
              </button>
            </div>
            <div className="small text-muted mb-1">{formatDate(notice.date)} | {notice.category}</div>
            <div>{notice.text}</div>
          </div>
        )
      })}
    </div>
  )
}

export default NoticesList

// FILE: src/portal/components/RecentNotices.jsx
// PURPOSE: Card with the latest notices (used on all dashboards).
// PROPS: count (how many notices to show)

import { getAllNotices } from '../services/noticeService.js'
import { formatDate } from '../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function RecentNotices(props) {
  const notices = getAllNotices().slice(0, props.count)

  return (
    <div className="content-card h-100">
      <h6 className="fw-bold mb-3"><i className="bi bi-megaphone me-2"></i>Notice Board</h6>
      {notices.map(function (notice) {
        return (
          <div key={notice.id} className="border-bottom py-2">
            <div className="d-flex justify-content-between">
              <span className="fw-semibold">{notice.title}</span>
              <span className="badge bg-light text-dark border">{notice.category}</span>
            </div>
            <div className="small text-muted">{formatDate(notice.date)}</div>
            <div className="small">{notice.text}</div>
          </div>
        )
      })}
    </div>
  )
}

export default RecentNotices

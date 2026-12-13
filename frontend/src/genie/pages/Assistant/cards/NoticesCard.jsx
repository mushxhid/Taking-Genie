// FILE: src/genie/pages/Assistant/cards/NoticesCard.jsx
// PURPOSE: Latest notices from the portal.
// PROPS: data ({ rows })

import { formatDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function NoticesCard(props) {
  return (
    <div className="border rounded mt-2 p-2 bg-white">
      {props.data.rows.map(function (notice) {
        return (
          <div key={notice.id} className="border-bottom py-1 small">
            <div className="fw-semibold">{notice.title}</div>
            <div className="text-muted">{formatDate(notice.date)} | {notice.category}</div>
          </div>
        )
      })}
    </div>
  )
}

export default NoticesCard

// FILE: src/portal/pages/admin/Notices/NoticesPage.jsx
// PURPOSE: Admin posts and deletes notices for students and teachers.
// SECTIONS: NoticeForm, NoticesList

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import { getAllNotices } from '../../../services/noticeService.js'
import NoticeForm from './NoticeForm.jsx'
import NoticesList from './NoticesList.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function NoticesPage() {
  const [notices, setNotices] = useState(getAllNotices())

  // Reads the notices again, so a new or deleted notice shows at once.
  function refreshNotices() {
    setNotices(getAllNotices())
  }

  return (
    <div>
      <PageHeader icon="bi-megaphone" title="Notices" subtitle="Announcements shown on every dashboard" />
      <div className="row g-3">
        <div className="col-lg-4"><NoticeForm onPosted={refreshNotices} /></div>
        <div className="col-lg-8"><NoticesList notices={notices} onChanged={refreshNotices} /></div>
      </div>
    </div>
  )
}

export default NoticesPage

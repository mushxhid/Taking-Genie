// FILE: src/portal/pages/admin/Teachers/TeachersPage.jsx
// PURPOSE: List of all teachers with search.
// SECTIONS: SearchBox, TeachersTable

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import SearchBox from '../../../../shared/components/SearchBox.jsx'
import { getAllTeachers } from '../../../services/teacherService.js'
import TeachersTable from './TeachersTable.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function TeachersPage() {
  const [searchText, setSearchText] = useState('')
  const teachers = getAllTeachers()

  const filteredTeachers = []
  for (const teacher of teachers) {
    const text = (teacher.name + ' ' + teacher.designation + ' ' + teacher.email).toLowerCase()
    if (text.includes(searchText.toLowerCase())) {
      filteredTeachers.push(teacher)
    }
  }

  return (
    <div>
      <PageHeader icon="bi-person-badge" title="Teachers" subtitle={'Department of Information Technology - ' + teachers.length + ' faculty members'} />
      <div className="content-card">
        <div className="mb-3">
          <SearchBox value={searchText} onChange={setSearchText} placeholder="Search by name, designation or email..." />
        </div>
        <TeachersTable teachers={filteredTeachers} />
      </div>
    </div>
  )
}

export default TeachersPage

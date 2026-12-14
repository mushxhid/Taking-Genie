// FILE: src/portal/pages/admin/Students/StudentsPage.jsx
// PURPOSE: List of all students with search, semester filter and "Add Student" form.
// SECTIONS: StudentFilters, AddStudentForm, StudentsTable

import { useState } from 'react'
import PageHeader from '../../../../shared/components/PageHeader.jsx'
import { getAllStudents } from '../../../services/studentService.js'
import StudentFilters from './StudentFilters.jsx'
import StudentsTable from './StudentsTable.jsx'
import AddStudentForm from './AddStudentForm.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function StudentsPage() {
  const [students, setStudents] = useState(getAllStudents())
  const [searchText, setSearchText] = useState('')
  const [semester, setSemester] = useState('All')
  const [showForm, setShowForm] = useState(false)

  // Keep only the students that match the search text and selected semester.
  const filteredStudents = []
  for (const student of students) {
    const text = (student.name + ' ' + student.regNo).toLowerCase()
    const matchesSearch = text.includes(searchText.toLowerCase())
    const matchesSemester = semester === 'All' || student.semester === Number(semester)
    if (matchesSearch && matchesSemester) {
      filteredStudents.push(student)
    }
  }

  // Called by AddStudentForm after a student is saved: refresh the table and hide the form.
  function handleStudentAdded() {
    setStudents(getAllStudents()) // read the list again so the new student shows
    setShowForm(false)
  }

  return (
    <div>
      <PageHeader icon="bi-people" title="Students" subtitle={students.length + ' students registered'}>
        <button className="btn btn-primary" onClick={function () { setShowForm(!showForm) }}>
          <i className="bi bi-person-plus"></i> Add Student
        </button>
      </PageHeader>
      {showForm && <AddStudentForm onAdded={handleStudentAdded} />}
      <div className="content-card">
        <StudentFilters searchText={searchText} onSearchChange={setSearchText} semester={semester} onSemesterChange={setSemester} />
        <StudentsTable students={filteredStudents} />
      </div>
    </div>
  )
}

export default StudentsPage

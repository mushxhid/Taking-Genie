// FILE: src/portal/pages/admin/Students/StudentFilters.jsx
// PURPOSE: Search box + semester dropdown above the students table.
// PROPS: searchText, onSearchChange, semester, onSemesterChange

import SearchBox from '../../../../shared/components/SearchBox.jsx'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function StudentFilters(props) {
  return (
    <div className="row g-2 mb-3">
      <div className="col-md-8">
        <SearchBox value={props.searchText} onChange={props.onSearchChange} placeholder="Search by name or registration no..." />
      </div>
      <div className="col-md-4">
        <select className="form-select" value={props.semester} onChange={function (event) { props.onSemesterChange(event.target.value) }}>
          <option value="All">All semesters</option>
          <option value="1">Semester 1</option>
          <option value="3">Semester 3</option>
          <option value="5">Semester 5</option>
          <option value="7">Semester 7</option>
        </select>
      </div>
    </div>
  )
}

export default StudentFilters

// FILE: src/portal/pages/admin/Students/AddStudentForm.jsx
// PURPOSE: Form to register a new student.
// PROPS: onAdded() - called after the student is saved

import { useState } from 'react'
import { addStudent } from '../../../services/studentService.js'
import { getTodayDate } from '../../../../shared/utils/dateUtils.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function AddStudentForm(props) {
  // One state object holds all the form fields.
  const [form, setForm] = useState({
    regNo: '',
    name: '',
    fatherName: '',
    gender: 'Female',
    semester: '1',
    phone: '',
    address: '',
    admissionDate: getTodayDate(),
  })

  // Updates one field of the form, e.g. updateField("name", "Ayesha").
  function updateField(fieldName, value) {
    setForm({ ...form, [fieldName]: value })
  }

  // Runs when the form is sent: save the new student, then tell the parent page.
  function handleSubmit(event) {
    event.preventDefault()
    addStudent(form)
    alert('Student ' + form.name + ' added. Default password: student123')
    props.onAdded()
  }

  return (
    <form className="content-card" onSubmit={handleSubmit}>
      <h6 className="fw-bold mb-3">New Student</h6>
      <div className="row g-3">
        <div className="col-md-4">
          <label className="form-label">Registration No</label>
          <input className="form-control" placeholder="2026-FLC-31" value={form.regNo} onChange={function (e) { updateField('regNo', e.target.value) }} required />
        </div>
        <div className="col-md-4">
          <label className="form-label">Full Name</label>
          <input className="form-control" value={form.name} onChange={function (e) { updateField('name', e.target.value) }} required />
        </div>
        <div className="col-md-4">
          <label className="form-label">Father Name</label>
          <input className="form-control" value={form.fatherName} onChange={function (e) { updateField('fatherName', e.target.value) }} required />
        </div>
        <div className="col-md-3">
          <label className="form-label">Gender</label>
          <select className="form-select" value={form.gender} onChange={function (e) { updateField('gender', e.target.value) }}>
            <option>Female</option>
            <option>Male</option>
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label">Semester</label>
          <select className="form-select" value={form.semester} onChange={function (e) { updateField('semester', e.target.value) }}>
            <option value="1">1</option>
            <option value="3">3</option>
            <option value="5">5</option>
            <option value="7">7</option>
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label">Phone</label>
          <input className="form-control" placeholder="0300-1234567" value={form.phone} onChange={function (e) { updateField('phone', e.target.value) }} />
        </div>
        <div className="col-md-3">
          <label className="form-label">Admission Date</label>
          <input type="date" className="form-control" value={form.admissionDate} onChange={function (e) { updateField('admissionDate', e.target.value) }} />
        </div>
        <div className="col-12">
          <label className="form-label">Address</label>
          <input className="form-control" value={form.address} onChange={function (e) { updateField('address', e.target.value) }} />
        </div>
      </div>
      <button type="submit" className="btn btn-success mt-3"><i className="bi bi-save"></i> Save Student</button>
    </form>
  )
}

export default AddStudentForm

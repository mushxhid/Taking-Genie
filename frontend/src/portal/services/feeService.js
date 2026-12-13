// FILE: src/portal/services/feeService.js
// PURPOSE: Fee vouchers of students (paid / unpaid) and late fee calculation.
// CALLED BY: Fees page (admin), Fee page (student), Talkly Genie (through portalAdapter)

import { readTable, saveTable } from '../../database/fakeDatabase.js'
import { getStudentById } from './studentService.js'
import { getTodayDate } from '../../shared/utils/dateUtils.js'

// Late fee per day after the due date (from the Fee Policy).
export const LATE_FEE_PER_DAY = 50

/**
 * Returns all fee vouchers with the student's name and reg no.
 */
export function getAllFees() {
  const fees = readTable('fees')
  const result = []
  for (const fee of fees) {
    const student = getStudentById(fee.studentId)
    result.push({ ...fee, studentName: student.name, regNo: student.regNo, semester: student.semester })
  }
  return result
}

/**
 * Returns the fee voucher of one student, or null.
 */
export function getFeeForStudent(studentId) {
  const fees = readTable('fees')
  for (const fee of fees) {
    if (fee.studentId === studentId) {
      return fee
    }
  }
  return null
}

/**
 * Late fee = number of days after due date x Rs. 50 (only for unpaid vouchers).
 */
export function calculateLateFee(fee) {
  if (fee.status === 'Paid') {
    return 0
  }
  const dueDate = new Date(fee.dueDate + 'T00:00:00')
  const today = new Date(getTodayDate() + 'T00:00:00')
  const oneDay = 24 * 60 * 60 * 1000
  const lateDays = Math.floor((today - dueDate) / oneDay)
  if (lateDays <= 0) {
    return 0
  }
  return lateDays * LATE_FEE_PER_DAY
}

/**
 * Marks a voucher as paid today (used by the admin office).
 */
export function markFeeAsPaid(feeId) {
  const fees = readTable('fees')
  for (const fee of fees) {
    if (fee.id === feeId) {
      fee.status = 'Paid'
      fee.paidOn = getTodayDate()
    }
  }
  saveTable('fees', fees)
}

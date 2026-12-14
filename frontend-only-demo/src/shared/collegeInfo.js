// FILE: src/shared/collegeInfo.js
// PURPOSE: The name of our college and the current session, written in ONE place.
//          Change it here and every Portal header and the Portal login page change with it.
//          The college logo is the file src/assets/college-logo.png.
// USED IN: Portal header + login page, home page, shared/utils/dateUtils.js

// Shown only in the Portal (the college's own system), not in Talkly Genie.
export const COLLEGE_NAME = 'Federal Government Degree College Lahore Cantt'
export const SYSTEM_NAME = 'Campus Management System'
export const CURRENT_SESSION = 'Fall 2026'
export const PROGRAM_NAME = 'BS Information Technology'

// The date the app treats as "today" (a Monday in the middle of the Fall 2026 semester).
// The sample data is made for Fall 2026, so a fixed date keeps the demo the same on
// any day (e.g. on viva day in 2027 assignments will not all show as "Missed").
// Write '' (empty text) here to use the computer's real date instead.
export const DEMO_TODAY = '2026-12-14'

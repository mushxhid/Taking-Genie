// FILE: src/portal/services/noticeService.js
// PURPOSE: Notice board (announcements by the admin office).
// CALLED BY: Notices page, dashboards, Talkly Genie (through portalAdapter)

import { readTable, saveTable, createId } from '../../database/fakeDatabase.js'
import { getTodayDate } from '../../shared/utils/dateUtils.js'

/**
 * Returns all notices, newest first.
 */
export function getAllNotices() {
  const notices = readTable('notices')
  notices.sort(function (first, second) {
    if (first.date > second.date) {
      return -1
    }
    return 1
  })
  return notices
}

/**
 * Adds a new notice with today's date.
 */
export function addNotice(title, category, text) {
  const notices = readTable('notices')
  const notice = {
    id: createId('N'),
    date: getTodayDate(),
    category: category,
    title: title,
    text: text,
  }
  notices.push(notice)
  saveTable('notices', notices)
  return notice
}

/**
 * Deletes a notice.
 */
export function deleteNotice(noticeId) {
  const notices = readTable('notices')
  const remaining = []
  for (const notice of notices) {
    if (notice.id !== noticeId) {
      remaining.push(notice)
    }
  }
  saveTable('notices', remaining)
}

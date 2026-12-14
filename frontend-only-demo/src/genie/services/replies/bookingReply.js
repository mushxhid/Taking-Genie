// FILE: src/genie/services/replies/bookingReply.js
// PURPOSE: Answers "Kal ke liye lab book kar do" / "Koi khali room hai?"
//          The card lets the user pick a time and a FREE room, then books it on the portal.
// RETURNS: { text, cardType: 'booking', cardData }

import { findDayInText, chooseText } from './replyHelpers.js'
import { formatDate } from '../../../shared/utils/dateUtils.js'

// Reply for "Book a room for tomorrow" - a card to choose the time and a free room.
export function buildBookingReply(text, user, language) {
  const day = findDayInText(text)
  const label = chooseText(language, day.label, day.englishLabel)

  if (day.dayName === 'Saturday' || day.dayName === 'Sunday') {
    return {
      text: chooseText(language,
        day.label + ' ' + day.dayName + ' hai, college band hoga. Kisi aur din ke liye poochein.',
        day.englishLabel + ' is ' + day.dayName + ' and the college is closed. Please ask for another day.'),
      cardType: null,
      cardData: null,
    }
  }

  return {
    text: chooseText(language,
      day.label + ' (' + formatDate(day.dateText) + ') ke liye time chunein, main aap ko khali rooms dikha doon ga. Phir "Book" dabayein.',
      'Choose a time for ' + day.englishLabel.toLowerCase() + ' (' + formatDate(day.dateText) + ') and I will show the free rooms. Then press "Book".'),
    cardType: 'booking',
    cardData: { dateText: day.dateText, dayLabel: label + ' - ' + formatDate(day.dateText) },
  }
}

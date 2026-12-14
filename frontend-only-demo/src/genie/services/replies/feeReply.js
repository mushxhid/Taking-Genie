// FILE: src/genie/services/replies/feeReply.js
// PURPOSE: Answers "Meri fee jama hui hai?" / "Fee voucher batao"
// RETURNS: { text, cardType: 'fee', cardData }

import { getMyFee } from '../portalAdapter.js'
import { formatDate } from '../../../shared/utils/dateUtils.js'
import { chooseText } from './replyHelpers.js'

// Reply for "Is my fee paid?" - paid date, or the amount due with late fee.
export function buildFeeReply(text, user, language) {
  if (user.role !== 'student') {
    return { text: chooseText(language, 'Fee ki maloomat sirf students ke liye hai.', 'Fee details are only for students.'), cardType: null, cardData: null }
  }

  const fee = getMyFee(user.id)
  if (fee === null) {
    return { text: chooseText(language, 'Aap ka fee voucher abhi jaari nahi hua.', 'Your fee voucher has not been issued yet.'), cardType: null, cardData: null }
  }

  const amount = 'Rs. ' + fee.totalAmount.toLocaleString()
  if (fee.status === 'Paid') {
    return {
      text: chooseText(language,
        'Aap ki Fall 2026 ki fee (' + amount + ') ' + formatDate(fee.paidOn) + ' ko jama ho chuki hai.',
        'Your Fall 2026 fee (' + amount + ') was paid on ' + formatDate(fee.paidOn) + '.'),
      cardType: 'fee',
      cardData: fee,
    }
  }

  const lateFee = 'Rs. ' + fee.lateFee.toLocaleString()
  const total = 'Rs. ' + (fee.totalAmount + fee.lateFee).toLocaleString()
  return {
    text: chooseText(language,
      'Aap ki fee abhi jama nahi hui. Last date ' + formatDate(fee.dueDate) + ' thi, is liye ' + lateFee + ' late fee lag chuki hai. Total ' + total + ' jama karwana hai.',
      'Your fee is not paid yet. The last date was ' + formatDate(fee.dueDate) + ', so a late fee of ' + lateFee + ' has been added. You need to pay ' + total + ' in total.'),
    cardType: 'fee',
    cardData: fee,
  }
}

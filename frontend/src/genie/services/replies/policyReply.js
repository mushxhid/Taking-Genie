// FILE: src/genie/services/replies/policyReply.js
// PURPOSE: Answers questions about college rules and uploaded documents using RAG:
//          1. Retrieve: find the best matching document parts (policySearchService)
//          2. Answer:   reply ONLY with what the document says + show the source
//          If nothing is found, Genie says so honestly instead of guessing.
//          (The documents are in English, so the answer itself is the document's text.)
// RETURNS: { text, cardType: 'policy', cardData }

import { searchPolicies } from '../policySearchService.js'
import { chooseText } from './replyHelpers.js'

// Reply for a rules / document question: the best matching part of a document + its source.
export function buildPolicyReply(text, language) {
  const results = searchPolicies(text, 2)

  if (results.length === 0) {
    return {
      text: chooseText(language,
        'Maaf kijiye, college ke documents mein is sawal ka jawab nahi mila. Main andaza nahi lagata - please admin office se rabta karein.',
        'Sorry, I could not find this in the college documents. I do not guess answers - please contact the admin office.'),
      cardType: null,
      cardData: null,
    }
  }

  const best = results[0]
  return {
    text: best.text + ' (Source: ' + best.documentTitle + ', page ' + best.page + ')',
    cardType: 'policy',
    cardData: { answers: results },
  }
}

/**
 * Used when no intent matched: try the documents, maybe the answer is there.
 * Returns the reply, or null if nothing was found.
 */
export function tryPolicyReply(text, language) {
  const results = searchPolicies(text, 2)
  if (results.length === 0) {
    return null
  }
  return buildPolicyReply(text, language)
}

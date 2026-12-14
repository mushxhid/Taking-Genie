// FILE: src/genie/services/policySearchService.js
// PURPOSE: The "R" of RAG (Retrieval). Finds the parts (chunks) of the college documents
//          that best match the user's question, so the answer comes from real documents
//          and not from the AI's imagination (no hallucination).
// HOW:     Each chunk has keywords. We give 1 point for every keyword found in the
//          question and return the chunks with the highest points.
// LATER:   The backend will use ChromaDB (vector search with embeddings) instead.
// CALLED BY: replies/policyReply.js

import policyChunks from '../../data/policyChunks.json'
import { readTable } from '../../database/fakeDatabase.js'
import { textHasWord } from './intentService.js'

/**
 * Returns the title of a document by its id.
 */
function getDocumentTitle(documentId) {
  const documents = readTable('documents')
  for (const document of documents) {
    if (document.id === documentId) {
      return document.title
    }
  }
  return 'Unknown document'
}

/**
 * Searches all chunks and returns the best matches (maximum "howMany").
 * Each result: { title, text, documentTitle, page, score }
 */
export function searchPolicies(question, howMany) {
  const results = []
  for (const chunk of policyChunks) {
    let score = 0
    for (const keyword of chunk.keywords) {
      if (textHasWord(question, keyword)) {
        score = score + 1
      }
    }
    if (score > 0) {
      results.push({
        title: chunk.title,
        text: chunk.text,
        documentTitle: getDocumentTitle(chunk.documentId),
        page: chunk.page,
        score: score,
      })
    }
  }

  // Highest score first.
  results.sort(function (first, second) {
    return second.score - first.score
  })
  return results.slice(0, howMany)
}

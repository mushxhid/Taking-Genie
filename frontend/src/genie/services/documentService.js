// FILE: src/genie/services/documentService.js
// PURPOSE: Documents used by RAG (handbooks, syllabus, lecture slides, past papers).
//          Teachers/admin upload them, Genie answers questions from them.
// NOTE:    In this frontend demo only the file details are saved. The backend will
//          read the PDF, split it into chunks and store them in ChromaDB.
// CALLED BY: DocumentsPage

import { readTable, saveTable, createId } from '../../database/fakeDatabase.js'
import { getTodayDate } from '../../shared/utils/dateUtils.js'

export const DOCUMENT_TYPES = ['Policy', 'Syllabus', 'Lecture Slides', 'Past Paper']

/**
 * Returns all documents, newest first.
 */
export function getDocuments() {
  const documents = readTable('documents')
  documents.sort(function (first, second) {
    if (first.uploadedOn > second.uploadedOn) {
      return -1
    }
    return 1
  })
  return documents
}

/**
 * Saves the details of an uploaded file.
 */
export function addDocument(title, fileName, type, uploadedBy) {
  const documents = readTable('documents')
  const document = {
    id: createId('D'),
    title: title,
    fileName: fileName,
    type: type,
    pages: '-',
    uploadedBy: uploadedBy,
    uploadedOn: getTodayDate(),
    status: 'Waiting for backend',
  }
  documents.push(document)
  saveTable('documents', documents)
  return document
}

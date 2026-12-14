// FILE: src/genie/layout/genieLinks.js
// PURPOSE: Menu links of the Talkly Genie sidebar. "onlyFor" hides a link from other roles.
// USED IN: GenieSidebar.jsx

export const GENIE_LINKS = [
  { path: '/genie', label: 'Assistant', icon: 'bi-chat-left-text', onlyFor: null },
  { path: '/genie/alerts', label: 'Smart Alerts', icon: 'bi-bell', onlyFor: null },
  { path: '/genie/documents', label: 'Documents (RAG)', icon: 'bi-file-earmark-pdf', onlyFor: null },
  { path: '/genie/quiz-generator', label: 'Quiz Generator', icon: 'bi-list-check', onlyFor: 'teacher' },
  { path: '/genie/settings', label: 'Settings', icon: 'bi-gear', onlyFor: null },
  { path: '/genie/how-it-works', label: 'How It Works', icon: 'bi-diagram-3', onlyFor: null },
]

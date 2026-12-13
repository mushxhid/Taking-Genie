// FILE: src/genie/pages/Assistant/AssistantPage.jsx
// PURPOSE: The main screen of Talkly Genie. The user speaks (or types) a question,
//          Genie replies with text + voice + a data card.
// SECTIONS: ChatWindow (with SuggestionChips inside), VoiceInputBar (left), UnderstandingPanel (right)

import { useState } from 'react'
import { getCurrentUser } from '../../../shared/services/authService.js'
import { getGenieReply } from '../../services/replyService.js'
import { speak } from '../../services/voiceService.js'
import { getSettings } from '../../services/settingsService.js'
import { getFirstName } from '../../services/replies/replyHelpers.js'
import ChatWindow from './ChatWindow.jsx'
import VoiceInputBar from './VoiceInputBar.jsx'
import UnderstandingPanel from './UnderstandingPanel.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function AssistantPage() {
  const user = getCurrentUser()
  const settings = getSettings()

  const welcomeMessage = {
    id: 1,
    sender: 'genie',
    reply: { text: 'Assalam o Alaikum ' + getFirstName(user.name) + '! Mic dabayein aur Roman Urdu ya English mein kuch bhi poochein.', cardType: null, cardData: null },
  }
  const [messages, setMessages] = useState([welcomeMessage])
  const [isThinking, setIsThinking] = useState(false)
  const [lastTrace, setLastTrace] = useState(null)

  // Runs when the user asks something (by voice, typing or a suggestion chip).
  function askGenie(questionText) {
    if (questionText.trim() === '') {
      return
    }
    const userMessage = { id: Date.now(), sender: 'user', text: questionText }
    const messagesWithQuestion = [...messages, userMessage]
    setMessages(messagesWithQuestion)
    setIsThinking(true)

    // Small wait so it feels like Genie is thinking (the backend will take ~1-2 seconds).
    setTimeout(function () {
      const reply = getGenieReply(questionText, user)
      const genieMessage = { id: Date.now() + 1, sender: 'genie', reply: reply }
      setMessages([...messagesWithQuestion, genieMessage])
      setLastTrace(reply.trace)
      setIsThinking(false)
      if (settings.speakReplies) {
        speak(reply.text, settings.speechRate)
      }
    }, 700)
  }

  return (
    <div className="row g-3">
      <div className="col-xl-8">
        <div className="content-card p-0 mb-0">
          <div className="px-3 py-2 border-bottom d-flex justify-content-between align-items-center">
            <span className="fw-semibold">Assistant</span>
            <span className="small text-muted">Roman Urdu / English</span>
          </div>
          <ChatWindow messages={messages} isThinking={isThinking} role={user.role} onPick={askGenie} />
          <div className="p-3 border-top">
            <VoiceInputBar onAsk={askGenie} listenLanguage={settings.listenLanguage} disabled={isThinking} />
          </div>
        </div>
      </div>
      <div className="col-xl-4">
        {settings.showTrace && <UnderstandingPanel trace={lastTrace} />}
      </div>
    </div>
  )
}

export default AssistantPage

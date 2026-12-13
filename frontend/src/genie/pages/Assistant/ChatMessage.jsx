// FILE: src/genie/pages/Assistant/ChatMessage.jsx
// PURPOSE: One message in the chat. User messages are dark on the right,
//          Genie messages are light grey on the left (with a data card if there is one).
// PROPS: message ({ sender, text } for user, { sender, reply } for genie)

import { speak } from '../../services/voiceService.js'
import { getSettings } from '../../services/settingsService.js'
import ResponseCard from './cards/ResponseCard.jsx'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function ChatMessage(props) {
  const message = props.message

  if (message.sender === 'user') {
    return (
      <div className="mb-3">
        <div className="sender-name text-end">You</div>
        <div className="bubble-user">{message.text}</div>
      </div>
    )
  }

  return (
    <div className="mb-3">
      <div className="sender-name">Genie</div>
      <div className="bubble-assistant">
        <div>{message.reply.text}</div>
        <ResponseCard cardType={message.reply.cardType} cardData={message.reply.cardData} />
        <button
          className="btn btn-sm btn-link text-muted p-0 mt-1 text-decoration-none"
          onClick={function () { speak(message.reply.text, getSettings().speechRate) }}
        >
          <i className="bi bi-volume-up"></i> Suniye
        </button>
      </div>
    </div>
  )
}

export default ChatMessage

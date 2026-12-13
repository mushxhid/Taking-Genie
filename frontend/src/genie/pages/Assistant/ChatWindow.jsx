// FILE: src/genie/pages/Assistant/ChatWindow.jsx
// PURPOSE: The scrolling list of messages. It scrolls to the newest message by itself.
//          The example questions (SuggestionChips) are shown under Genie's first message.
// PROPS: messages (list), isThinking (true while Genie prepares a reply),
//        role ("student" or "teacher"), onPick(questionText)

import { useEffect, useRef } from 'react'
import ChatMessage from './ChatMessage.jsx'
import SuggestionChips from './SuggestionChips.jsx'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function ChatWindow(props) {
  // useRef gives us the real <div> element, so we can scroll it.
  const boxRef = useRef(null)

  // After every new message, scroll to the bottom.
  useEffect(function () {
    boxRef.current.scrollTop = boxRef.current.scrollHeight
  }, [props.messages, props.isThinking])

  return (
    <div className="chat-box" ref={boxRef}>
      {props.messages.map(function (message, index) {
        return (
          <div key={message.id}>
            <ChatMessage message={message} />
            {/* index 0 is the welcome message: show the example questions under it */}
            {index === 0 && <SuggestionChips role={props.role} onPick={props.onPick} />}
          </div>
        )
      })}
      {props.isThinking && (
        <div className="text-muted small">
          <span className="spinner-border spinner-border-sm me-2"></span>
          Genie soch raha hai...
        </div>
      )}
    </div>
  )
}

export default ChatWindow

// FILE: src/genie/pages/Assistant/VoiceInputBar.jsx
// PURPOSE: The big microphone button + a text box (for typing instead of speaking).
// PROPS: onAsk(text), listenLanguage, disabled

import { useState } from 'react'
import { canListen, startListening, stopSpeaking } from '../../services/voiceService.js'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function VoiceInputBar(props) {
  const [typedText, setTypedText] = useState('')
  const [isListening, setIsListening] = useState(false)

  // Runs when the mic button is pressed: start listening, and send what was heard to Genie.
  function handleMicClick() {
    if (!canListen()) {
      alert('This browser cannot use the microphone for speech. Please open the app in Google Chrome or Microsoft Edge, or type your question.')
      return
    }
    stopSpeaking() // if Genie is talking, stop it before listening
    setIsListening(true)
    startListening(
      props.listenLanguage,
      function (heardText) { props.onAsk(heardText) },
      function () { setIsListening(false) }
    )
  }

  // Runs when the user presses Enter or the send button: send the typed text to Genie.
  function handleSubmit(event) {
    event.preventDefault()
    props.onAsk(typedText)
    setTypedText('')
  }

  let micClass = 'mic-button'
  if (isListening) {
    micClass = 'mic-button listening'
  }

  return (
    <div className="d-flex align-items-center gap-3">
      <button className={micClass} onClick={handleMicClick} disabled={props.disabled} title="Speak">
        <i className={isListening ? 'bi bi-soundwave' : 'bi bi-mic-fill'}></i>
      </button>
      <form className="flex-grow-1 d-flex gap-2" onSubmit={handleSubmit}>
        <input
          className="form-control form-control-lg"
          placeholder={isListening ? 'Listening... please speak' : 'Or type here, e.g. "When are my classes tomorrow?"'}
          value={typedText}
          onChange={function (e) { setTypedText(e.target.value) }}
        />
        <button type="submit" className="btn btn-lg btn-genie" disabled={props.disabled}>
          <i className="bi bi-send"></i>
        </button>
      </form>
    </div>
  )
}

export default VoiceInputBar

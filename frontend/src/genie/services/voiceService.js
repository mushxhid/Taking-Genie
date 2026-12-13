// FILE: src/genie/services/voiceService.js
// PURPOSE: STEP 1 (voice -> text) and the LAST STEP (text -> voice) of the pipeline.
//          For the frontend demo we use the browser's own speech features
//          (works best in Google Chrome / Microsoft Edge).
// LATER:   Voice -> text will be done by Whisper (faster-whisper) on the backend,
//          and text -> voice by edge-tts. Only this file will change.
// CALLED BY: AssistantPage.jsx, VoiceInputBar.jsx

/**
 * Returns true if this browser can listen to the microphone.
 */
export function canListen() {
  return window.SpeechRecognition !== undefined || window.webkitSpeechRecognition !== undefined
}

/**
 * Starts listening. When the user stops speaking:
 *   onText(text) is called with what was heard, then onEnd() is called.
 * Returns the recognizer, so it can be stopped early.
 */
export function startListening(language, onText, onEnd) {
  let Recognizer = window.SpeechRecognition
  if (Recognizer === undefined) {
    Recognizer = window.webkitSpeechRecognition
  }
  const recognizer = new Recognizer()
  recognizer.lang = language // e.g. "en-IN" understands Pakistani/Indian English accent well
  recognizer.interimResults = false
  recognizer.maxAlternatives = 1

  recognizer.onresult = function (event) {
    const heardText = event.results[0][0].transcript
    onText(heardText)
  }
  recognizer.onerror = function (event) {
    console.log('Speech recognition error:', event.error)
  }
  recognizer.onend = function () {
    onEnd()
  }
  recognizer.start()
  return recognizer
}

/**
 * Reads a text aloud.
 */
export function speak(text, speechRate) {
  if (window.speechSynthesis === undefined) {
    return // this browser cannot speak
  }
  window.speechSynthesis.cancel() // stop any old sentence first

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = speechRate

  // Prefer an Indian/Pakistani English voice, it reads Roman Urdu better.
  const voices = window.speechSynthesis.getVoices()
  for (const voice of voices) {
    if (voice.lang === 'en-IN') {
      utterance.voice = voice
      break
    }
  }
  window.speechSynthesis.speak(utterance)
}

/**
 * Stops speaking immediately.
 */
export function stopSpeaking() {
  if (window.speechSynthesis !== undefined) {
    window.speechSynthesis.cancel()
  }
}

// FILE: src/genie/pages/Settings/SettingsPage.jsx
// PURPOSE: The user changes how Genie listens and speaks.

import { useState } from 'react'
import PageHeader from '../../../shared/components/PageHeader.jsx'
import { getSettings, saveSettings } from '../../services/settingsService.js'
import { speak } from '../../services/voiceService.js'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function SettingsPage() {
  const [settings, setSettings] = useState(getSettings())
  const [savedMessage, setSavedMessage] = useState('')

  // Changes one setting, e.g. updateSetting("speechRate", 1.2).
  function updateSetting(name, value) {
    setSettings({ ...settings, [name]: value })
    setSavedMessage('')
  }

  // Runs when "Save" is pressed: store the settings in the browser.
  function handleSave() {
    saveSettings(settings)
    setSavedMessage('Settings saved.')
  }

  return (
    <div>
      <PageHeader icon="bi-gear" title="Settings" subtitle="How Genie listens and speaks" />
      <div className="content-card" style={{ maxWidth: '600px' }}>
        <div className="form-check form-switch mb-3">
          <input className="form-check-input" type="checkbox" id="speak" checked={settings.speakReplies} onChange={function (e) { updateSetting('speakReplies', e.target.checked) }} />
          <label className="form-check-label" htmlFor="speak">Speak replies aloud</label>
        </div>
        <div className="form-check form-switch mb-3">
          <input className="form-check-input" type="checkbox" id="trace" checked={settings.showTrace} onChange={function (e) { updateSetting('showTrace', e.target.checked) }} />
          <label className="form-check-label" htmlFor="trace">Show "How Genie understood you" panel</label>
        </div>

        <label className="form-label">Speaking speed: {settings.speechRate}x</label>
        <input type="range" className="form-range mb-3" min="0.6" max="1.6" step="0.1" value={settings.speechRate} onChange={function (e) { updateSetting('speechRate', Number(e.target.value)) }} />

        <label className="form-label">Listening accent</label>
        <select className="form-select mb-3" value={settings.listenLanguage} onChange={function (e) { updateSetting('listenLanguage', e.target.value) }}>
          <option value="en-IN">English (South Asian accent) - best for Roman Urdu</option>
          <option value="en-US">English (US)</option>
          <option value="en-GB">English (UK)</option>
        </select>

        <div className="d-flex gap-2 align-items-center">
          <button className="btn btn-primary" onClick={handleSave}><i className="bi bi-save"></i> Save</button>
          <button className="btn btn-outline-secondary" onClick={function () { speak('Assalam o Alaikum! Main Talkly Genie hoon.', settings.speechRate) }}>
            <i className="bi bi-volume-up"></i> Test voice
          </button>
          {savedMessage !== '' && <span className="text-success">{savedMessage}</span>}
        </div>
      </div>
    </div>
  )
}

export default SettingsPage

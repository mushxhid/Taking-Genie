// FILE: src/genie/services/settingsService.js
// PURPOSE: Saves the user's Genie settings (speak replies or not, speed, language)
//          in the browser.
// CALLED BY: SettingsPage, AssistantPage

const SETTINGS_KEY = 'genieSettings'

const DEFAULT_SETTINGS = {
  speakReplies: true,
  speechRate: 1,
  listenLanguage: 'en-IN',
  showTrace: true,
}

/**
 * Returns the saved settings (or the default ones).
 */
export function getSettings() {
  const savedText = localStorage.getItem(SETTINGS_KEY)
  if (savedText === null) {
    return DEFAULT_SETTINGS
  }
  // Mix saved values over the defaults, so new settings also get a value.
  return { ...DEFAULT_SETTINGS, ...JSON.parse(savedText) }
}

/**
 * Saves the settings.
 */
export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}

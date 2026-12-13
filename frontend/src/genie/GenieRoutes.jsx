// FILE: src/genie/GenieRoutes.jsx
// PURPOSE: All pages of Talkly Genie (the AI voice assistant = our FYP).
//          Students and teachers can use it (same accounts as the Campus Portal).

import { Routes, Route } from 'react-router-dom'
import RequireLogin from '../shared/components/RequireLogin.jsx'
import GenieLayout from './layout/GenieLayout.jsx'
import GenieLoginPage from './pages/Login/GenieLoginPage.jsx'
import AssistantPage from './pages/Assistant/AssistantPage.jsx'
import AlertsPage from './pages/Alerts/AlertsPage.jsx'
import DocumentsPage from './pages/Documents/DocumentsPage.jsx'
import QuizGeneratorPage from './pages/QuizGenerator/QuizGeneratorPage.jsx'
import SettingsPage from './pages/Settings/SettingsPage.jsx'
import HowItWorksPage from './pages/HowItWorks/HowItWorksPage.jsx'

const LOGIN_PATH = '/genie/login'

// Routes component: decides which page to show for each web address (URL).
function GenieRoutes() {
  return (
    <Routes>
      <Route path="login" element={<GenieLoginPage />} />
      {/* "How it works" is open for everyone (useful in the viva) */}
      <Route path="how-it-works" element={<HowItWorksPage />} />

      <Route element={<RequireLogin allowedRoles={['student', 'teacher']} loginPath={LOGIN_PATH}><GenieLayout /></RequireLogin>}>
        <Route index element={<AssistantPage />} />
        <Route path="alerts" element={<AlertsPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route element={<RequireLogin allowedRoles={['teacher']} loginPath={LOGIN_PATH}><GenieLayout /></RequireLogin>}>
        <Route path="quiz-generator" element={<QuizGeneratorPage />} />
      </Route>

      <Route path="*" element={<GenieLoginPage />} />
    </Routes>
  )
}

export default GenieRoutes

// FILE: src/home/HomePage.jsx
// PURPOSE: The first page ("/"). It shows the two systems of our project:
//          the Campus Portal (mock CRM) and Talkly Genie (the voice assistant).
// SECTIONS: HomeHeader, HomeHero (intro) + two SystemCards + HomeFooter

import HomeHeader from './HomeHeader.jsx'
import HomeHero from './HomeHero.jsx'
import SystemCard from './SystemCard.jsx'
import HomeFooter from './HomeFooter.jsx'
import collegeLogo from '../assets/college-logo.png'
import genieIcon from '../assets/genie-icon.png'

const PORTAL_POINTS = [
  'Admin, teacher and student panels',
  'Timetable, attendance, marks and results',
  'Assignments, quizzes, fees, rooms and notices',
]

const GENIE_POINTS = [
  'Ask by voice or by typing',
  'Policy answers with the source document and page',
  'Room and meeting booking, quiz generation, alerts',
]

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function HomePage() {
  return (
    <div>
      <HomeHeader />
      <HomeHero />
      <div className="container my-4">
        <div className="row g-4">
          <div className="col-md-6">
            <SystemCard
              type="portal"
              logo={collegeLogo}
              subtitle="Mock university CRM / LMS"
              title="Campus Portal"
              description="The college's own record system. We built it because the real university CRM is not available to us."
              points={PORTAL_POINTS}
              link="/portal/login"
              buttonText="Open Campus Portal"
            />
          </div>
          <div className="col-md-6">
            <SystemCard
              type="genie"
              logo={genieIcon}
              subtitle="Our final year project"
              title="Talkly Genie"
              description="The voice assistant. It has no data of its own; it reads and updates the Campus Portal."
              points={GENIE_POINTS}
              link="/genie/login"
              buttonText="Open Talkly Genie"
            />
          </div>
        </div>
      </div>
      <HomeFooter />
    </div>
  )
}

export default HomePage

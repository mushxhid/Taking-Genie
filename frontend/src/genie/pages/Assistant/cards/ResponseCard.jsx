// FILE: src/genie/pages/Assistant/cards/ResponseCard.jsx
// PURPOSE: Picks the right data card for a reply. Each cardType has its own card file.
// PROPS: cardType (text or null), cardData

import TimetableCard from './TimetableCard.jsx'
import MarksCard from './MarksCard.jsx'
import AttendanceCard from './AttendanceCard.jsx'
import ResultCard from './ResultCard.jsx'
import FeeCard from './FeeCard.jsx'
import AssignmentsCard from './AssignmentsCard.jsx'
import SubmitAssignmentCard from './SubmitAssignmentCard.jsx'
import BookingCard from './BookingCard.jsx'
import MeetingCard from './MeetingCard.jsx'
import PolicyCard from './PolicyCard.jsx'
import NoticesCard from './NoticesCard.jsx'
import LowAttendanceCard from './LowAttendanceCard.jsx'
import QuizLinkCard from './QuizLinkCard.jsx'

// Section component: "props" are the values sent to it by the parent file (see PROPS above).
function ResponseCard(props) {
  const data = props.cardData

  switch (props.cardType) {
    case 'timetable': return <TimetableCard data={data} />
    case 'marks': return <MarksCard data={data} />
    case 'attendance': return <AttendanceCard data={data} />
    case 'result': return <ResultCard data={data} />
    case 'fee': return <FeeCard data={data} />
    case 'assignments': return <AssignmentsCard data={data} />
    case 'submit_assignment': return <SubmitAssignmentCard data={data} />
    case 'booking': return <BookingCard data={data} />
    case 'meeting': return <MeetingCard data={data} />
    case 'policy': return <PolicyCard data={data} />
    case 'notices': return <NoticesCard data={data} />
    case 'low_attendance': return <LowAttendanceCard data={data} />
    case 'quiz_link': return <QuizLinkCard data={data} />
    default: return null // no card for this reply
  }
}

export default ResponseCard

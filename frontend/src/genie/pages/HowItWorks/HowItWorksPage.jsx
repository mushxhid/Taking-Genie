// FILE: src/genie/pages/HowItWorks/HowItWorksPage.jsx
// PURPOSE: Explains the system for the viva: the voice pipeline and why the
//          Campus Portal (CRM) is a separate system connected through an adapter.
// SECTIONS: PipelineDiagram, SystemsDiagram, DemoStatusTable

import { Link } from 'react-router-dom'
import PageHeader from '../../../shared/components/PageHeader.jsx'
import GenieBrand from '../../layout/GenieBrand.jsx'
import PipelineDiagram from './PipelineDiagram.jsx'
import SystemsDiagram from './SystemsDiagram.jsx'
import DemoStatusTable from './DemoStatusTable.jsx'

// Page component: React calls this function and shows the JSX (HTML-like code) it returns.
// A page only puts its sections in order; each section is its own file.
function HowItWorksPage() {
  return (
    <div>
      <header className="genie-header d-flex align-items-center"><GenieBrand /></header>
      <div className="container py-4">
        <PageHeader title="How Talkly Genie Works" subtitle="Architecture of the project">
          <Link to="/" className="btn btn-sm btn-outline-secondary">Home</Link>
        </PageHeader>
        <PipelineDiagram />
        <SystemsDiagram />
        <DemoStatusTable />
      </div>
    </div>
  )
}

export default HowItWorksPage

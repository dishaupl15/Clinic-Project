import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsTicker from './components/StatsTicker'
import ProblemSection from './components/ProblemSection'
import ClinicShowcase from './components/ClinicShowcase'
import LiveConversationDemo from './components/LiveConversationDemo'
import ReasonsSection from './components/ReasonsSection'
import WorkflowSection from './components/WorkflowSection'
import BranchManagement from './components/BranchManagement'
import HumanHandoff from './components/HumanHandoff'
import TrustSection from './components/TrustSection'
import AcquisitionSection from './components/AcquisitionSection'
import PricingSection from './components/PricingSection'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsTicker />
        <ProblemSection />
        <ClinicShowcase />
        <LiveConversationDemo />
        <ReasonsSection />
        <WorkflowSection />
        <BranchManagement />
        <HumanHandoff />
        <TrustSection />
        <AcquisitionSection />
        <PricingSection />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

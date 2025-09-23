// Import all section components
import HeroSection from './HeroSection'
import CompanyStorySection from './CompanyStorySection'
import ManagementTeamSection from './ManagementTeamSection'
import VirtualAssistantsSection from './VirtualAssistantsSection'
import CommunitySection from './CommunitySection'
import QuoteFormSection from './QuoteFormSection'
import ImpactSection from './ImpactSection'

const WorkWithUs = () => {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <CompanyStorySection />
      <ManagementTeamSection />
      <VirtualAssistantsSection />
      <CommunitySection />
      <QuoteFormSection />
      <ImpactSection />
    </div>
  )
}

export default WorkWithUs

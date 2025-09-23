// Import all section components
import HeroSection from './HeroSection'
import MissionSection from './MissionSection'
import TeamSection from './TeamSection'
import StatsSection from './StatsSection'
import CTASection from './CTASection'

const About = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <MissionSection />
      <TeamSection />
      <StatsSection />
      <CTASection />
    </div>
  )
}

export default About

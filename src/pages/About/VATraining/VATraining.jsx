// Import all section components
import HeroSection from './HeroSection'
import TailoredTrainingSection from './TailoredTrainingSection'
import TrainingAreasSection from './TrainingAreasSection'
import PracticalApplicationSection from './PracticalApplicationSection'
import WhyTrainingMattersSection from './WhyTrainingMattersSection'
import JoinUsSection from './JoinUsSection'

const VATraining = () => {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <TailoredTrainingSection />
      <TrainingAreasSection />
      <PracticalApplicationSection />
      <WhyTrainingMattersSection />
      <JoinUsSection />
    </div>
  )
}

export default VATraining

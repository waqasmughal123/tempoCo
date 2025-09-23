// Import all section components
import HeroSection from './HeroSection'
import ClientStoriesSection from './ClientStoriesSection'
import TakeChargeSection from './TakeChargeSection'
import InstagramFeedSection from './InstagramFeedSection'

const SuccessStories = () => {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <ClientStoriesSection />
      {/* Separator */}
      <div className="h-1 bg-white"></div>
      <TakeChargeSection />
      <InstagramFeedSection />
    </div>
  )
}

export default SuccessStories

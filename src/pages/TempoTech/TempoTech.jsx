// Import all section components
import HeroSection from './HeroSection'
import FeaturesSection from './FeaturesSection'
import IntegrationsSection from './IntegrationsSection'
import PricingSection from './PricingSection'
import TestimonialsSection from './TestimonialsSection'
import CTASection from './CTASection'

const TempoTech = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <div id="features">
        <FeaturesSection />
      </div>
      <IntegrationsSection />
      <div id="pricing">
        <PricingSection />
      </div>
      <div id="testimonials">
        <TestimonialsSection />
      </div>
      <CTASection />
    </div>
  )
}

export default TempoTech

import { useEffect, useRef } from 'react'
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"

// Import all section components
import HeroSection from './HeroSection'
import ClientLogos from './ClientLogos'
import AdminProblemSection from './AdminProblemSection'
import VAQualitiesSection from './VAQualitiesSection'
import VATasksSection from './VATasksSection'
import WhyChooseUsSection from './WhyChooseUsSection'
import HowWeWorkSection from './HowWeWorkSection'
import TestimonialsSection from './TestimonialsSection'
import FAQSection from './FAQSection'
import FinalCTASection from './FinalCTASection'

const Home = () => {
  const sliderRef = useRef(null)

  useEffect(() => {
    // Load Slick Carousel dynamically
    const loadSlick = async () => {
      if (typeof window !== 'undefined' && !window.jQuery) {
        const script = document.createElement('script')
        script.src = 'https://code.jquery.com/jquery-3.6.0.min.js'
        script.onload = () => {
          const slickScript = document.createElement('script')
          slickScript.src = 'https://cdn.jsdelivr.net/npm/slick-carousel/slick/slick.min.js'
          slickScript.onload = () => {
            if (window.jQuery && window.jQuery.fn.slick) {
              window.jQuery('.logo-container').slick({
                slidesToShow: 8,
                slidesToScroll: 1,
                infinite: true,
                autoplay: true,
                autoplaySpeed: 0,
                speed: 5000,
                cssEase: 'linear',
                arrows: false,
                dots: false,
                swipeToSlide: true,
                responsive: [
                  {
                    breakpoint: 768,
                    settings: {
                      slidesToShow: 4
                    }
                  },
                  {
                    breakpoint: 480,
                    settings: {
                      slidesToShow: 2
                    }
                  }
                ]
              })
            }
          }
          document.head.appendChild(slickScript)
        }
        document.head.appendChild(script)
      }
    }

    loadSlick()
  }, [])

  return (
    <div className="min-h-screen overflow-hidden">
      <HeroSection />
      <ClientLogos />
      <AdminProblemSection />
      <VAQualitiesSection />
      <VATasksSection />
      <WhyChooseUsSection />
      <HowWeWorkSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTASection />
    </div>
  )
}

export default Home

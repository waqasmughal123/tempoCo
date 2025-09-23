import { Link } from 'react-router-dom'
import { ROUTES } from '../../utils/routes'

const CTASection = () => {
  return (
    <section className="py-20 bg-[#ea5050]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Ready to Experience <span className="text-[#F9D48A]">Tempo Tech?</span>
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
          Start your free trial today and discover how Tempo Tech can transform 
          your virtual assistant operations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to={ROUTES.FREE_RESOURCES}
            className="inline-block bg-[#F9D48A] text-black font-bold px-8 py-4 text-lg rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Start Free Trial
          </Link>
          <Link
            to={ROUTES.STRATEGY_CALL}
            className="inline-block border-2 border-white text-white hover:bg-white hover:text-[#ea5050] font-bold px-8 py-4 text-lg rounded-full transition-colors duration-300"
          >
            Schedule Demo
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CTASection

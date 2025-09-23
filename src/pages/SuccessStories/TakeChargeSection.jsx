import Button from '../../components/Button'

const TakeChargeSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mr-4">
            Take Charge of Your Business Without the Overwhelm
          </h2>
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Join hundreds of successful business owners who have transformed their 
          operations with our dedicated virtual assistants.
        </p>
        <Button 
          size="large" 
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold rounded-lg"
        >
          Get Started Today
        </Button>
      </div>
    </section>
  )
}

export default TakeChargeSection

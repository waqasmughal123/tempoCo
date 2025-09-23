import Button from '../../../components/Button'

const HeroSection = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Empowering Success: Our VA Training Program
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              At TempoCo, we partner with VAs to provide comprehensive and dynamic training, 
              equipping them with the skills, knowledge, and confidence they need to excel 
              in their roles and deliver exceptional value to our clients.
            </p>
            <Button 
              size="large" 
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Hire A VA
            </Button>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8">
            <div className="w-full h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
              <div className="text-center text-white">
                <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <p className="text-lg font-semibold">Training Illustration</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection

import Button from '../../components/Button'

const HeroSection = () => {
  return (
    <section className="relative py-20 bg-gradient-to-r from-gray-900 to-gray-700">
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Heartfelt Clients and Dedicated Virtual Assistants
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
            Discover how our virtual assistants have transformed businesses and helped 
            entrepreneurs focus on what they do best. Real stories from real clients 
            who've experienced the Tempo Co difference.
          </p>
          <Button 
            size="large" 
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-semibold rounded-lg"
          >
            Read Success Stories
          </Button>
        </div>
      </div>
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=600&fit=crop" 
          alt="Team working together"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  )
}

export default HeroSection

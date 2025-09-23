const HeroSection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center mb-6">
            <svg className="w-8 h-8 text-red-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              Your Go-To Hub for Business Growth
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8 leading-relaxed">
            Dive into our collection of tips, tricks, and insights designed to help you 
            streamline your business, boost productivity, and get back more of your time. 
            Ready to explore?
          </p>
        </div>
      </div>
    </section>
  )
}

export default HeroSection

import Button from '../../../components/Button'

const WhyTrainingMattersSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="w-full h-80 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-8">
              <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
                <div className="text-center text-white">
                  <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <p className="text-lg font-semibold">Success Through Training</p>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Our Training Matters
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              The success of our clients is directly tied to the success of our VAs. 
              That's why we're committed to creating VAs who are not just ready, but 
              exceptionally well-prepared, reliable, and ready to help businesses thrive. 
              Our comprehensive training program is the foundation of this commitment.
            </p>
            <Button 
              size="large" 
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Hire A VA
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyTrainingMattersSection

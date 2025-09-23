import Button from '../../../components/Button'

const PracticalApplicationSection = () => {
  return (
    <section className="py-20 bg-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Practical Application and Real-World Experience
            </h2>
            <p className="text-xl text-red-100 mb-8 leading-relaxed">
              Our training doesn't stop at theory. We believe in learning by doing. 
              VAs get hands-on experience with real projects in a controlled environment 
              before they start working with actual clients. This approach ensures they're 
              not just ready, but confident and capable.
            </p>
            <Button 
              size="large" 
              className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Hire A VA
            </Button>
          </div>
          <div className="bg-white bg-opacity-10 rounded-lg p-8">
            <div className="w-full h-80 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <div className="text-center text-white">
                <svg className="w-24 h-24 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <p className="text-lg font-semibold">Real-World Practice</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PracticalApplicationSection

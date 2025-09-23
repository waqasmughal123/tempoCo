import Button from '../../../components/Button'

const MissionSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              At Tempo Co, we believe in the power of virtual assistance to transform 
              small and medium businesses. Our mission is to provide exceptional virtual 
              support that allows business owners to focus on what they do best while 
              we handle the rest.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              We specialize in connecting businesses with highly-trained virtual assistants 
              who can handle everything from administrative tasks to complex project management, 
              all while maintaining the highest standards of quality and professionalism.
            </p>
            <Button size="large" className="bg-red-600 hover:bg-red-700 text-white">
              Learn More About Our Process
            </Button>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-orange-500 rounded-lg p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Our Values</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <svg className="w-6 h-6 text-green-300 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Excellence in every interaction</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-green-300 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Client-centered approach</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-green-300 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Continuous learning and growth</span>
              </li>
              <li className="flex items-start">
                <svg className="w-6 h-6 text-green-300 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Transparent and honest communication</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MissionSection

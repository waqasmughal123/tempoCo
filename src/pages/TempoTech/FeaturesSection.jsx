import Card from '../../components/Card'

const FeaturesSection = () => {
  const techFeatures = [
    {
      title: "AI-Powered Task Management",
      description: "Intelligent task prioritization and automated workflow optimization",
      icon: "🤖",
      features: [
        "Smart task categorization",
        "Automated deadline tracking",
        "Priority-based scheduling",
        "Progress analytics and insights"
      ]
    },
    {
      title: "Advanced Communication Hub",
      description: "Seamless communication between clients and virtual assistants",
      icon: "💬",
      features: [
        "Real-time messaging",
        "Video conferencing integration",
        "File sharing and collaboration",
        "Communication history tracking"
      ]
    },
    {
      title: "Intelligent Document Management",
      description: "AI-driven document organization and processing",
      icon: "📄",
      features: [
        "Automated document categorization",
        "Smart search and retrieval",
        "Version control and tracking",
        "Template management system"
      ]
    },
    {
      title: "Performance Analytics",
      description: "Comprehensive analytics and reporting dashboard",
      icon: "📊",
      features: [
        "Real-time performance metrics",
        "Productivity trend analysis",
        "Client satisfaction tracking",
        "Custom reporting tools"
      ]
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Powerful <strong className="text-[#ea5050]">Features</strong>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Tempo Tech combines cutting-edge AI technology with intuitive design 
            to create the ultimate virtual assistant management platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techFeatures.map((feature, index) => (
            <div key={index} className="bg-[#feebe8] rounded-2xl p-8 text-center hover:shadow-lg transition-shadow border-2 border-gray-100">
              <div className="text-6xl mb-6">{feature.icon}</div>
              <h3 className="text-xl font-bold text-black mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-800 mb-6">
                {feature.description}
              </p>
              <ul className="text-left space-y-2">
                {feature.features.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-sm text-gray-800 flex items-start">
                    <svg className="w-4 h-4 text-[#ea5050] mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection

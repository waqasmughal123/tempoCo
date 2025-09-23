import Card from '../../components/Card'
import Button from '../../components/Button'

const Administration = () => {
  const adminServices = [
    {
      title: "Executive Support",
      description: "High-level administrative support for executives and business leaders",
      icon: "👔",
      features: [
        "Calendar and schedule management",
        "Travel coordination and booking",
        "Meeting preparation and follow-up",
        "Email and communication management"
      ]
    },
    {
      title: "Data Management",
      description: "Comprehensive data organization and management services",
      icon: "📊",
      features: [
        "Database management and maintenance",
        "Report generation and analysis",
        "Data entry and validation",
        "File organization and archiving"
      ]
    },
    {
      title: "Document Processing",
      description: "Professional document creation and management",
      icon: "📄",
      features: [
        "Document creation and formatting",
        "Proofreading and editing",
        "Template development",
        "Document version control"
      ]
    },
    {
      title: "Client Relations",
      description: "Professional client communication and relationship management",
      icon: "🤝",
      features: [
        "Client communication coordination",
        "Customer service support",
        "Follow-up and relationship building",
        "Client satisfaction monitoring"
      ]
    }
  ]

  const testimonials = [
    {
      name: "Jennifer Adams",
      company: "Adams Consulting Group",
      testimonial: "Our VA handles all administrative tasks with such professionalism. We've been able to focus on growing our business while she manages the day-to-day operations.",
      rating: 5
    },
    {
      name: "Robert Martinez",
      company: "Martinez Enterprises",
      testimonial: "The administrative support has been a game-changer. Our efficiency has improved by 50% and we're able to serve more clients effectively.",
      rating: 5
    }
  ]

  const industries = [
    "Professional Services",
    "Real Estate",
    "Legal Services",
    "Financial Services",
    "Consulting",
    "Non-Profit Organizations",
    "E-commerce",
    "Technology Companies"
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-[#ea5050]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Administrative Virtual Assistant Services
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
              Streamline your business operations with our professional administrative virtual assistants. 
              From executive support to data management, we handle the administrative tasks 
              so you can focus on growing your business.
            </p>
            <Button 
              size="large" 
              className="bg-[#F9D48A] text-black hover:bg-[#f8b87b] px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Get Administrative Support
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-[#feebe8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Comprehensive Administrative Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our virtual assistants are skilled in all aspects of business administration 
              and can adapt to your specific industry and business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {adminServices.map((service, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="text-6xl mb-6">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                <ul className="text-left space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-sm text-gray-600 flex items-start">
                      <svg className="w-4 h-4 text-green-500 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              We Support All Industries
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our virtual assistants have experience across various industries and can 
              quickly adapt to your specific business requirements and processes.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((industry, index) => (
              <div key={index} className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className="text-2xl mb-3">🏢</div>
                <h3 className="font-semibold text-gray-900">{industry}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Administrative Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a structured approach to ensure your administrative needs are met 
              efficiently and effectively.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Assessment</h3>
              <p className="text-gray-600">
                We assess your current administrative processes and identify areas for improvement.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Customization</h3>
              <p className="text-gray-600">
                We customize our services to match your specific business needs and preferences.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Implementation</h3>
              <p className="text-gray-600">
                We implement the administrative solutions and provide ongoing support and optimization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              What Business Owners Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from business owners who have transformed their operations 
              with our administrative virtual assistant services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-lg text-gray-700 mb-6 italic">
                  "{testimonial.testimonial}"
                </blockquote>
                <div className="flex items-center">
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-blue-600 font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Streamline Your Business Operations?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join business owners who have transformed their operations with our 
            professional administrative virtual assistant services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="large" 
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Get Started Today
            </Button>
            <Button 
              size="large" 
              className="bg-purple-500 text-white hover:bg-purple-600 px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Administration

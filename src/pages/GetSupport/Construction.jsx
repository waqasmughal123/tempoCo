import Card from '../../components/Card'
import Button from '../../components/Button'

const Construction = () => {
  const constructionServices = [
    {
      title: "Project Management",
      description: "Comprehensive project oversight and coordination for construction projects",
      icon: "🏗️",
      features: [
        "Project timeline management",
        "Resource allocation and scheduling",
        "Progress tracking and reporting",
        "Stakeholder communication"
      ]
    },
    {
      title: "Documentation & Compliance",
      description: "Handle all construction-related documentation and regulatory compliance",
      icon: "📋",
      features: [
        "Permit applications and tracking",
        "Safety compliance documentation",
        "Quality control reports",
        "Regulatory filing assistance"
      ]
    },
    {
      title: "Client Communication",
      description: "Professional client relations and communication management",
      icon: "📞",
      features: [
        "Daily progress updates",
        "Change order management",
        "Issue resolution coordination",
        "Client satisfaction monitoring"
      ]
    },
    {
      title: "Administrative Support",
      description: "Complete administrative support for construction businesses",
      icon: "📊",
      features: [
        "Invoice processing and billing",
        "Vendor management",
        "Inventory tracking",
        "Financial reporting assistance"
      ]
    }
  ]

  const testimonials = [
    {
      name: "John Mitchell",
      company: "Mitchell Construction",
      testimonial: "Our VA handles all our project documentation and client communication, allowing us to focus on building quality structures.",
      rating: 5
    },
    {
      name: "Sarah Williams",
      company: "Williams Builders",
      testimonial: "The administrative support has streamlined our operations significantly. We've seen a 30% improvement in project efficiency.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-[#ea5050]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Construction Virtual Assistant Services
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
              Streamline your construction business operations with our specialized virtual assistants. 
              From project management to compliance documentation, we handle the administrative tasks 
              so you can focus on building.
            </p>
            <Button 
              size="large" 
              className="bg-[#F9D48A] text-black hover:bg-[#f8b87b] px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Get Construction Support
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-[#feebe8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              Specialized Construction Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our virtual assistants are trained specifically in construction industry practices 
              and can handle all your administrative and project management needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {constructionServices.map((service, index) => (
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

      {/* Testimonials Section */}
      <section className="py-20 bg-[#fad3ad]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              What Construction Companies Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from construction business owners who have transformed their operations 
              with our virtual assistant services.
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
                    <div className="text-[#F63D68] font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#ea5050]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Streamline Your Construction Business?
          </h2>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Join construction companies that have transformed their operations with our 
            specialized virtual assistant services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="large" 
              className="bg-[#F9D48A] text-black hover:bg-[#f8b87b] px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Get Started Today
            </Button>
            <Button 
              size="large" 
              className="bg-white text-[#ea5050] hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Construction

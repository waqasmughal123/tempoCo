import Card from '../../components/Card'
import Button from '../../components/Button'

const HealthWellness = () => {
  const wellnessServices = [
    {
      title: "Patient Management",
      description: "Comprehensive patient care coordination and administrative support",
      icon: "🏥",
      features: [
        "Appointment scheduling and reminders",
        "Patient intake and registration",
        "Insurance verification and billing",
        "Medical records management"
      ]
    },
    {
      title: "Practice Administration",
      description: "Complete administrative support for health and wellness practices",
      icon: "📋",
      features: [
        "Practice management system support",
        "Inventory and supply management",
        "Staff scheduling and coordination",
        "Financial reporting and analysis"
      ]
    },
    {
      title: "Marketing & Outreach",
      description: "Digital marketing and patient outreach services",
      icon: "📱",
      features: [
        "Social media management",
        "Email marketing campaigns",
        "Website content updates",
        "Patient education materials"
      ]
    },
    {
      title: "Compliance & Documentation",
      description: "Healthcare compliance and regulatory documentation",
      icon: "📊",
      features: [
        "HIPAA compliance support",
        "Regulatory filing assistance",
        "Quality assurance documentation",
        "Audit preparation support"
      ]
    }
  ]

  const testimonials = [
    {
      name: "Dr. Emily Rodriguez",
      company: "Wellness First Clinic",
      testimonial: "Our VA handles all patient communications and administrative tasks, allowing us to focus on providing quality healthcare.",
      rating: 5
    },
    {
      name: "Michael Chen",
      company: "Holistic Health Center",
      testimonial: "The support has been incredible. We've been able to increase our patient capacity by 40% while maintaining quality care.",
      rating: 5
    }
  ]

  const specialties = [
    "General Practice",
    "Mental Health Services",
    "Physical Therapy",
    "Nutrition Counseling",
    "Alternative Medicine",
    "Dental Practices",
    "Veterinary Services",
    "Wellness Coaching"
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-[#ea5050]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Health & Wellness Virtual Assistant Services
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
              Streamline your health and wellness practice with our specialized virtual assistants. 
              From patient management to compliance documentation, we handle the administrative tasks 
              so you can focus on healing and wellness.
            </p>
            <Button 
              size="large" 
              className="bg-[#F9D48A] text-black hover:bg-[#f8b87b] px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Get Wellness Support
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-[#feebe8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              Specialized Health & Wellness Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our virtual assistants are trained in healthcare administration and can handle 
              all your practice management needs while maintaining strict confidentiality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {wellnessServices.map((service, index) => (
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

      {/* Specialties Section */}
      <section className="py-20 bg-[#fad3ad]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              We Support All Health & Wellness Specialties
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our virtual assistants are experienced across various health and wellness disciplines 
              and can adapt to your specific practice needs.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {specialties.map((specialty, index) => (
              <div key={index} className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className="text-2xl mb-3">🏥</div>
                <h3 className="font-semibold text-gray-900">{specialty}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              What Health & Wellness Practitioners Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from healthcare professionals who have transformed their practices 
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
            Ready to Transform Your Health Practice?
          </h2>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Join health and wellness practitioners who have streamlined their operations 
            with our specialized virtual assistant services.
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

export default HealthWellness

import Card from '../../components/Card'
import Button from '../../components/Button'

const Marketing = () => {
  const marketingServices = [
    {
      title: "Digital Marketing",
      description: "Comprehensive digital marketing support and campaign management",
      icon: "📱",
      features: [
        "Social media management and content creation",
        "Email marketing campaigns",
        "SEO optimization and content strategy",
        "Google Ads and Facebook Ads management"
      ]
    },
    {
      title: "Content Creation",
      description: "Professional content creation and brand development",
      icon: "✍️",
      features: [
        "Blog writing and content marketing",
        "Graphic design and visual content",
        "Video editing and production",
        "Brand voice and messaging development"
      ]
    },
    {
      title: "Lead Generation",
      description: "Strategic lead generation and customer acquisition",
      icon: "🎯",
      features: [
        "Lead research and prospecting",
        "CRM management and lead nurturing",
        "Sales funnel development",
        "Conversion optimization"
      ]
    },
    {
      title: "Analytics & Reporting",
      description: "Data-driven marketing insights and performance tracking",
      icon: "📊",
      features: [
        "Marketing analytics and reporting",
        "Campaign performance tracking",
        "ROI analysis and optimization",
        "Market research and competitor analysis"
      ]
    }
  ]

  const testimonials = [
    {
      name: "Lisa Thompson",
      company: "Thompson Marketing Agency",
      testimonial: "Our VA handles all our social media and content creation. We've seen a 200% increase in engagement and lead generation since working with them.",
      rating: 5
    },
    {
      name: "David Park",
      company: "Park Digital Solutions",
      testimonial: "The marketing support has been incredible. Our VA manages our entire digital presence while we focus on client strategy and business development.",
      rating: 5
    }
  ]

  const platforms = [
    "Facebook & Instagram",
    "LinkedIn",
    "Twitter/X",
    "TikTok",
    "YouTube",
    "Google My Business",
    "Email Marketing",
    "Website Management"
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-[#ea5050]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Marketing Virtual Assistant Services
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
              Amplify your marketing efforts with our specialized virtual assistants. 
              From digital marketing to content creation, we handle the marketing tasks 
              so you can focus on growing your business.
            </p>
            <Button 
              size="large" 
              className="bg-[#F9D48A] text-black hover:bg-[#f8b87b] px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Get Marketing Support
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-[#feebe8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              Comprehensive Marketing Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our virtual assistants are skilled in all aspects of modern marketing 
              and can help you build a strong online presence and drive business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {marketingServices.map((service, index) => (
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

      {/* Platforms Section */}
      <section className="py-20 bg-[#fad3ad]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              We Manage All Major Platforms
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our virtual assistants are experienced across all major marketing platforms 
              and can help you maintain a consistent brand presence everywhere.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {platforms.map((platform, index) => (
              <div key={index} className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className="text-2xl mb-3">📱</div>
                <h3 className="font-semibold text-gray-900">{platform}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              Proven Marketing Results
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our marketing virtual assistants have helped businesses achieve significant 
              growth and improved online presence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-pink-600 mb-4">200%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Average Engagement Increase</h3>
              <p className="text-gray-600">
                Our clients typically see a 200% increase in social media engagement within the first 3 months.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-purple-600 mb-4">150%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Lead Generation Boost</h3>
              <p className="text-gray-600">
                Businesses report a 150% increase in qualified leads after implementing our marketing strategies.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-indigo-600 mb-4">300%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">ROI Improvement</h3>
              <p className="text-gray-600">
                Our marketing efforts typically deliver a 300% return on investment for our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              What Marketing Professionals Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from marketing professionals and business owners who have transformed 
              their marketing efforts with our virtual assistant services.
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
            Ready to Amplify Your Marketing?
          </h2>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Join businesses that have transformed their marketing efforts with our 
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

export default Marketing

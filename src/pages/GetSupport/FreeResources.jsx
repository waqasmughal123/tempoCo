import Card from '../../components/Card'
import Button from '../../components/Button'

const FreeResources = () => {
  const resourceCategories = [
    {
      title: "Templates & Checklists",
      description: "Ready-to-use templates and checklists for business operations",
      icon: "📋",
      resources: [
        "Project Management Templates",
        "Client Onboarding Checklists",
        "Social Media Content Calendars",
        "Email Marketing Templates",
        "Business Plan Templates",
        "Invoice and Billing Templates"
      ]
    },
    {
      title: "Training Materials",
      description: "Educational resources to help you work effectively with virtual assistants",
      icon: "🎓",
      resources: [
        "VA Onboarding Guide",
        "Communication Best Practices",
        "Task Delegation Strategies",
        "Performance Management Tips",
        "Remote Team Building",
        "Productivity Tools Guide"
      ]
    },
    {
      title: "Industry Guides",
      description: "Specialized guides for different industries and business types",
      icon: "📚",
      resources: [
        "Construction Industry Guide",
        "Healthcare Practice Management",
        "E-commerce Operations",
        "Real Estate Business Support",
        "Professional Services Guide",
        "Non-Profit Management"
      ]
    },
    {
      title: "Tools & Software",
      description: "Recommended tools and software for business efficiency",
      icon: "🛠️",
      resources: [
        "Project Management Tools",
        "Communication Platforms",
        "File Sharing Solutions",
        "Time Tracking Software",
        "CRM Systems",
        "Accounting Software"
      ]
    }
  ]

  const featuredResources = [
    {
      title: "Complete VA Onboarding Checklist",
      description: "A comprehensive 30-point checklist to ensure your virtual assistant gets off to the right start.",
      type: "PDF Download",
      downloads: "2,500+",
      rating: 4.9
    },
    {
      title: "Social Media Content Calendar Template",
      description: "A ready-to-use content calendar template with posting schedules and content ideas.",
      type: "Excel Template",
      downloads: "1,800+",
      rating: 4.8
    },
    {
      title: "Client Communication Templates Pack",
      description: "Professional email templates for client communication, follow-ups, and project updates.",
      type: "Word Templates",
      downloads: "3,200+",
      rating: 4.9
    }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "Johnson Consulting",
      testimonial: "The free resources have been incredibly helpful. The VA onboarding checklist saved us weeks of preparation time.",
      rating: 5
    },
    {
      name: "Mike Chen",
      company: "Chen Digital",
      testimonial: "These resources are gold! The templates and guides have helped us optimize our virtual assistant workflow significantly.",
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
              Free Resources for Business Success
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
              Access our comprehensive library of free resources designed to help you 
              maximize the value of your virtual assistant and streamline your business operations.
            </p>
            <Button 
              size="large" 
              className="bg-[#F9D48A] text-black hover:bg-[#f8b87b] px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Browse All Resources
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Resources Section */}
      <section className="py-20 bg-[#feebe8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              Most Popular Resources
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our most downloaded and highly-rated resources that have helped thousands 
              of businesses optimize their virtual assistant operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredResources.map((resource, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                    {resource.type}
                  </span>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm text-gray-600">{resource.rating}</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {resource.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {resource.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{resource.downloads} downloads</span>
                  <Button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 text-sm font-medium rounded-lg">
                    Download Free
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resource Categories Section */}
      <section className="py-20 bg-[#fad3ad]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              Resource Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our organized collection of resources across different categories 
              to find exactly what you need for your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {resourceCategories.map((category, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow">
                <div className="text-6xl mb-6 text-center">{category.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                  {category.title}
                </h3>
                <p className="text-gray-600 mb-6 text-center">
                  {category.description}
                </p>
                <ul className="space-y-2">
                  {category.resources.map((resource, resourceIndex) => (
                    <li key={resourceIndex} className="text-sm text-gray-600 flex items-start">
                      <svg className="w-4 h-4 text-green-500 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {resource}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 text-center">
                  <Button className="bg-[#ea5050] hover:bg-[#d43d3d] text-white px-4 py-2 text-sm font-medium rounded-lg">
                    View Resourcesgit commit -m "update: work done"

                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-[#ea5050]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Get New Resources Delivered Weekly
          </h2>
          <p className="text-xl text-white mb-8 max-w-3xl mx-auto">
            Subscribe to our newsletter and receive new templates, guides, and resources 
            delivered directly to your inbox every week.
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button className="bg-[#F9D48A] text-black hover:bg-[#f8b87b] px-6 py-3 font-semibold rounded-lg">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              What Our Community Says
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from business owners who have benefited from our free resources 
              and community support.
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
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#2C294B] mb-6">
              Ready to Access All Our Resources?
            </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Join thousands of business owners who have transformed their operations 
            with our comprehensive resource library and virtual assistant services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="large" 
              className="bg-[#ea5050] hover:bg-[#d43d3d] text-white px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Browse All Resources
            </Button>
            <Button 
              size="large" 
              className="bg-[#F9D48A] text-black hover:bg-[#f8b87b] px-8 py-4 text-lg font-semibold rounded-lg"
            >
              Get VA Support
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FreeResources

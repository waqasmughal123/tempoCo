import Card from '../components/Card'
import Button from '../components/Button'

const Services = () => {
  const services = [
    {
      title: 'React Development',
      description: 'Custom React applications built with the latest features and best practices.',
      features: ['React 19', 'Hooks & Context', 'Component Libraries', 'Performance Optimization'],
      icon: '⚛️',
      price: 'Starting at $2,500'
    },
    {
      title: 'Redux State Management',
      description: 'Scalable state management solutions using Redux Toolkit and modern patterns.',
      features: ['Redux Toolkit', 'RTK Query', 'Middleware Setup', 'DevTools Integration'],
      icon: '🔄',
      price: 'Starting at $1,500'
    },
    {
      title: 'UI/UX Design',
      description: 'Beautiful, responsive user interfaces designed with user experience in mind.',
      features: ['Responsive Design', 'Accessibility', 'Design Systems', 'User Testing'],
      icon: '🎨',
      price: 'Starting at $3,000'
    },
    {
      title: 'Full-Stack Development',
      description: 'Complete web applications with frontend and backend development.',
      features: ['API Development', 'Database Design', 'Authentication', 'Deployment'],
      icon: '🚀',
      price: 'Starting at $5,000'
    },
    {
      title: 'Code Review & Optimization',
      description: 'Improve existing codebases with performance optimization and best practices.',
      features: ['Code Analysis', 'Performance Audit', 'Security Review', 'Refactoring'],
      icon: '🔍',
      price: 'Starting at $1,000'
    },
    {
      title: 'Consulting & Training',
      description: 'Expert guidance and training for your development team.',
      features: ['Technical Consulting', 'Team Training', 'Architecture Review', 'Best Practices'],
      icon: '📚',
      price: 'Starting at $200/hour'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#ea5050] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center"> 
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Comprehensive web development solutions tailored to your business needs. 
              From concept to deployment, we've got you covered.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Professional web development services using cutting-edge technologies and proven methodologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <div className="text-center mb-6">
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {service.description}
                  </p>
                  <div className="text-xl font-semibold text-blue-600 mb-6">
                    {service.price}
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full">
                  Get Started
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Development Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven methodology that ensures quality, efficiency, and client satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Discovery</h3>
              <p className="text-gray-600">
                Understanding your requirements, goals, and target audience.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Planning</h3>
              <p className="text-gray-600">
                Creating detailed project plans and technical specifications.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Development</h3>
              <p className="text-gray-600">
                Building your application with regular updates and feedback.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Launch</h3>
              <p className="text-gray-600">
                Deploying and maintaining your application for success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's discuss your requirements and create something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="large">
              Get a Quote
            </Button>
            <Button variant="outline" size="large">
              Schedule a Call
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services

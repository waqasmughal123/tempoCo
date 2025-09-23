import Card from '../components/Card'
import Button from '../components/Button'

const ClientReviews = () => {
  const caseStudies = [
    {
      id: 1,
      name: "Em Gee",
      title: "Marketing Mentor & Best-Selling Author",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=500&fit=crop&crop=face",
      background: "A Marketing Mentor with a passion for A.I., Em Gee is the best-selling author of Uncertain to Unstoppable and the founder of five businesses in just seven years. With a Bachelor of Business in Marketing and five years as a teacher, she blends creativity and strategy to inspire growth.",
      challenge1: "As a mum of two young girls and a lifelong learner, Em Gee is bursting with ideas but faces a lack of time to focus on her business due to work commitments.",
      challenge2: "Staying organised with client tasks, particularly during onboarding, has become a challenge.",
      solution: "Here's how we helped Em Gee delegate some of her workload and free up her time to focus on what she does best – adding even more value to her thriving business.",
      results: [
        "40% increase in productivity",
        "Streamlined client onboarding process",
        "More time for strategic business development",
        "Better work-life balance"
      ],
      testimonial: "Working with Tempo Co has been transformational. I finally have the support I need to scale my business while being present for my family. My VA handles all the administrative tasks so I can focus on what I do best - inspiring and mentoring others."
    },
    {
      id: 2,
      name: "Dr. Sarah Mitchell",
      title: "Health Practitioner & Clinic Owner",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=500&fit=crop&crop=face",
      background: "Dr. Sarah Mitchell runs a thriving wellness clinic with over 200 patients. As a qualified naturopath and nutritionist, she's passionate about helping people achieve optimal health through natural medicine.",
      challenge1: "Managing patient appointments, follow-ups, and administrative tasks was consuming 60% of her working hours.",
      challenge2: "The clinic's growth was being limited by her inability to focus on patient care and business development.",
      solution: "We provided Dr. Mitchell with a dedicated virtual assistant who specializes in healthcare administration and patient management systems.",
      results: [
        "50% reduction in administrative time",
        "25% increase in patient capacity",
        "Improved patient satisfaction scores",
        "More time for continuing education"
      ],
      testimonial: "My VA has become an integral part of my practice. She handles all the scheduling, patient communications, and administrative tasks so I can focus on what I love - helping people heal."
    },
    {
      id: 3,
      name: "James Rodriguez",
      title: "E-commerce Entrepreneur",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face",
      background: "James Rodriguez built a successful e-commerce business from scratch, selling eco-friendly products online. His business has grown to over $2M in annual revenue, but managing operations was becoming overwhelming.",
      challenge1: "Managing inventory, customer service, and order fulfillment across multiple sales channels was becoming unmanageable.",
      challenge2: "Scaling the business required systems and processes that he didn't have time to implement.",
      solution: "We matched James with a virtual assistant who specializes in e-commerce operations and customer service management.",
      results: [
        "35% increase in order processing efficiency",
        "Improved customer satisfaction ratings",
        "Streamlined inventory management",
        "Successful expansion to new markets"
      ],
      testimonial: "The level of expertise my VA brings to the table is incredible. She's helped me implement systems that have transformed how we operate and positioned us for continued growth."
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-6">
              Client Reviews & Case Studies
            </h1>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Discover how our virtual assistants have transformed businesses across 
              different industries. Read detailed case studies and hear directly from 
              our clients about their success stories.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {caseStudies.map((study, index) => (
            <div key={study.id} className={`mb-20 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex flex-col lg:flex gap-12 items-center`}>
              {/* Client Image */}
              <div className="lg:w-1/2">
                <div className="relative">
                  <img 
                    src={study.image}
                    alt={study.name}
                    className="w-full max-w-md mx-auto rounded-lg shadow-xl"
                  />
                  {/* Decorative elements */}
                  <div className="absolute -top-4 -left-4 w-24 h-24 bg-red-100 rounded-full opacity-60"></div>
                  <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-orange-100 rounded-full opacity-60"></div>
                </div>
              </div>

              {/* Case Study Content */}
              <div className="lg:w-1/2">
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{study.name}</h2>
                  <p className="text-lg text-red-600 font-semibold mb-6">{study.title}</p>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Background</h3>
                      <p className="text-gray-700">{study.background}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">The Challenge</h3>
                      <ul className="space-y-2">
                        <li className="flex items-start">
                          <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-700">{study.challenge1}</span>
                        </li>
                        <li className="flex items-start">
                          <svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-700">{study.challenge2}</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Our Solution</h3>
                      <p className="text-gray-700">{study.solution}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Results Achieved</h3>
                      <ul className="space-y-2">
                        {study.results.map((result, resultIndex) => (
                          <li key={resultIndex} className="flex items-start">
                            <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="text-gray-700">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-6">
                      <blockquote className="text-lg text-gray-700 italic">
                        "{study.testimonial}"
                      </blockquote>
                      <div className="mt-4 font-semibold text-gray-900">
                        — {study.name}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <Button 
                      size="large" 
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 font-semibold rounded-lg border-2 border-red-600 hover:border-red-700"
                    >
                      Read Full Case Study
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Testimonials Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our clients have to say 
              about working with Tempo Co virtual assistants.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Lisa Chen",
                business: "Digital Marketing Agency",
                rating: 5,
                testimonial: "The best decision I made for my business. My VA handles everything so I can focus on strategy and growth."
              },
              {
                name: "Mark Thompson",
                business: "Consulting Firm",
                rating: 5,
                testimonial: "Professional, reliable, and incredibly skilled. My VA has become an essential part of my team."
              },
              {
                name: "Rachel Green",
                business: "Online Education",
                rating: 5,
                testimonial: "Outstanding service! The level of expertise and attention to detail is remarkable."
              },
              {
                name: "David Wilson",
                business: "Real Estate",
                rating: 5,
                testimonial: "Game-changer for my business. I've been able to scale operations without the overhead."
              },
              {
                name: "Amanda Foster",
                business: "Health & Wellness",
                rating: 5,
                testimonial: "My VA understands my business better than I expected. Truly a valuable partnership."
              },
              {
                name: "Chris Martinez",
                business: "E-commerce",
                rating: 5,
                testimonial: "Efficient, professional, and results-driven. Exactly what I needed to grow my business."
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="text-gray-700 mb-4 italic">
                  "{testimonial.testimonial}"
                </blockquote>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-red-600 text-sm">{testimonial.business}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ClientReviews

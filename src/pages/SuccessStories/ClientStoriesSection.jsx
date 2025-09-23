import Card from '../../components/Card'

const ClientStoriesSection = () => {
  const clientStories = [
    {
      id: 1,
      name: "Isabelle Shah",
      business: "Balance to Bloom",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=500&fit=crop&crop=face",
      testimonial: "This worked with Bella for 6 months now and she is phenomenal. Since her joining, our productivity has increased by 40% and I finally have time to focus on growing my business instead of getting bogged down in administrative tasks.",
      videoThumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
      role: "Business Owner"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      business: "Wellness Hub",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop&crop=face",
      testimonial: "Working with Tempo Co has been a game-changer for my practice. My VA handles all my patient scheduling, follow-ups, and administrative tasks so I can focus on what I do best - helping my clients heal.",
      videoThumbnail: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=300&fit=crop",
      role: "Health Practitioner"
    },
    {
      id: 3,
      name: "Michael Chen",
      business: "Tech Solutions Pro",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face",
      testimonial: "The level of professionalism and expertise our VA brings is incredible. She's become an integral part of our team and has helped us scale our operations without the overhead of hiring full-time staff.",
      videoThumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
      role: "CEO"
    }
  ]

  return (
    <section className="py-20 bg-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
            Client Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from our clients about how Tempo Co virtual assistants have 
            transformed their businesses and freed up their time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Side - Client Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img 
                src={clientStories[0].image}
                alt={clientStories[0].name}
                className="w-full max-w-md mx-auto rounded-lg shadow-xl"
              />
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-purple-200 rounded-full opacity-60"></div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-orange-200 rounded-full opacity-60"></div>
            </div>
          </div>

          {/* Right Side - Video and Testimonial */}
          <div className="order-1 lg:order-2">
            <div className="mb-8">
              <div className="relative bg-gray-200 rounded-lg overflow-hidden mb-6">
                <img 
                  src={clientStories[0].videoThumbnail}
                  alt="Video thumbnail"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                  <button className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-lg">
              <blockquote className="text-lg text-gray-700 mb-6 italic">
                "{clientStories[0].testimonial}"
              </blockquote>
              <div className="flex items-center">
                <div>
                  <div className="font-semibold text-gray-900">{clientStories[0].name}</div>
                  <div className="text-red-600 font-medium">{clientStories[0].business}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clientStories.slice(1).map((story) => (
            <Card key={story.id} className="p-8">
              <div className="flex items-start space-x-4 mb-6">
                <img 
                  src={story.image}
                  alt={story.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{story.name}</h3>
                  <p className="text-red-600 font-medium">{story.business}</p>
                  <p className="text-gray-500 text-sm">{story.role}</p>
                </div>
              </div>
              <blockquote className="text-gray-700 italic">
                "{story.testimonial}"
              </blockquote>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ClientStoriesSection

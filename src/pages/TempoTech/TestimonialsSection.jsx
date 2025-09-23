import Card from '../../components/Card'

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      company: "TechStart Solutions",
      testimonial: "Tempo Tech has revolutionized how we manage our virtual assistants. The AI features help us optimize productivity like never before.",
      rating: 5
    },
    {
      name: "David Chen",
      company: "Digital Marketing Pro",
      testimonial: "The integration capabilities are incredible. Everything works seamlessly together, saving us hours every week.",
      rating: 5
    }
  ]

  return (
    <section className="py-20 bg-[#F6F5F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            What Our <strong className="text-[#ea5050]">Users Say</strong>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Hear from businesses that have transformed their operations with Tempo Tech.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-[#feebe8] rounded-2xl p-8 border-2 border-gray-100">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[#F9D48A]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <blockquote className="text-lg text-gray-800 mb-6 italic">
                "{testimonial.testimonial}"
              </blockquote>
              <div className="flex items-center">
                <div>
                  <div className="font-bold text-black">{testimonial.name}</div>
                  <div className="text-[#ea5050] font-medium">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection

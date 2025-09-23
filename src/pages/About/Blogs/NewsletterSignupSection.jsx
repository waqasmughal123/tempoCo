import Button from '../../../components/Button'

const NewsletterSignupSection = () => {
  return (
    <section className="py-20 bg-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Stay Updated with Our Latest Insights
        </h2>
        <p className="text-xl text-red-100 mb-8 max-w-3xl mx-auto">
          Get the latest business growth tips, outsourcing insights, and productivity 
          hacks delivered straight to your inbox. Join thousands of business owners 
          who trust Tempo Co for their growth journey.
        </p>
        
        <div className="max-w-md mx-auto">
          <div className="flex gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button 
              size="large" 
              className="bg-white text-red-600 hover:bg-gray-100 px-6 py-3 font-semibold rounded-lg whitespace-nowrap"
            >
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsletterSignupSection

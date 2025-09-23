import Button from '../../components/Button'

const QuoteFormSection = () => {
  const tasks = [
    "Administrative Support",
    "Customer Service",
    "Social Media Management",
    "Email Management",
    "Calendar Management",
    "Lead Generation",
    "Bookkeeping",
    "Research",
    "Data Entry",
    "Marketing Support"
  ]

  return (
    <section className="py-20 bg-[#FFD1CA]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
            Get a Quote!
          </h2>
          <p className="text-xl text-gray-700">
            Enter your DETAILS below
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="First Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Last Name"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  placeholder="Email Address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country *
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent">
                  <option>Select Country</option>
                  <option>Australia</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Canada</option>
                  <option>New Zealand</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Which of the following tasks would you be interested in delegating to a virtual assistant? (Check all that apply)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {tasks.map((task, index) => (
                  <label key={index} className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2 text-red-600 focus:ring-red-500"
                    />
                    <span className="text-sm text-gray-700">{task}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What tools or software do you currently use to manage your business operations?
              </label>
              <textarea
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                placeholder="e.g., CRM, project management tools, email marketing platforms, etc."
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Is there anything you would like us to know before your appointment?
              </label>
              <textarea
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
                placeholder="Additional information..."
              ></textarea>
            </div>

            <div className="text-center">
              <Button
                type="submit"
                size="large"
                className="bg-orange-400 hover:bg-orange-500 text-white px-12 py-4 rounded-lg font-semibold text-lg"
              >
                Connect with us now
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default QuoteFormSection

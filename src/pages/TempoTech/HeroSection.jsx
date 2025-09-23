const HeroSection = () => {
  return (
    <section className="bg-[#ea5050] px-4 font-poppins min-h-[calc(85vh)]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Hero Text and CTA */}
        <div className="md:w-3/4 text-center space-y-4">
          <h1 className="text-2xl md:text-5xl font-extrabold leading-tight text-white font-playfair mt-24">
            Revolutionize your business with{" "}
            <span className="italic font-semibold text-[#F9D48A]">TempoTech</span>{" "}
            - the ultimate{" "}
            <span className="italic font-semibold text-[#F9D48A]">virtual assistant platform.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            AI-powered task management, seamless communication, and intelligent automation
            to streamline your business operations like never before.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                const pricingSection = document.getElementById('pricing')
                if (pricingSection) {
                  pricingSection.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="bg-[#F9D48A] text-black font-bold px-6 py-3 rounded-full focus:outline-none hover:scale-105 transition-transform duration-300"
            >
              Get Started Today
            </button>

            <button
              onClick={() => {
                const featuresSection = document.getElementById('features')
                if (featuresSection) {
                  featuresSection.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="inline-block border-2 border-white text-white hover:bg-white hover:text-[#ea5050] font-bold px-6 py-3 rounded-full transition-colors duration-300 focus:outline-none"
            >
              Learn More
            </button>

          </div>
        </div>

        {/* Hero Image/Icon */}
        <div className="md:w-1/2 flex justify-center md:justify-end mt-4 md:mt-0">
          <div className="w-3/4 max-w-sm md:max-w-md lg:max-w-lg bg-white/10 rounded-3xl p-8 flex items-center justify-center">
            <div className="text-8xl md:text-9xl">🚀</div>
          </div>
        </div>
      </div>

      {/* Feature Cards Section within the main section */}
      <div className="max-w-6xl mx-auto mt-0 px-6 lg:px-8">
        <section className="bg-[#ea5050] pt-10 pb-12 md:pb-10 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 h-[300px]">
            {/* Feature Card 1 */}
            <div className="bg-[#feebe8] rounded-2xl p-6 md:p-8 shadow-md border-2 border-gray-100 text-center space-y-4 flex flex-col items-center">
              <div className="text-6xl">🤖</div>
              <h3 className="text-lg md:text-xl font-bold text-black">AI-Powered Intelligence</h3>
              <p className="text-sm md:text-base text-gray-800">
                Advanced AI algorithms that learn from your business patterns to optimize workflows and predict needs before they arise.
              </p>
            </div>

            {/* Feature Card 2 */}
            <div className="bg-[#feebe8] rounded-2xl p-6 md:p-8 shadow-md border-2 border-gray-100 text-center space-y-4 flex flex-col items-center">
              <div className="text-6xl">⚡</div>
              <h3 className="text-lg md:text-xl font-bold text-black">Lightning Fast Setup</h3>
              <p className="text-sm md:text-base text-gray-800">
                Get up and running in minutes, not weeks. Our intuitive platform requires no technical expertise to start managing your virtual assistants.
              </p>
            </div>

            {/* Feature Card 3 */}
            <div className="bg-[#feebe8] rounded-2xl p-6 md:p-8 shadow-md border-2 border-gray-100 text-center space-y-4 flex flex-col items-center">
              <div className="text-6xl">🔒</div>
              <h3 className="text-lg md:text-xl font-bold text-black">Enterprise Security</h3>
              <p className="text-sm md:text-base text-gray-800">
                Bank-level security with end-to-end encryption, secure data handling, and compliance with international standards.
              </p>
            </div>
          </div>
        </section>
      </div>
    </section>
  )
}

export default HeroSection

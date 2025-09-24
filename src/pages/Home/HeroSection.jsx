const HeroSection = () => {
  return (
    <section className="bg-[#ea5050] px-4 font-poppins min-h-[calc(85vh)]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Hero Text and CTA */}
        <div data-aos="fade-right" className="md:w-3/4 text-center space-y-4">
          <h1 className="text-2xl md:text-5xl font-extrabold leading-tight text-white font-playfair mt-24">
            Tired of doing everything yourself? Our offshore{" "}
            <span className="italic font-semibold text-[#F9D48A]">virtual assistant</span>{" "}
            systems take the load off so you can focus on what{" "}
            <span className="italic font-semibold text-[#F9D48A]">matters.</span>
          </h1>
          <a
            href="/strategy-call"
            className="inline-block bg-[#F9D48A] text-black font-bold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Book a VA Strategy Call
          </a>
        </div>

        {/* Hero Image (Fist Bump) */}
        <div data-aos="fade-left" className="md:w-1/2 flex justify-center md:justify-end mt-4 md:mt-0">
          <img
            src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/67494ed7525a42732fc9fdff.png"
            alt="Fist bump illustration"
            className="w-3/4 max-w-sm md:max-w-md lg:max-w-lg"
          />
        </div>
      </div>

      {/* Feature Cards Section within the main section */}
      <div className="max-w-6xl mx-auto mt-0 px-6 lg:px-8">
        <section  className="bg-[#ea5050] pt-10 pb-12 md:pb-10 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 h-[300px] ">

            {/* Feature Card 1 */}
            <div
              className="bg-[#feebe8] rounded-2xl p-6 md:p-8 shadow-md border-2 border-gray-100
               text-center space-y-4 flex flex-col items-center cursor-pointer group
               transform transition-all duration-500 ease-out
               hover:-translate-y-8 hover:scale-105 hover:shadow-2xl hover:z-50 relative
               hover:shadow-red-300/60 hover:bg-white hover:border-red-300
               active:scale-95"
            >
              <img
                src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/675a846453bb9573f0ae8c2a.png"
                alt="Laptop icon"
                className="w-20 h-20 object-contain transition-all duration-300
                group-hover:scale-105 group-hover:-translate-y-4 group-hover:drop-shadow-lg"
              />
              <h3
                className="text-lg md:text-xl font-bold text-black transition-colors duration-300
                 group-hover:text-red-500"
              >
                Strategic Onshore Support
              </h3>
              <p
                className="text-sm md:text-base text-gray-800 transition-colors duration-300
                 group-hover:text-gray-600"
              >
                Partner with Australian-based business experts with over 10 years of experience.
                We align your VA with your goals through bespoke planning sessions to accelerate your strategy.
              </p>
            </div>

            {/* Feature Card 2 */}
            <div
              className="bg-[#feebe8] rounded-2xl p-6 md:p-8 shadow-md border-2 border-gray-100
               text-center space-y-4 flex flex-col items-center cursor-pointer group
               transform transition-all duration-500 ease-out
               hover:-translate-y-8 hover:scale-105 hover:shadow-2xl hover:z-50 relative
               hover:shadow-red-300/60 hover:bg-white hover:border-red-300
               active:scale-95"
            >
              <img
                src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/675a749dda8c39345b41af34.png"
                alt="Document with checkmarks icon"
                className="w-20 h-20 object-contain transition-all duration-300
                group-hover:scale-105 group-hover:-translate-y-4 group-hover:drop-shadow-lg"
              />
              <h3
                className="text-lg md:text-xl font-bold text-black transition-colors duration-300
                 group-hover:text-red-500"
              >
                Hiring Made Easy
              </h3>
              <p
                className="text-sm md:text-base text-gray-800 transition-colors duration-300
                 group-hover:text-gray-600"
              >
                Say goodbye to the overheads of traditional hiring. With Tempo Co, you only manage one payment—no extra payroll, super, or admin headaches.
              </p>
            </div>

            {/* Feature Card 3 */}
            <div
              className="bg-[#feebe8] rounded-2xl p-6 md:p-8 shadow-md border-2 border-gray-100
               text-center space-y-4 flex flex-col items-center cursor-pointer group
               transform transition-all duration-500 ease-out
               hover:-translate-y-8 hover:scale-105 hover:shadow-2xl hover:z-50 relative
               hover:shadow-red-300/60 hover:bg-white hover:border-red-300
               active:scale-95"
            >
              <img
                src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/675a729f3772bd8481836a4d.png"
                alt="Clock with gear icon"
                className="w-20 h-20 object-contain transition-all duration-300
                group-hover:scale-105 group-hover:-translate-y-4 group-hover:drop-shadow-lg"
              />
              <h3
                className="text-lg md:text-xl font-bold text-black transition-colors duration-300
                 group-hover:text-red-500"
              >
                Future-Ready Efficiency
              </h3>
              <p
                className="text-sm md:text-base text-gray-800 transition-colors duration-300
                 group-hover:text-gray-600"
              >
                Leverage cutting-edge tools and AI to streamline your business. Our VAs are trained in the latest tech to keep you ahead of the curve.
              </p>
            </div>
          </div>
        </section>
      </div>

    </section>
  )
}

export default HeroSection

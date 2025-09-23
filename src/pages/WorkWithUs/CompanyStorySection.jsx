import baconImg from '../../assets/bacon.png'

const CompanyStorySection = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
              <strong>Tempo Co.</strong> was born via founder <strong>Rochelle Bacon</strong>
            </h2>
            <div className="w-24 h-1 bg-red-600 mb-8"></div>

            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                She set out to empower small businesses—not just to survive, but to thrive in an ever-evolving market.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                Under Rochelle's leadership, Tempo Co. continues that mission with the same heart, drive, and strategic focus that sparked it from day one.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                At Tempo Co., we believe the backbone of every successful business is a clear, actionable strategy. That's why we offer bespoke strategy sessions, tailored to each client's unique goals. These sessions are designed to uncover the direction and support you need—and map out how your Virtual Assistant (VA) can help you get there. This personalized approach ensures that every business we partner with receives the strategic guidance it truly deserves.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                Our VAs are more than just support staff—they're forward-thinking professionals trained in the latest industry trends, including the smart use of AI to streamline workflows and supercharge growth. We're committed to keeping our clients one step ahead of the game.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                We also believe that great service starts with a great team. That's why we offer above-standard salaries and exceptional benefits—attracting top talent who bring not only their skills but also genuine passion to their work.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                And our commitment doesn't stop with our clients. We proudly partner with World Vision, donating for every new client who joins Tempo Co. It's our way of giving back and contributing to a brighter future for communities in need.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed font-semibold">
                At Tempo Co., we're not just a service provider—we're a strategic partner in your business's success.
              </p>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              {/* Rochelle Image - bigger size but not cropped */}
              <img
                src={baconImg}
                alt="Rochelle"
                className="relative z-10 w-[500px] h-auto object-contain"
              />

              {/* Circular background only behind head (fixed size) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-white rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CompanyStorySection

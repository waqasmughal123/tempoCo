const WhyChooseUsSection = () => {
  return (
    <section className="pt-0 pb-12 md:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Main Heading */}
        <div className="mb-12">
          <h2 data-aos="fade-right" className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight text-left">
            Why find your VA<strong className="text-red-500"> with us?</strong>
          </h2>
        </div>

        {/* Three-Column Content */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-8 items-start">
          {/* Column 1: Strategic & Innovative Content */}
          <div data-aos ="fade-up-right" className="flex-1 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Strategic</h3>
              <p className="text-lg text-gray-700">
                At TempoCo we know that the foundation of any successful business lies in its strategy. We work with you to create your business's next 90 days strategy and exactly how your VA will help you reach your goals in our bespoke planning sessions. You can schedule weekly check ins with your client manager with any questions you might have.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Innovative</h3>
              <p className="text-lg text-gray-700">
                At TempoCo we understand that times are changing rapidly. With new AI tools appearing everywhere, we know the importance of getting ahead of the game, to get you in front of your ideal clients. Our VAs are more than just support, they're forward thinkers, trained in the latest trends to leverage AI in your business.
              </p>
            </div>
          </div>

          {/* Column 2: Humanistic Content */}
          <div data-aos ="fade-down-right" className="flex-1 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Humanistic</h3>
              <p className="text-lg text-gray-700">
                At TempoCo our team are at the forefront of every decision we make. We boldly believe in supporting people to achieve their full potential. This is why, not only do we provide all of the systems, tools and templates for our clients and VA's to be successful, we also pay above-award rates to our staff because we know that this creates incredible partnerships. On top of that, our belief in giving back drives our partnership with World Vision. We proudly support their back to school program, with each new client sign up we donate enough funds to send a Filipino school child to school for a year so they can reach their full potential. helping young Filipinos access education to reach their full potential.
              </p>
            </div>
          </div>

          {/* Column 3: Image */}
          <div data-aos ="fade-up-left"  className="flex-1">
            <img
              src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/67f3854ff10fee6160b6e852.jpeg"
              alt="Woman smiling on a couch"
              className="w-full h-auto rounded-lg shadow-md"
            />
          </div>
        </div>

        {/* Book a Call Button */}
        <div className="text-left mt-12">
          <a
            href="/strategy-call"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-block bg-[#ea5050] text-white font-bold px-8 text-2xl py-4 rounded-full shadow-md hover:scale-105 transition-transform duration-300"
          >
            Book a Call
          </a>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUsSection

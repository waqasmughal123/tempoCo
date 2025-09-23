const AdminProblemSection = () => {
  return (
    <section className="pt-20 pb-20 bg-[#feebe8] max-h-[700px]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Column: Heading and Image */}
          <div data-aos="fade-right" className="flex-1 text-center md:text-left space-y-6">
            <h2 data-aos="fade-up" className="text-3xl md:text-4xl font-bold text-red-500">
              <strong>Too much admin, not enough time?</strong>
            </h2>
            <img
              src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/67f382b20e3202226e968402.svg"
              alt="Admin illustration"
              className="w-full max-w-xs mx-auto md:max-w-md md:mx-0 max-h-[517px]"
            />
          </div>

          {/* Right Column: Text and Button */}
          <div data-aos="fade-left"  className="flex-1 text-center md:text-left space-y-8">
            <p data-aos="zoom-in" className="text-xl text-gray-700">
              We match busy tradies, coaches, and service providers with high-performing VAs so you can finally stop working after hours.
            </p>
            <a
              href="/contact"
              className="inline-block bg-[#F9D48A] text-black font-bold px-8 py-4 rounded-full shadow-md hover:scale-105 transition-transform duration-300"
            >
              Hire a VA
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AdminProblemSection

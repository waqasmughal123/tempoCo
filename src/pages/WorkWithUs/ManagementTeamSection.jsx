const ManagementTeamSection = () => {
  return (
    <section className="py-20 bg-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our Management Team
          </h2>
          <div className="w-24 h-1 bg-white mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 items-center">
          {/* Left Column - Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <img
                src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/66d6c069ab806e57982f8037.png"
                alt="Rochelle"
                className="object-cover w-140 h-140 rounded-full"
              />
            </div>
          </div>

          {/* Right Column - Text Content */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              <strong>Rochelle Bacon</strong> - Managing Director
            </h3>
            <p className="text-lg text-white leading-relaxed">
              Rochelle Bacon is a seasoned Marketing Manager with a BSc (Hons) in International Business Management and over 13 years of experience working with large international corporations. She has also built, scaled, and sold her own businesses. Coming from a lineage of successful business owners, Rochelle's true passion lies in helping others strategise and grow their dreams. She brings this enthusiasm to Tempo Co, helping businesses outsource effectively so they can focus on growing and thriving.
            </p>
          </div>
        </div>

        {/* Schedule A Call Button */}
        <div className="text-center mt-12">
          <button className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors flex items-center mx-auto">
            <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
            Schedule A Call
          </button>
        </div>
      </div>
    </section>
  )
}

export default ManagementTeamSection

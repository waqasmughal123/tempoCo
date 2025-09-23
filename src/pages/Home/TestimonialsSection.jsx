const TestimonialsSection = () => {
  return (
    <section className="relative pt-10 pb-12 md:pb-20 bg-[#F6F5F2] overflow-hidden">
      {/* The red, semi-transparent, curved background element on the right */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-red-500/50 transform skew-y-3 origin-top-right z-0"></div>

      <div  className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 data-aos ="zoom-in" className="text-4xl md:text-5xl font-extrabold text-[#2C294B] mb-2">
          <span className="text-[#F63D68]">Business Owners Love Using</span>
        </h1>
        <h1 data-aos ="zoom-in" className="text-4xl md:text-5xl font-extrabold text-[#2C294B] mb-4">
          <span className="text-[#F63D68]">Tempo Co</span>
        </h1>
        <h2 className="text-lg md:text-xl font-medium text-gray-700">
          See For Yourself...
        </h2>

        {/* Mobile-only carousel */}
        <div data-aos ="fade-up-right" className="md:hidden mt-10">
          {/* Testimonial cards as a simple row for mobile responsiveness without a full library */}
          <div className="flex overflow-x-auto gap-4 p-2 snap-x snap-mandatory">
            {/* Testimonial Card 1 */}
            <div className="flex-shrink-0 w-72 snap-center bg-white rounded-xl shadow-lg p-6 border-t-4 border-[#F63D68]">
              <div className="flex flex-col items-center mb-4">
                <img
                  src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/67fc7da8c7a015fdd7d7adbe.svg"
                  alt="Isabelle Nash"
                  className="w-24 h-24 rounded-full mb-4 object-cover"
                />
                <h3 className="text-lg font-bold text-gray-900 mb-1">Isabelle Nash</h3>
              </div>
              <p className="text-xs text-gray-600 text-center">
                "I've worked with Erika for 6 months now and she is phenomenal. Since her starting with me I have been able to hire two new full-time OTs because my systems are streamlined, the referrals are being triaged and onboarded and I'm no longer missing anything. With the days that I used to spend on admin I can now spend creating my training program for residential care staff and play around with ideas for how I can create greater impact. TempoCo staff have been onboard to help troubleshoot, strategise and support us both every step"
              </p>
            </div>

            {/* Testimonial Card 2 */}
            <div data-aos ="fade-up-left" className="flex-shrink-0 w-72 snap-center bg-white rounded-xl shadow-lg p-6 border-t-4 border-[#F63D68]">
              <div className="flex flex-col items-center mb-4">
                <img
                  src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/67fc7da83baf5d6ec9876fdd.svg"
                  alt="Em Gee"
                  className="w-24 h-24 rounded-full mb-4 object-cover"
                />
                <h3 className="text-lg font-bold text-gray-900 mb-1">Em Gee</h3>
              </div>
              <p className="text-xs text-gray-600 text-center">
                "Good afternoon. Can we please normalize giving shout outs to businesses when they are doing incredible jobs, because I want to jump on and give a shout out to tempo Co who are a new VA agency."
              </p>
            </div>
          </div>
        </div>

        {/* Desktop-only carousel */}
        <div data-aos ="fade-up-right" className="hidden md:block mt-10">
          <div className="flex justify-center items-center gap-8">
            {/* Testimonial Card 1 */}
            <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-lg border-t-4 border-[#F63D68]">
              <div className="flex flex-col items-center mb-4">
                <img
                  src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/67fc7e1ac7a015e5f1d7ae5c.svg"
                  alt="Isabelle Nash"
                  className="w-24 h-24 rounded-full mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-1">Isabelle Nash</h3>
              </div>
              <p className="text-sm text-gray-600 text-center">
                "I've worked with Erika for 6 months now and she is phenomenal. Since her starting with me I have been able to hire two new full-time OTs because my systems are streamlined, the referrals are being triaged and onboarded and I'm no longer missing anything. With the days that I used to spend on admin I can now spend creating my training program for residential care staff and play around with ideas for how I can create greater impact. TempoCo staff have been onboard to help troubleshoot, strategise and support us both every step"
              </p>
            </div>

            {/* Testimonial Card 2 */}
            <div data-aos ="fade-up-left" className="bg-white rounded-xl shadow-lg p-8 w-full max-w-lg border-t-4 border-[#F63D68]">
              <div className="flex flex-col items-center mb-4">
                <img
                  src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://storage.googleapis.com/msgsndr/LqTUmErkPAvVrppoLz9a/media/67fdfd8411cc71ba0d4d565d.svg"
                  alt="Em Gee"
                  className="w-24 h-24 rounded-full mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-1">Em Gee</h3>
              </div>
              <p className="text-sm text-gray-600 text-center">
                "Good afternoon. Can we please normalize giving shout outs to businesses when they are doing incredible jobs, because I want to jump on and give a shout out to tempo Co who are a new VA agency."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection

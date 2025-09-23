const HowWeWorkSection = () => {
  return (
    <section className="pt-0 pb-12 md:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
        <h2 data-aos ="fade-right" className="text-3xl md:text-4xl font-bold text-[#ea5050] leading-tight mb-12">
          How we work
        </h2>

        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-start space-y-12 md:space-y-0">
          {/* Connector Line (visible on desktop) */}
          <div className="hidden md:block absolute top-12 left-1/2 w-11/12 transform -translate-x-1/2 h-0.5 bg-black"></div>

          {/* Step 1: Call */}
          <div data-aos ="fade-right" className="relative z-10 w-full md:w-1/5 flex flex-col items-center text-center px-2">
            <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
              <div className="absolute w-16 h-16 bg-[#F8B87B] rounded-full"></div>
              <span className="relative z-10 text-xl font-bold text-white">1</span>
            </div>
            <div className="h-20 w-20 mb-4 flex items-center justify-center">
              <svg className="w-full h-full text-[#F8B87B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {/* Radiating lines effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 border border-[#F8B87B] rounded-full opacity-30 animate-ping"></div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-black mb-3">Call</h3>
            <p className="text-sm text-black leading-relaxed">
              Begin with a free strategy session where we get to know your business needs, objectives, and challenges. This step is crucial for understanding how a virtual assistant can best support your unique requirements.
            </p>
          </div>

          {/* Step 2: Match VA */}
          <div data-aos ="fade-up-right" className="relative z-10 w-full md:w-1/5 flex flex-col items-center text-center px-2">
            <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
              <div className="absolute w-16 h-16 bg-[#F8B87B] rounded-full"></div>
              <span className="relative z-10 text-xl font-bold text-white">2</span>
            </div>
            <div className="h-20 w-20 mb-4 flex items-center justify-center">
              <svg className="w-full h-full text-[#F8B87B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {/* Radiating lines effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 border border-[#F8B87B] rounded-full opacity-30 animate-ping"></div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-black mb-3">Match VA</h3>
            <p className="text-sm text-black leading-relaxed">
              After our initial discussion, we handpick and match virtual assistants from our skilled team who have the expertise and experience relevant to your business. This ensures that you're paired with a VA who is well-suited to help you succeed.
            </p>
          </div>

          {/* Step 3: Bespoke Strategy Session */}
          <div data-aos ="zoom-in" className="relative z-10 w-full md:w-1/5 flex flex-col items-center text-center px-2">
            <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
              <div className="absolute w-16 h-16 bg-[#F8B87B] rounded-full"></div>
              <span className="relative z-10 text-xl font-bold text-white">3</span>
            </div>
            <div className="h-20 w-20 mb-4 flex items-center justify-center">
              <svg className="w-full h-full text-[#F8B87B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              {/* Radiating lines effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 border border-[#F8B87B] rounded-full opacity-30 animate-ping"></div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-black mb-3">Bespoke Strategy Session</h3>
            <p className="text-sm text-black leading-relaxed">
              Collaborate with your matched VA in a comprehensive strategy session to create a tailored action plan. This session ensures that your VA understands your objectives and can work effectively towards achieving them.
            </p>
          </div>

          {/* Step 4: Onboarding */}
          <div data-aos ="fade-up-left" className="relative z-10 w-full md:w-1/5 flex flex-col items-center text-center px-2">
            <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
              <div className="absolute w-16 h-16 bg-[#F8B87B] rounded-full"></div>
              <span className="relative z-10 text-xl font-bold text-white">4</span>
            </div>
            <div className="h-20 w-20 mb-4 flex items-center justify-center">
              <svg className="w-full h-full text-[#F8B87B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              {/* Radiating lines effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 border border-[#F8B87B] rounded-full opacity-30 animate-ping"></div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-black mb-3">Onboarding</h3>
            <p className="text-sm text-black leading-relaxed">
              We provide comprehensive onboarding to integrate your VA seamlessly into your business operations. This includes setting up systems, establishing workflows, and ensuring your VA is fully equipped to support your success.
            </p>
          </div>

          {/* Step 5: Ongoing Support */}
          <div data-aos ="fade-left" className="relative z-10 w-full md:w-1/5 flex flex-col items-center text-center px-2">
            <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
              <div className="absolute w-16 h-16 bg-[#F8B87B] rounded-full"></div>
              <span className="relative z-10 text-xl font-bold text-white">5</span>
            </div>
            <div className="h-20 w-20 mb-4 flex items-center justify-center">
              <svg className="w-full h-full text-[#F8B87B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {/* Radiating lines effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 border border-[#F8B87B] rounded-full opacity-30 animate-ping"></div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-black mb-3">Ongoing Support</h3>
            <p className="text-sm text-black leading-relaxed">
              Benefit from continuous support and regular check-ins to monitor progress, address any issues, and make necessary adjustments. This ensures that you consistently achieve optimal results and your business runs smoothly.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowWeWorkSection

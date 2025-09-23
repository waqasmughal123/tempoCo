import myImage from '../../assets/hr.png'

const VAQualitiesSection = () => {
  return (
    <section className="bg-gray-100 pt-12 pb-12 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Main Container with White Background and Rounded Border */}
        <div className="bg-[#f8b87b] rounded-[50px] border border-gray-200 p-8 md:p-12 lg:p-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
            {/* Left Column: Main Message, Image, and Button */}
            <div data-aos="fade-right" className="flex-1 text-center md:text-left space-y-8">
              <h2 data-aos="fade-up" className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                At Tempo Co, we carefully match you with a VA who aligns perfectly with your business needs and goals. Our rigorous recruitment process ensures you receive a skilled, experienced, and reliable professional ready to help you scale and succeed.
              </h2>
              <div data-aos="zoom-in" className="my-6">
                <img
                  src={myImage}
                  alt="A person holding a light bulb over their head while working at a desk."
                  className="w-full max-w-[500px] mx-auto md:mx-0 align-items-center"
                />
              </div>
              <div className="text-center">
                <a
                  href="/contact"
                  className="inline-block bg-[#F9D48A] text-black font-bold px-8 py-4 rounded-full shadow-md hover:scale-105 transition-transform duration-300"
                >
                  Hire a VA
                </a>
              </div>
            </div>

            {/* Right Column: Key VA Qualities */}
            <div data-aos="fade-left" className="flex-1 text-left space-y-8">
              <h3 data-aos="fade-up" className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                Our VAs:
              </h3>
              <div data-aos="zoom-in" className="space-y-6">
                <div>
                  <p className="font-bold text-gray-900">Experienced Professionals</p>
                  <p className="text-gray-700 mt-1">Our VAs come with years of hands-on experience, ensuring your business is supported by individuals who know how to get results.</p>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Proactive Problem-Solvers</p>
                  <p className="text-gray-700 mt-1">Tempo Co VAs don't just wait for tasks-they anticipate needs, offer solutions, and help you stay ahead in your business.</p>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Tech-Savvy Innovators</p>
                  <p className="text-gray-700 mt-1">From mastering automations to leveraging AI tools, our VAs stay ahead of trends to bring cutting-edge efficiency to your operations.</p>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Dedicated and Reliable</p>
                  <p className="text-gray-700 mt-1">We hand-pick VAs who are committed to your success, becoming a trusted extension of your team who you can count on every step of the way.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VAQualitiesSection

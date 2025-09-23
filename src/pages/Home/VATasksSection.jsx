import { FaFileAlt, FaBullhorn, FaPencilAlt, FaLaptopCode } from 'react-icons/fa'

const VATasksSection = () => {
  return (
    <section className="pt-10 pb-12 md:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
        <h2 data-aos="fade-right" className="text-3xl md:text-4xl font-bold text-red-500 mb-4">
          What tasks can a VA do for you?
        </h2>
        <p data-aos="fade-left" className="text-lg md:text-xl text-gray-700 mb-12 max-w-4xl mx-auto">
          We're in the business of saving you time, tech headaches, automation frustration and missed revenue from lost leads by training high quality staff to focus on the behind-the-scenes of your business so that you can focus on the strategy.
        </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 ">
  {/* Card 1 */}
  <div
    data-aos="fade-right"
    className="bg-[#feebe8] rounded-2xl p-6 md:p-8 shadow-md border-2 border-gray-100
               text-center space-y-4 flex flex-col items-center cursor-pointer group
               transform transition-all duration-500 ease-out
               hover:-translate-y-4 hover:scale-110 hover:shadow-2xl hover:z-50 relative
               hover:shadow-red-300/60 hover:bg-white hover:border-red-300
               active:scale-95"
  >
    <img
      src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/66837c9c96b75785476b39d3.png"
      alt="Administrative Expert"
      className="w-20 h-20 object-contain transition-all duration-500
                 group-hover:scale-110 group-hover:-translate-y-2 group-hover:drop-shadow-lg"
    />
    <h3 className="text-lg md:text-xl font-bold text-black">Your VA is...</h3>
    <p className="text-xl font-semibold text-red-500 mb-4">
      Your Administrative Expert
    </p>
    <p className="text-sm md:text-base text-gray-800">
      Your VA handles all your administrative tasks, assuring your business runs smoothly and efficiently.
    </p>
    <ul className="text-sm text-gray-700 list-none space-y-2 text-left w-full">
      <li>Document Preparation</li>
      <li>Project Coordination</li>
      <li>Online appointment scheduling</li>
      <li>Inbox Management</li>
      <li>Customer service</li>
      <li>Data entry and reporting</li>
    </ul>
  </div>

  {/* Card 2 */}
  <div
    data-aos="flip-left"
    className="bg-[#feebe8] rounded-2xl p-6 md:p-8 shadow-md border-2 border-gray-100
               text-center space-y-4 flex flex-col items-center cursor-pointer group
               transform transition-all duration-500 ease-out
               hover:-translate-y-4 hover:scale-105 hover:shadow-2xl hover:z-50 relative
               hover:shadow-red-300/60 hover:bg-white hover:border-red-300
               active:scale-95"
  >
    <img
      src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/66837c9c8145f86ad0def97a.png"
      alt="Marketing Professional"
      className="w-20 h-20 object-contain transition-all duration-500
                 group-hover:scale-110 group-hover:-translate-y-2 group-hover:drop-shadow-lg"
    />
    <h3 className="text-lg md:text-xl font-bold text-black">Your VA is...</h3>
    <p className="text-xl font-semibold text-red-500 mb-4">
      Your Marketing Professional
    </p>
    <p className="text-sm md:text-base text-gray-800">
      Your VA manages your marketing efforts, helping you reach and engage with your target audience effectively.
    </p>
    <ul className="text-sm text-gray-700 list-none space-y-2 text-left w-full">
      <li>Email Marketing</li>
      <li>Automation set up</li>
      <li>AI Integrations</li>
      <li>Funnel creation</li>
      <li>Lead magnet design and creation</li>
      <li>Social Media Management</li>
      <li>Lead generation</li>
    </ul>
  </div>

  {/* Card 3 */}
  <div
    data-aos="zoom-in-up"
    className="bg-[#feebe8] rounded-2xl p-6 md:p-8 shadow-md border-2 border-gray-100
               text-center space-y-4 flex flex-col items-center cursor-pointer group
               transform transition-all duration-500 ease-out
               hover:-translate-y-4 hover:scale-105 hover:shadow-2xl hover:z-50 relative
               hover:shadow-red-300/60 hover:bg-white hover:border-red-300
               active:scale-95"
  >
    <img
      src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/66837c9c61f34be0dadd53a0.png"
      alt="Content Specialist"
      className="w-20 h-20 object-contain transition-all duration-500
                 group-hover:scale-110 group-hover:-translate-y-2 group-hover:drop-shadow-lg"
    />
    <h3 className="text-lg md:text-xl font-bold text-black">Your VA is...</h3>
    <p className="text-xl font-semibold text-red-500 mb-4">
      Your Content Specialist
    </p>
    <p className="text-sm md:text-base text-gray-800">
      Your VA creates and manages high-quality content that captures your brand's voice and engages your audience.
    </p>
    <ul className="text-sm text-gray-700 list-none space-y-2 text-left w-full">
      <li>Graphic Design</li>
      <li>Video editing</li>
      <li>Repurposing content across channels</li>
      <li>Ad creation</li>
      <li>Creating short and long form video</li>
      <li>Write blog post & articles</li>
      <li>Podcast editing</li>
    </ul>
  </div>

  {/* Card 4 */}
  <div
    data-aos="fade-left"
    className="bg-[#feebe8] rounded-2xl p-6 md:p-8 shadow-md border-2 border-gray-100
               text-center space-y-4 flex flex-col items-center cursor-pointer group
               transform transition-all duration-500 ease-out
               hover:-translate-y-4 hover:scale-105 hover:shadow-2xl hover:z-50 relative
               hover:shadow-red-300/60 hover:bg-white hover:border-red-300
               active:scale-95"
  >
    <img
      src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/66837c9c0ec821e0037285df.png"
      alt="Tech Support"
      className="w-20 h-20 object-contain transition-all duration-500
                 group-hover:scale-110 group-hover:-translate-y-2 group-hover:drop-shadow-lg"
    />
    <h3 className="text-lg md:text-xl font-bold text-black">Your VA is...</h3>
    <p className="text-xl font-semibold text-red-500 mb-4">
      Your Tech Support
    </p>
    <p className="text-sm md:text-base text-gray-800">
      Your VA provides essential technical assistance to streamline your operations and enhance your digital presence.
    </p>
    <ul className="text-sm text-gray-700 list-none space-y-2 text-left w-full">
      <li>Website Creation</li>
      <li>Website Maintenance</li>
      <li>Funnel Building</li>
      <li>Online Portal Creation</li>
      <li>Membership Portal creation</li>
    </ul>
  </div>
</div>

      </div>
    </section>
  )
}

export default VATasksSection

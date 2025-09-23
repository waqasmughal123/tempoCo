import { FaFileAlt, FaBullhorn, FaPencilAlt, FaLaptopCode } from 'react-icons/fa'

const VATasksSection = () => {
  return (
    <section className="pt-10 pb-12 md:pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-red-500 mb-4">
          What tasks can a VA do for you?
        </h2>
        <p className="text-lg md:text-xl text-gray-700 mb-12 max-w-4xl mx-auto">
          We're in the business of saving you time, tech headaches, automation frustration and missed revenue from lost leads by training high quality staff to focus on the behind-the-scenes of your business so that you can focus on the strategy.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Card 1: Your Administrative Expert */}
          <div className="bg-[#feebe8] rounded-lg shadow-md p-6 border-t-4 border-red-500 flex flex-col items-center text-center">
            <div className="mb-4 text-6xl text-red-500">
              {/* <FaFileAlt /> */}
              <img
                src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/66837c9c96b75785476b39d3.png"
                alt="Administrative Expert"
                class="w-20 h-20 object-contain mx-auto"
              />

            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Your VA is...</h3>
            <p className="text-xl font-semibold text-red-500 mb-4">Your Administrative Expert</p>
            <p className="text-sm text-gray-600 mb-4">
              Your VA handles all your administrative tasks, assuring your business runs smoothly and efficiently. With expertise in managing day-to-day operations, they free up your time so you can focus on what matters most.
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

          {/* Card 2: Your Marketing Professional */}
          <div className="bg-[#feebe8] rounded-lg shadow-md p-6 border-t-4 border-red-500 flex flex-col items-center text-center">
            <div className="mb-4 text-6xl text-red-500">
              {/* <FaBullhorn /> */}
              <img
                src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/66837c9c8145f86ad0def97a.png"
                alt="Marketing Professional"
                class="w-20 h-20 object-contain mx-auto"
              />

            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Your VA is...</h3>
            <p className="text-xl font-semibold text-red-500 mb-4">Your Marketing Professional</p>
            <p className="text-sm text-gray-600 mb-4">
              Your VA manages your marketing efforts, helping you reach and engage with your target audience effectively. With their marketing expertise, they drive your business growth and enhance your brand presence.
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

          {/* Card 3: Your Content Specialist */}
          <div className="bg-[#feebe8] rounded-lg shadow-md p-6 border-t-4 border-red-500 flex flex-col items-center text-center">
            <div className="mb-4 text-6xl text-red-500">
              {/* <FaPencilAlt /> */}
              <img
                src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/66837c9c61f34be0dadd53a0.png"
                alt="Content Specialist"
                class="w-20 h-20 object-contain mx-auto"
              />

            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Your VA is...</h3>
            <p className="text-xl font-semibold text-red-500 mb-4">Your Content Specialist</p>
            <p className="text-sm text-gray-600 mb-4">
              Your VA creates and manages high-quality content that captures your brand's voice and engages your audience. With their content expertise, they ensure your message is clear, compelling, and consistent across all platforms.
            </p>
            <ul className="text-sm text-gray-700 list-none space-y-2 text-left w-full">
              <li>Graphic Design</li>
              <li>Video editing</li>
              <li>Repurposing content across channels</li>
              <li>Ad creation</li>
              <li>Creating short and long form video and text article</li>
              <li>Write blog post & articles</li>
              <li>Podcast editing</li>
            </ul>
          </div>

          {/* Card 4: Your Tech Support */}
          <div className="bg-[#feebe8] rounded-lg shadow-md p-6 border-t-4 border-red-500 flex flex-col items-center text-center">
            <div className="mb-4 text-6xl text-red-500">
              {/* <FaLaptopCode /> */}
              <img
                src="https://assets.cdn.filesafe.space/LqTUmErkPAvVrppoLz9a/media/66837c9c0ec821e0037285df.png"
                alt="Tech Support"
                class="w-20 h-20 object-contain mx-auto"
              />

            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Your VA is...</h3>
            <p className="text-xl font-semibold text-red-500 mb-4">Your Tech Support</p>
            <p className="text-sm text-gray-600 mb-4">
              Your VA provides essential technical assistance to streamline your operations and enhance your digital presence. With their expertise, they ensure your technology works seamlessly, empowering you to focus on growing your business.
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

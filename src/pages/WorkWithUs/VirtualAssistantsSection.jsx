const VirtualAssistantsSection = () => {
  const virtualAssistants = [
    {
      name: "Erika Jane Estares",
      description: "Erika brings excellent administrative support, and she's also a quick learner when it comes to implementing new processes. Her attention to detail, reliability, and expertise in customer service. Erika's well-rounded experience ensures she can effectively contribute to your team."
    },
    {
      name: "Cherry Mae Carbaquel",
      description: "Cherry is a versatile Virtual Assistant with a background in social work and digital marketing. Skilled in social media, email marketing and building websites, and project management, she is proficient in tools like Microsoft Office and website tools builder, combining technical expertise with strong interpersonal skills to support clients effectively."
    },
    {
      name: "Fely Ibarreta",
      description: "Fely Ibarreta is a versatile Virtual Assistant with a strong background in IT, customer support, and social media management. With a degree in Information Technology, she has experience as a Media Operations Manager, Virtual Assistant, and Technical Support Engineer. Fely excels in campaign setup, data analytics, reporting, and tools like Google Analytics, Canva, and WordPress. Certified in social media management and customer service, she combines technical expertise with creative and organizational skills to deliver effective solutions for clients."
    }
  ]

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-8">
            Some of Our VAs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {virtualAssistants.map((va, index) => (
            <div key={index} className="bg-[#FFD1CA] rounded-3xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-red-600 mb-4">
                <strong>{va.name}</strong>
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {va.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VirtualAssistantsSection

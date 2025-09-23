const IntegrationsSection = () => {
  const integrations = [
    { name: "Microsoft Office 365", logo: "📊" },
    { name: "Google Workspace", logo: "📧" },
    { name: "Slack", logo: "💬" },
    { name: "Trello", logo: "📋" },
    { name: "Asana", logo: "✅" },
    { name: "Salesforce", logo: "☁️" },
    { name: "QuickBooks", logo: "💰" },
    { name: "HubSpot", logo: "🎯" }
  ]

  return (
    <section className="py-20 bg-[#F6F5F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Seamless <strong className="text-[#ea5050]">Integrations</strong>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Connect Tempo Tech with your favorite tools and platforms for a unified 
            workflow experience.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
          {integrations.map((integration, index) => (
            <div key={index} className="bg-[#feebe8] rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-shadow border-2 border-gray-100">
              <div className="text-4xl mb-3">{integration.logo}</div>
              <h3 className="text-sm font-bold text-black">{integration.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default IntegrationsSection

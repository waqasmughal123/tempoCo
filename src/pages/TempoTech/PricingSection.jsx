import Card from '../../components/Card'
import Button from '../../components/Button'

const PricingSection = () => {
  const pricingTiers = [
    {
      name: "Starter",
      price: "$29",
      period: "per month",
      description: "Perfect for small businesses getting started",
      features: [
        "Up to 2 virtual assistants",
        "Basic task management",
        "Standard communication tools",
        "Email support",
        "Basic analytics"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "$79",
      period: "per month",
      description: "Ideal for growing businesses with multiple VAs",
      features: [
        "Up to 5 virtual assistants",
        "Advanced AI features",
        "Full communication suite",
        "Priority support",
        "Advanced analytics",
        "Custom integrations"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "Tailored solutions for large organizations",
      features: [
        "Unlimited virtual assistants",
        "Full AI capabilities",
        "White-label options",
        "Dedicated support",
        "Custom development",
        "API access",
        "On-premise deployment"
      ],
      popular: false
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Simple, Transparent <strong className="text-[#ea5050]">Pricing</strong>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Choose the plan that fits your business needs. All plans include our core 
            features with no hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <div key={index} className={`bg-[#feebe8] rounded-2xl p-8 text-center hover:shadow-lg transition-shadow border-2 flex flex-col h-full ${tier.popular ? 'border-[#ea5050] ring-2 ring-[#ea5050] relative' : 'border-gray-100'}`}>
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#ea5050] text-white px-4 py-2 rounded-full text-sm font-bold">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-black mb-2">{tier.name}</h3>
                <p className="text-gray-800 mb-6">{tier.description}</p>
                <div className="mb-8">
                  <span className="text-4xl font-bold text-[#ea5050]">{tier.price}</span>
                  <span className="text-gray-800 ml-2">{tier.period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <svg className="w-5 h-5 text-[#ea5050] mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-800">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto">
                <a
                  href="#contact"
                  className="w-full inline-block bg-[#ea5050] text-white font-bold py-3 px-6 rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
                >
                  Get Started
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingSection

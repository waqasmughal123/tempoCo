import Card from '../../components/Card'
import Button from '../../components/Button'

const GetSupport = () => {
    const pricingTiers = [
        {
            title: "Full Time",
            price: "From $2,400/ month +gst",
            hours: "40 hours per week",
            schedule: "Full time - 8hrs/ day for 5 days",
            note: "Onboarding fee applies",
            icon: (
                <svg className="w-16 h-16 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    <circle cx="8" cy="8" r="1" fill="currentColor" />
                    <circle cx="12" cy="8" r="1" fill="currentColor" />
                    <circle cx="16" cy="8" r="1" fill="currentColor" />
                </svg>
            ),
            features: [
                "Virtual Assistance Salary",
                "Onboarding, recruitment, training and management Fee",
                "Dedicated Virtual Assistant",
                "3 x Strategy Sessions with company owners in Australia",
                "Assistance in allocating tasks (if needed)",
                "Ongoing Australian support team",
                "Access to templates and resources for best practices with a VA",
                "Free replacement and recruitment protection",
                "Tempo Tech- the all in one tech platform (additional fees apply)"
            ]
        },
        {
            title: "Part Time",
            price: "From $1,500/ month +gst",
            hours: "20 hours per week",
            schedule: "Part time - 4hrs/ day for 5 days",
            note: "Onboarding fee applies",
            icon: (
                <svg className="w-16 h-16 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
            ),
            features: [
                "Virtual Assistance Salary",
                "Onboarding, recruitment, training and management Fee",
                "Dedicated Virtual Assistant",
                "3 x Strategy Sessions with company owners in Australia",
                "Assistance in allocating tasks (if needed)",
                "Ongoing Australian support team",
                "Access to templates and resources for best practices with a VA",
                "Free replacement and recruitment protection",
                "Tempo Tech- the all in one tech platform (additional fees apply)"
            ]
        },
        {
            title: "Corporate Clients",
            price: "Inquire for pricing below",
            hours: "",
            schedule: "",
            note: "",
            icon: (
                <svg className="w-16 h-16 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                </svg>
            ),
            features: [
                "Tier 2 Virtual assistant with 3-5 years corporate experience",
                "Tempo Co management Fee",
                "Dedicated Virtual Assistant",
                "3 x Strategy Sessions with company owners in Australia",
                "Assistance in allocating tasks (if needed)",
                "Ongoing Australian support team",
                "Access to templates and resources for best practices with a VA",
                "VA access to the ever growing",
                "Tempo Co training portal. VIP access to Tempo Tech- the all in one tech platform (additional fees apply)"
            ]
        }
    ]

    const projectServices = [
        "Design and build a course portal",
        "Edit and transcribe videos for a course or membership",
        "Upload videos int your portal",
        "Create and automate email sequences",
        "Set up a client record management system with onboarding emails",
        "Create and design an e-book",
        "Create and design a sales landing page with email automations",
        "Complete personal administration tasks",
        "Move our data from one system to another",
        "Setup and intergrate an online patient booking system",
        "Social media management",
        "Podcast editing",
        "Create and design a landing page with a low ticket offer",
        "Create and design a sales funnel"
    ]

    const nextSteps = [
        {
            step: 1,
            title: "Book a call to see if we could be your solution",
            description: "",
            icon: (
                <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
            )
        },
        {
            step: 2,
            title: "Book in your first Bespoke Strategy Session with our marketing and business development managers to map out your first 90 days",
            description: "",
            icon: (
                <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            )
        },
        {
            step: 3,
            title: "We'll recruit and match you with a VA that has the skills you need in your business",
            description: "",
            icon: (
                <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            )
        },
        {
            step: 4,
            title: "Start winning back time and benefit from our ongoing, on-shore support to maximise your success",
            description: "",
            icon: (
                <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
                </svg>
            )
        }
    ]

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-red-600">
                            Offshore Virtual Assistants Pricing and Packaging
                        </h1>
                    </div>
                </div>
            </section>

            {/* Pricing Tiers */}
            <section className="pt-10 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ]">
                        {pricingTiers.map((tier, index) => (
                            <div key={index} className="bg-[#FFD1CA] rounded-t-3xl rounded-b-3xl p-8 shadow-lg flex flex-col h-full">
                                {/* Header withtitle */}
                                <div className="text-center mb-6">
                                    <h3 className="text-2xl font-bold text-red-600 mb-4">{tier.title}</h3>
                                </div>

                                {/* Pricing and details */}
                                <div className="text-center mb-6">
                                    <div className="text-xl font-bold text-black mb-1">{tier.price}</div>
                                    {tier.hours && <div className="text-lg text-gray-800 mb-1">{tier.hours}</div>}
                                    {tier.schedule && <div className="text-lg text-gray-800 mb-1">{tier.schedule}</div>}
                                    {tier.note && <div className="text-sm text-gray-600">{tier.note}</div>}
                                    <div className="text-center mb-6">
                                        <div className="w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                                            {tier.icon}
                                        </div>
                                    </div>
                                </div>

                                {/* What's Included */}
                                <div className="mb-8 flex-grow">
                                    <h4 className="text-lg font-bold text-gray-900 mb-4">What's Included:</h4>
                                    <ul className="space-y-2">
                                        {tier.features.map((feature, featureIndex) => (
                                            <li key={featureIndex} className="text-gray-800 text-sm">
                                                - {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Button */}
                                <div className="mt-auto">
                                    <a
                                        href="/contact"
                                        className="inline-block w-full bg-orange-400 hover:bg-orange-500 text-white font-bold py-4 px-6 rounded-full text-center"
                                    >
                                        Hire A VA
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Project Work Section */}
            <section className="py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
                            Project Work
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Have a one off project that needs to be completed? Here's some ideas,
                            contact us for a quote.
                        </p>
                    </div>

                    <div className="bg-[#FFD1CA] rounded-3xl p-8">
                        <div className="space-y-3">
                            {projectServices.map((service, index) => (
                                <div key={index} className="flex items-start">
                                    <svg className="w-5 h-5 text-black mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span className="text-gray-700">{service}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Next Steps Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
                            Next Steps
                        </h2>
                    </div>

                    <div className="relative">
                        {/* Vertical line */}
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-orange-300"></div>

                        <div className="space-y-8">
                            {nextSteps.map((step, index) => (
                                <div key={index} className="relative flex items-start">
                                    {/* Circle with icon */}
                                    <div className="relative z-10 w-16 h-16 bg-orange-200 rounded-full flex items-center justify-center mr-6 flex-shrink-0">
                                        {step.icon}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 pt-2">
                                        <h3 className="text-lg font-semibold text-gray-900 leading-relaxed">
                                            {step.title}
                                        </h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="text-center mt-12">
                        <a
                            href="/strategy-call"
                            className="w-1/3 bg-[#F8B87B] hover:bg-[#F8B87B] text-[#55403C] px-8 py-4 text-lg font-bold rounded-full flex items-center justify-center mx-auto"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            Book a call
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default GetSupport

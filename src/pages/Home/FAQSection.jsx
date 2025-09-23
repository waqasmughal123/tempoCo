import { useState } from 'react'

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null) // First FAQ open by default

  const faqs = [
    {
      question: "What does TempoCo do?",
      answer: "TempoCo is a humanistic outsourcing agency that specialises in the offshore recruitment of reliable, dedicated and long-term Virtual Assistant relationships, in the Philippines. TempoCo takes care of the entire outsourcing process from a custom and personalised recruitment process to vetting, onboarding, briefing, business strategy, HR, payroll, professional development, cover and replacement. I know that sounds like a lot but it doesn't stop there, you'll also have an onshore, Australian success manager to support your success and your Virtual assistant will also have access to a team and a team leader for support. This means that all you need to do is tell us what your business needs and your current business tools and we will get to work to find the perfect match, leaving you to do what only you can do."
    },
    {
      question: "What's the TempoCo difference?",
      answer: "We pride ourselves on personalized matching, rigorous vetting, and continuous support to ensure a perfect fit and ongoing success for both clients and VAs. Our Australian-based success managers provide local support, while our VAs have access to team leaders and professional development opportunities."
    },
    {
      question: "How does it work?",
      answer: "Our process is simple: tell us your business needs and current tools, and we handle everything else. From recruitment and vetting to onboarding and ongoing support, we manage the entire outsourcing process so you can focus on growing your business."
    },
    {
      question: "Full-Time vs Part-Time Virtual Assistants?",
      answer: "We offer both full-time and part-time Virtual Assistant options to suit your business needs and budget. Full-time VAs provide dedicated support throughout your business hours, while part-time VAs can handle specific tasks or projects as needed."
    },
    {
      question: "Does the Virtual Assistant work for me or for you?",
      answer: "The Virtual Assistant works directly for you and your business. While we handle recruitment, onboarding, and ongoing support, your VA is your dedicated team member, reporting to you and following your business processes and requirements."
    },
    {
      question: "How do payments work?",
      answer: "We offer transparent, all-inclusive pricing with no hidden fees. You pay one monthly fee that covers your VA's salary, our management services, HR support, and ongoing professional development. No additional payroll, superannuation, or administrative headaches."
    },
    {
      question: "How long does the hiring process take?",
      answer: "Our streamlined hiring process typically takes 2-3 weeks from initial consultation to your VA starting work. This includes recruitment, vetting, matching, and onboarding to ensure you get the perfect fit for your business needs."
    },
    {
      question: "Can I hire more than one Virtual Assistant at a time?",
      answer: "Absolutely! Many of our clients work with multiple Virtual Assistants to handle different aspects of their business. We can help you build a complete virtual team with specialized skills across various areas of your operations."
    },
    {
      question: "What if I'm not happy with my Virtual Assistant?",
      answer: "We stand behind our matching process and offer a satisfaction guarantee. If you're not completely satisfied with your VA, we'll work with you to address any concerns or find a better match at no additional cost."
    },
    {
      question: "Do you have a Referral Program?",
      answer: "Yes, we do! We value our community and offer incentives for referring new clients to TempoCo. Please contact us for more details on our referral program and how you can earn rewards for successful referrals."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="pt-10 pb-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p data-aos ="fade-right" className="text-lg text-[#F8B370] mb-2">STILL NOT SURE?</p>
        <h2 data-aos ="zoom-in"  className="text-4xl font-bold text-[#F63D68] mb-6">Frequently Asked Questions</h2>
        <p data-aos ="fade-left" className="text-gray-700 mb-12">
          If you can't find the information you need, just <a href="#" className="text-blue-700 "> reach out </a> to us , and one of our friendly team members will get back to you within one business day.
        </p>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-[#F8B87B] rounded-lg mb-4">
              <button
                onClick={() => toggleFAQ(index)}
                className="flex justify-between items-center w-full p-4 text-left text-lg font-medium text-gray-800 hover:bg-gray-50 transition-colors duration-200 focus:outline-none"
              >
                <span>{faq.question}</span>
                <svg 
                  className={`w-6 h-6 transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-[999px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="p-4  text-gray-700 bg-[#FEEBE8]">
                  <p className="leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQSection

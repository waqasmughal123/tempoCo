import { Link } from 'react-router-dom'

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-red-600">
              Terms and Conditions
            </h1>
            <div className="w-[300px] h-1 bg-red-600 mx-auto mb-4"></div>
            <p className="text-sm text-gray-600">
              <strong>Effective Date:</strong> 1 January 2025
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <p className="text-gray-700 mb-0">
                This website and its contents are owned by <strong>Tempo Co Pty Ltd</strong> (ACN [Your ACN Number]), 
                trading as "Tempo Co" <strong>(collectively referred to as Tempo Co, we, us, or our)</strong>.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Agreement to Terms and Conditions</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                To the maximum extent permitted by law, these terms and conditions <strong>(Terms and Conditions)</strong> 
                govern the use of this website and our services. Every time you use this website or engage our services, 
                you acknowledge that you have read the Terms and Conditions as they stand at the time and agree to be bound by them.
              </p>
              <p className="text-gray-700 mb-4">
                If any of these Terms and Conditions are illegal or unenforceable at law, they may be severed and the 
                remaining Terms and Conditions will continue in full force and effect.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Our Intellectual Property</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                Unless expressly stated otherwise, we own or are licensed to use all content appearing on this website 
                (including trademarks, logos, designs and copyright material) <strong>(Content)</strong>. You must not use 
                any Content on this website, except with our express written consent or as permitted under applicable 
                Australian and international laws.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Virtual Assistant Services</h2>
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Service Delivery</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>We provide virtual assistant services to small and medium enterprises</li>
                <li>Services are delivered by qualified virtual assistants under our management</li>
                <li>All virtual assistants sign confidentiality agreements to protect your information</li>
                <li>Service scope and deliverables will be defined in separate service agreements</li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-800 mb-2">Client Responsibilities</h3>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Provide accurate and complete information necessary for service delivery</li>
                <li>Respond promptly to requests for clarification or additional information</li>
                <li>Maintain confidentiality of any login credentials or access information provided</li>
                <li>Notify us immediately of any changes that may affect service delivery</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Payment Terms</h2>
            <div className="mb-6">
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>All prices are quoted in Australian Dollars (AUD) unless otherwise specified</li>
                <li>Payment terms will be specified in individual service agreements</li>
                <li>We accept payment by credit card, bank transfer, or other agreed methods</li>
                <li>Late payment may result in service suspension or termination</li>
                <li>Refunds are subject to our refund policy as outlined in service agreements</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Confidentiality and Data Protection</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                We take confidentiality seriously and implement appropriate measures to protect your information:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>All virtual assistants sign comprehensive confidentiality agreements</li>
                <li>We use secure systems and encrypted communications</li>
                <li>Access to your information is limited to authorized personnel only</li>
                <li>We comply with applicable data protection laws and regulations</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Limitation of Liability</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                We provide our services on an "as is" basis. To the maximum extent permitted by law:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>We make no warranties about the accuracy or completeness of our services</li>
                <li>We are not liable for any indirect, incidental, or consequential damages</li>
                <li>Our total liability is limited to the amount paid for the specific service in question</li>
                <li>We are not responsible for third-party actions or external factors beyond our control</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Termination</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                Either party may terminate services with appropriate notice as specified in service agreements:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>We may terminate services for non-payment or breach of terms</li>
                <li>You may terminate services with notice as per your service agreement</li>
                <li>Upon termination, all confidential information must be returned or destroyed</li>
                <li>Outstanding payments remain due and payable</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Force Majeure</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                We are not liable for any failure to perform our obligations due to circumstances beyond our reasonable 
                control, including but not limited to natural disasters, government actions, internet outages, or other 
                force majeure events.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Dispute Resolution</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                Any disputes arising from these terms or our services will be resolved through:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Good faith negotiations between the parties</li>
                <li>Mediation if negotiations fail</li>
                <li>Arbitration or court proceedings as a last resort</li>
                <li>All proceedings will be conducted in Australia under Australian law</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Changes to Terms</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                We may update these Terms and Conditions from time to time. We will notify you of any material changes 
                by posting the updated terms on our website and updating the effective date. Your continued use of our 
                services after such changes constitutes acceptance of the updated terms.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Governing Law</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                These Terms and Conditions are governed by the laws of Australia. Any legal proceedings will be conducted 
                in the courts of Australia, and you consent to the jurisdiction of such courts.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Contact Information</h2>
            <div className="mb-8">
              <p className="text-gray-700 mb-4">
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Email:</strong> legal@tempoco.com.au</p>
                <p className="text-gray-700 mb-2"><strong>Phone:</strong> +61 (0) 123 456 789</p>
                <p className="text-gray-700 mb-0"><strong>Address:</strong> Tempo Co Pty Ltd, Australia</p>
              </div>
            </div>

            <div className="border-t pt-6">
              <p className="text-sm text-gray-500 text-center">
                These Terms and Conditions were last updated on 1 January 2025.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Home */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link
            to="/"
            className="inline-block bg-red-600 text-white font-bold px-8 py-3 rounded-full hover:bg-red-700 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </div>
  )
}

export default TermsAndConditions

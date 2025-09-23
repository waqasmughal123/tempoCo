import { Link } from 'react-router-dom'

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-red-600">
              Privacy Policy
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
                <strong>Tempo Co Pty Ltd</strong> ("we," "our," "us") is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you 
                use our virtual assistant services and visit our website. By using our services, you agree to the 
                terms of this Privacy Policy.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Personal Information</h3>
              <p className="text-gray-700 mb-4">
                We may collect personal information such as:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Name, email address, phone number, and other contact details</li>
                <li>Business information including company name, industry, and business needs</li>
                <li>Payment information for billing purposes</li>
                <li>Communication preferences and marketing consent</li>
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Usage Data</h3>
              <p className="text-gray-700 mb-4">
                We may collect information about how you interact with our services, including:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Website usage patterns and analytics</li>
                <li>Email open rates and click-through rates</li>
                <li>Service usage statistics and performance metrics</li>
                <li>Device information and IP addresses</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">We use your information to:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li><strong>Provide Services:</strong> Deliver virtual assistant services and support</li>
                <li><strong>Communicate:</strong> Send service updates, notifications, and respond to inquiries</li>
                <li><strong>Improve Services:</strong> Analyze usage patterns to enhance our offerings</li>
                <li><strong>Marketing:</strong> Send relevant information about our services (with your consent)</li>
                <li><strong>Legal Compliance:</strong> Meet regulatory requirements and protect our rights</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Sharing Your Information</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                We do not sell, trade, or otherwise transfer your personal information to outside parties except:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li><strong>Service Providers:</strong> Trusted third parties who assist in operating our business</li>
                <li><strong>Virtual Assistants:</strong> Qualified VAs who will work on your projects (with confidentiality agreements)</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Data Security</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                We implement reasonable security measures to protect your personal information from unauthorized access, 
                use, or disclosure. However, no internet transmission is ever fully secure, and we cannot guarantee 
                absolute security.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Your Rights and Choices</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">You have the right to:</p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li><strong>Access:</strong> Request copies of your personal information</li>
                <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                <li><strong>Deletion:</strong> Request deletion of your personal information</li>
                <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
                <li><strong>Portability:</strong> Request transfer of your data to another service</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Cookies and Tracking</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                We use cookies and similar technologies to enhance your experience, analyze usage patterns, 
                and improve our services. You can control cookie settings through your browser preferences.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. International Data Transfers</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                Your information may be transferred to and processed in countries other than your own. 
                We ensure appropriate safeguards are in place to protect your data during such transfers.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Children's Privacy</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                Our services are not intended for children under 16. We do not knowingly collect personal 
                information from children under 16. If we become aware of such collection, we will take 
                steps to delete the information.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Changes to This Privacy Policy</h2>
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                We may update this Privacy Policy from time to time. We will notify you of any changes by 
                posting the new Privacy Policy on our website and updating the effective date. Your continued 
                use of our services after such changes constitutes acceptance of the updated policy.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact Us</h2>
            <div className="mb-8">
              <p className="text-gray-700 mb-4">
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Email:</strong> privacy@tempoco.com.au</p>
                <p className="text-gray-700 mb-2"><strong>Phone:</strong> +61 (0) 123 456 789</p>
                <p className="text-gray-700 mb-0"><strong>Address:</strong> Tempo Co Pty Ltd, Australia</p>
              </div>
            </div>

            <div className="border-t pt-6">
              <p className="text-sm text-gray-500 text-center">
                This Privacy Policy was last updated on 1 January 2025.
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

export default PrivacyPolicy

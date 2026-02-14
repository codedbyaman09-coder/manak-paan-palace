import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream-white">
        {/* Hero Section */}
        <section className="bg-royal-green text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
              Privacy Policy
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Your privacy is important to us. Learn how we collect, use, and protect your personal information.
            </p>
          </div>
        </section>

        {/* Privacy Policy Content */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-8">
                  <strong>Last updated:</strong> January 24, 2026
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">1. Information We Collect</h2>
                <p className="text-gray-700 mb-6">
                  We collect information you provide directly to us, such as when you create an account, make a purchase, 
                  or contact us for support. This may include:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>Name, email address, and phone number</li>
                  <li>Delivery address and payment information</li>
                  <li>Order history and preferences</li>
                  <li>Communications with our customer service team</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">2. How We Use Your Information</h2>
                <p className="text-gray-700 mb-6">
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>Process and fulfill your orders</li>
                  <li>Communicate with you about your orders and account</li>
                  <li>Provide customer support and respond to your inquiries</li>
                  <li>Send you promotional offers and updates (with your consent)</li>
                  <li>Improve our products and services</li>
                  <li>Comply with legal obligations</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">3. Information Sharing</h2>
                <p className="text-gray-700 mb-6">
                  We do not sell, trade, or otherwise transfer your personal information to third parties except:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>To trusted service providers who assist us in operating our website and conducting business</li>
                  <li>To comply with legal requirements or protect our rights</li>
                  <li>With your explicit consent</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">4. Data Security</h2>
                <p className="text-gray-700 mb-6">
                  We implement appropriate security measures to protect your personal information against unauthorized 
                  access, alteration, disclosure, or destruction. This includes:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>Encryption of sensitive data during transmission</li>
                  <li>Secure storage of personal information</li>
                  <li>Regular security assessments and updates</li>
                  <li>Limited access to personal information on a need-to-know basis</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">5. Cookies and Tracking</h2>
                <p className="text-gray-700 mb-6">
                  We use cookies and similar tracking technologies to enhance your browsing experience. These help us:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>Remember your preferences and login information</li>
                  <li>Analyze website traffic and usage patterns</li>
                  <li>Provide personalized content and recommendations</li>
                  <li>Improve our website functionality</li>
                </ul>
                <p className="text-gray-700 mb-6">
                  You can control cookie settings through your browser preferences.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">6. Your Rights</h2>
                <p className="text-gray-700 mb-6">
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>Access and update your personal information</li>
                  <li>Request deletion of your personal data</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Request a copy of your personal data</li>
                  <li>Lodge a complaint with relevant authorities</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">7. Third-Party Services</h2>
                <p className="text-gray-700 mb-6">
                  Our website may contain links to third-party websites or services. We are not responsible for the 
                  privacy practices of these external sites. We encourage you to review their privacy policies.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">8. Children's Privacy</h2>
                <p className="text-gray-700 mb-6">
                  Our services are not intended for children under 13 years of age. We do not knowingly collect 
                  personal information from children under 13. If we become aware of such collection, we will 
                  delete the information immediately.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">9. Changes to This Policy</h2>
                <p className="text-gray-700 mb-6">
                  We may update this privacy policy from time to time. We will notify you of any changes by posting 
                  the new policy on this page and updating the "Last updated" date. Your continued use of our services 
                  after any changes constitutes acceptance of the updated policy.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">10. Contact Us</h2>
                <p className="text-gray-700 mb-6">
                  If you have any questions about this privacy policy or our data practices, please contact us:
                </p>
                <div className="bg-cream-white p-6 rounded-lg">
                  <p className="text-gray-700 mb-2"><strong>Email:</strong> privacy@manakpaanpalace.com</p>
                  <p className="text-gray-700 mb-2"><strong>Phone:</strong> +91 98765 43210</p>
                  <p className="text-gray-700 mb-2"><strong>Address:</strong> 123 Paan Street, Old Delhi, New Delhi - 110006</p>
                </div>

                <div className="mt-12 p-6 bg-royal-green text-white rounded-lg">
                  <h3 className="text-xl font-semibold mb-2">Your Privacy Matters</h3>
                  <p>
                    At Manak Paan Palace, we are committed to protecting your privacy and ensuring the security 
                    of your personal information. If you have any concerns or questions, please don't hesitate 
                    to reach out to us.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
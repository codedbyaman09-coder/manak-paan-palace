import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream-white">
        {/* Hero Section */}
        <section className="bg-royal-green text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
              Terms & Conditions
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Please read these terms and conditions carefully before using our services.
            </p>
          </div>
        </section>

        {/* Terms Content */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-8">
                  <strong>Last updated:</strong> January 24, 2026
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">1. Acceptance of Terms</h2>
                <p className="text-gray-700 mb-6">
                  By accessing and using the Manak Paan Palace website and services, you accept and agree to be bound 
                  by the terms and provision of this agreement. If you do not agree to abide by the above, please do 
                  not use this service.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">2. Use License</h2>
                <p className="text-gray-700 mb-6">
                  Permission is granted to temporarily download one copy of the materials on Manak Paan Palace's 
                  website for personal, non-commercial transitory viewing only. This is the grant of a license, 
                  not a transfer of title, and under this license you may not:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose or for any public display</li>
                  <li>Attempt to reverse engineer any software contained on the website</li>
                  <li>Remove any copyright or other proprietary notations from the materials</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">3. Product Information</h2>
                <p className="text-gray-700 mb-6">
                  We strive to provide accurate product information, including descriptions, prices, and availability. 
                  However, we do not warrant that product descriptions or other content is accurate, complete, reliable, 
                  current, or error-free.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">4. Orders and Payment</h2>
                <p className="text-gray-700 mb-6">
                  By placing an order, you agree to the following terms:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>All orders are subject to acceptance and availability</li>
                  <li>We reserve the right to refuse or cancel any order</li>
                  <li>Payment must be made at the time of order placement</li>
                  <li>Prices are subject to change without notice</li>
                  <li>All prices include applicable taxes unless otherwise stated</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">5. Delivery Policy</h2>
                <p className="text-gray-700 mb-6">
                  Our delivery terms include:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>Delivery times are estimates and not guaranteed</li>
                  <li>We deliver within our specified service areas only</li>
                  <li>Delivery charges may apply based on location and order value</li>
                  <li>You must be available to receive the delivery at the specified address</li>
                  <li>Risk of loss passes to you upon delivery</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">6. Cancellation and Refund Policy</h2>
                <p className="text-gray-700 mb-6">
                  Cancellation and refund terms:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>Orders can be cancelled within 5 minutes of placement</li>
                  <li>Refunds will be processed within 5-7 business days</li>
                  <li>Fresh food items cannot be returned once delivered</li>
                  <li>In case of quality issues, please contact us within 2 hours of delivery</li>
                  <li>Refunds will be made to the original payment method</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">7. User Account</h2>
                <p className="text-gray-700 mb-6">
                  When you create an account with us, you must provide information that is accurate, complete, and current. 
                  You are responsible for safeguarding the password and for all activities that occur under your account.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">8. Prohibited Uses</h2>
                <p className="text-gray-700 mb-6">
                  You may not use our service:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
                  <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                  <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                  <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                  <li>To submit false or misleading information</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">9. Disclaimer</h2>
                <p className="text-gray-700 mb-6">
                  The materials on Manak Paan Palace's website are provided on an 'as is' basis. Manak Paan Palace 
                  makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties 
                  including without limitation, implied warranties or conditions of merchantability, fitness for a 
                  particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">10. Limitations</h2>
                <p className="text-gray-700 mb-6">
                  In no event shall Manak Paan Palace or its suppliers be liable for any damages (including, without 
                  limitation, damages for loss of data or profit, or due to business interruption) arising out of the 
                  use or inability to use the materials on Manak Paan Palace's website, even if Manak Paan Palace or 
                  its authorized representative has been notified orally or in writing of the possibility of such damage.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">11. Accuracy of Materials</h2>
                <p className="text-gray-700 mb-6">
                  The materials appearing on Manak Paan Palace's website could include technical, typographical, or 
                  photographic errors. Manak Paan Palace does not warrant that any of the materials on its website 
                  are accurate, complete, or current.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">12. Links</h2>
                <p className="text-gray-700 mb-6">
                  Manak Paan Palace has not reviewed all of the sites linked to our website and is not responsible 
                  for the contents of any such linked site. The inclusion of any link does not imply endorsement by 
                  Manak Paan Palace of the site. Use of any such linked website is at the user's own risk.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">13. Modifications</h2>
                <p className="text-gray-700 mb-6">
                  Manak Paan Palace may revise these terms of service for its website at any time without notice. 
                  By using this website, you are agreeing to be bound by the then current version of these terms of service.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">14. Governing Law</h2>
                <p className="text-gray-700 mb-6">
                  These terms and conditions are governed by and construed in accordance with the laws of India and 
                  you irrevocably submit to the exclusive jurisdiction of the courts in New Delhi, India.
                </p>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">15. Contact Information</h2>
                <p className="text-gray-700 mb-6">
                  If you have any questions about these Terms and Conditions, please contact us:
                </p>
                <div className="bg-cream-white p-6 rounded-lg">
                  <p className="text-gray-700 mb-2"><strong>Email:</strong> legal@manakpaanpalace.com</p>
                  <p className="text-gray-700 mb-2"><strong>Phone:</strong> +91 98765 43210</p>
                  <p className="text-gray-700 mb-2"><strong>Address:</strong> 123 Paan Street, Old Delhi, New Delhi - 110006</p>
                </div>

                <div className="mt-12 p-6 bg-royal-green text-white rounded-lg">
                  <h3 className="text-xl font-semibold mb-2">Agreement</h3>
                  <p>
                    By using our website and services, you acknowledge that you have read, understood, and agree 
                    to be bound by these Terms and Conditions.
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
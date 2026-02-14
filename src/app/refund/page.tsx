import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function RefundPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream-white">
        {/* Hero Section */}
        <section className="bg-royal-green text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
              Refund Policy
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              We want you to be completely satisfied with your order. Learn about our refund and return policy.
            </p>
          </div>
        </section>

        {/* Refund Policy Content */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-8">
                  <strong>Last updated:</strong> January 24, 2026
                </p>

                <div className="bg-green-50 border-l-4 border-green-400 p-6 mb-8">
                  <h3 className="text-lg font-semibold text-green-800 mb-2">Our Commitment</h3>
                  <p className="text-green-700">
                    At Manak Paan Palace, customer satisfaction is our top priority. We strive to provide the highest 
                    quality paan and exceptional service. If you're not completely satisfied, we're here to help.
                  </p>
                </div>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">1. Refund Eligibility</h2>
                <p className="text-gray-700 mb-6">
                  You may be eligible for a refund under the following circumstances:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>Order cancelled within 5 minutes of placement</li>
                  <li>Quality issues reported within 2 hours of delivery</li>
                  <li>Wrong items delivered</li>
                  <li>Order not delivered within the promised time frame</li>
                  <li>Damaged or spoiled items upon delivery</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">2. Non-Refundable Items</h2>
                <p className="text-gray-700 mb-6">
                  Due to the nature of our fresh food products, the following items are not eligible for refund:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>Items consumed or partially consumed</li>
                  <li>Orders cancelled after preparation has begun (more than 5 minutes after placement)</li>
                  <li>Custom or special orders (unless there's a quality issue)</li>
                  <li>Items damaged due to customer negligence</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">3. Refund Process</h2>
                <p className="text-gray-700 mb-6">
                  To request a refund, please follow these steps:
                </p>
                <div className="bg-cream-white p-6 rounded-lg mb-6">
                  <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                    <li>Contact our customer service team immediately</li>
                    <li>Provide your order number and reason for refund</li>
                    <li>If applicable, provide photos of the issue</li>
                    <li>Our team will review your request within 24 hours</li>
                    <li>Once approved, refund will be processed within 5-7 business days</li>
                  </ol>
                </div>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">4. Refund Methods</h2>
                <p className="text-gray-700 mb-6">
                  Refunds will be processed using the same payment method used for the original purchase:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li><strong>Credit/Debit Card:</strong> 5-7 business days</li>
                  <li><strong>Digital Wallets:</strong> 3-5 business days</li>
                  <li><strong>Net Banking:</strong> 5-7 business days</li>
                  <li><strong>Cash on Delivery:</strong> Bank transfer within 7-10 business days</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">5. Partial Refunds</h2>
                <p className="text-gray-700 mb-6">
                  In some cases, partial refunds may be granted:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>When only some items in a multi-item order have issues</li>
                  <li>For minor quality issues that don't affect the overall product</li>
                  <li>When delivery is delayed but the order is still acceptable</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">6. Quality Guarantee</h2>
                <div className="bg-royal-green text-white p-6 rounded-lg mb-6">
                  <h3 className="text-xl font-semibold mb-2">Fresh Quality Promise</h3>
                  <p className="mb-4">
                    We guarantee that all our paan products are made fresh with premium ingredients. If you receive 
                    any item that doesn't meet our quality standards, we will:
                  </p>
                  <ul className="list-disc pl-6 space-y-1">
                    <li>Provide a full refund</li>
                    <li>Replace the item at no extra cost</li>
                    <li>Offer store credit for future orders</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">7. Delivery Issues</h2>
                <p className="text-gray-700 mb-6">
                  If there are issues with delivery:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li><strong>Late Delivery:</strong> Partial refund or discount on next order</li>
                  <li><strong>Wrong Address:</strong> Customer responsible unless our error</li>
                  <li><strong>Undelivered Orders:</strong> Full refund processed immediately</li>
                  <li><strong>Damaged During Delivery:</strong> Full refund or replacement</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">8. Contact for Refunds</h2>
                <p className="text-gray-700 mb-6">
                  To request a refund or report an issue, contact us immediately:
                </p>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-cream-white p-6 rounded-lg">
                    <h3 className="font-semibold text-royal-green mb-3">Phone Support</h3>
                    <p className="text-gray-700 mb-2">Call us for immediate assistance</p>
                    <a href="tel:+919876543210" className="text-gold-premium font-semibold hover:underline">
                      +91 98765 43210
                    </a>
                    <p className="text-sm text-gray-600 mt-2">Available: 10 AM - 10 PM</p>
                  </div>
                  
                  <div className="bg-cream-white p-6 rounded-lg">
                    <h3 className="font-semibold text-royal-green mb-3">WhatsApp Support</h3>
                    <p className="text-gray-700 mb-2">Quick support via WhatsApp</p>
                    <a 
                      href="https://wa.me/919876543210" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gold-premium font-semibold hover:underline"
                    >
                      Chat with us
                    </a>
                    <p className="text-sm text-gray-600 mt-2">Response within 30 minutes</p>
                  </div>
                </div>

                <div className="bg-cream-white p-6 rounded-lg mb-6">
                  <h3 className="font-semibold text-royal-green mb-3">Email Support</h3>
                  <p className="text-gray-700 mb-2">Send detailed refund requests to:</p>
                  <a href="mailto:refunds@manakpaanpalace.com" className="text-gold-premium font-semibold hover:underline">
                    refunds@manakpaanpalace.com
                  </a>
                  <p className="text-sm text-gray-600 mt-2">Response within 24 hours</p>
                </div>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">9. Store Credit Option</h2>
                <p className="text-gray-700 mb-6">
                  Instead of a refund, you may choose to receive store credit which offers additional benefits:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>10% bonus credit on the refund amount</li>
                  <li>No expiration date on store credit</li>
                  <li>Can be used for any future orders</li>
                  <li>Transferable to family members</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">10. Dispute Resolution</h2>
                <p className="text-gray-700 mb-6">
                  If you're not satisfied with our refund decision:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>Request to speak with a manager</li>
                  <li>Escalate to our customer relations team</li>
                  <li>We'll review your case within 48 hours</li>
                  <li>Final decision will be communicated via email</li>
                </ul>

                <div className="mt-12 p-6 bg-green-50 border border-green-200 rounded-lg">
                  <h3 className="text-xl font-semibold text-green-800 mb-2">Customer Satisfaction Guarantee</h3>
                  <p className="text-green-700">
                    We stand behind the quality of our products and services. If you're not completely satisfied 
                    with your order, we'll work with you to make it right. Your happiness is our success!
                  </p>
                </div>

                <div className="mt-8 text-center">
                  <p className="text-gray-600 mb-4">
                    Have questions about our refund policy?
                  </p>
                  <a
                    href="/contact"
                    className="inline-block bg-royal-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                  >
                    Contact Us
                  </a>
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
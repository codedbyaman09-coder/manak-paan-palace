import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ShippingPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream-white">
        {/* Hero Section */}
        <section className="bg-royal-green text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
              Shipping & Delivery
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Fast, reliable delivery of fresh paan right to your doorstep. Learn about our delivery options and policies.
            </p>
          </div>
        </section>

        {/* Shipping Policy Content */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
              <div className="prose prose-lg max-w-none">
                <div className="bg-green-50 border-l-4 border-green-400 p-6 mb-8">
                  <h3 className="text-lg font-semibold text-green-800 mb-2">Fresh Delivery Promise</h3>
                  <p className="text-green-700">
                    We deliver fresh, handcrafted paan within 45 minutes of your order. Our delivery team ensures 
                    your paan reaches you in perfect condition, maintaining the authentic taste and quality.
                  </p>
                </div>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">1. Delivery Areas</h2>
                <p className="text-gray-700 mb-6">
                  We currently deliver to the following areas:
                </p>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-cream-white p-6 rounded-lg">
                    <h3 className="font-semibold text-royal-green mb-3">Primary Delivery Zone</h3>
                    <ul className="list-disc pl-6 text-gray-700 space-y-1">
                      <li>Old Delhi</li>
                      <li>Central Delhi</li>
                      <li>Karol Bagh</li>
                      <li>Paharganj</li>
                      <li>Chandni Chowk</li>
                    </ul>
                    <p className="text-sm text-green-600 mt-2">✓ Free delivery on orders above ₹300</p>
                  </div>
                  
                  <div className="bg-cream-white p-6 rounded-lg">
                    <h3 className="font-semibold text-royal-green mb-3">Extended Delivery Zone</h3>
                    <ul className="list-disc pl-6 text-gray-700 space-y-1">
                      <li>Connaught Place</li>
                      <li>India Gate</li>
                      <li>Lajpat Nagar</li>
                      <li>South Extension</li>
                      <li>Khan Market</li>
                    </ul>
                    <p className="text-sm text-blue-600 mt-2">₹50 delivery charge applies</p>
                  </div>
                </div>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">2. Delivery Times</h2>
                <div className="bg-royal-green text-white p-6 rounded-lg mb-6">
                  <h3 className="text-xl font-semibold mb-4">Standard Delivery</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Primary Zone</h4>
                      <p className="text-sm opacity-90">30-45 minutes</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Extended Zone</h4>
                      <p className="text-sm opacity-90">45-60 minutes</p>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-cream-white p-6 rounded-lg">
                    <h3 className="font-semibold text-royal-green mb-3">Express Delivery</h3>
                    <p className="text-gray-700 mb-2">Get your order in 20-30 minutes</p>
                    <p className="text-sm text-gray-600">Additional ₹30 charge</p>
                    <p className="text-sm text-gray-600">Available 11 AM - 8 PM</p>
                  </div>
                  
                  <div className="bg-cream-white p-6 rounded-lg">
                    <h3 className="font-semibold text-royal-green mb-3">Scheduled Delivery</h3>
                    <p className="text-gray-700 mb-2">Choose your preferred time slot</p>
                    <p className="text-sm text-gray-600">No additional charge</p>
                    <p className="text-sm text-gray-600">Book up to 24 hours in advance</p>
                  </div>
                </div>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">3. Delivery Charges</h2>
                <div className="overflow-x-auto mb-6">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-royal-green text-white">
                        <th className="border border-gray-300 p-3 text-left">Order Value</th>
                        <th className="border border-gray-300 p-3 text-left">Primary Zone</th>
                        <th className="border border-gray-300 p-3 text-left">Extended Zone</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 p-3">Below ₹200</td>
                        <td className="border border-gray-300 p-3">₹40</td>
                        <td className="border border-gray-300 p-3">₹70</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 p-3">₹200 - ₹299</td>
                        <td className="border border-gray-300 p-3">₹25</td>
                        <td className="border border-gray-300 p-3">₹50</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 p-3">₹300 & above</td>
                        <td className="border border-gray-300 p-3 text-green-600 font-semibold">FREE</td>
                        <td className="border border-gray-300 p-3">₹30</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 p-3">₹500 & above</td>
                        <td className="border border-gray-300 p-3 text-green-600 font-semibold">FREE</td>
                        <td className="border border-gray-300 p-3 text-green-600 font-semibold">FREE</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">4. Operating Hours</h2>
                <div className="bg-cream-white p-6 rounded-lg mb-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-royal-green mb-3">Regular Days</h3>
                      <p className="text-gray-700 mb-1"><strong>Monday - Saturday:</strong></p>
                      <p className="text-gray-700 mb-3">10:00 AM - 10:00 PM</p>
                      <p className="text-gray-700 mb-1"><strong>Sunday:</strong></p>
                      <p className="text-gray-700">11:00 AM - 9:00 PM</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-royal-green mb-3">Festival Hours</h3>
                      <p className="text-gray-700 mb-1"><strong>Major Festivals:</strong></p>
                      <p className="text-gray-700 mb-3">12:00 PM - 8:00 PM</p>
                      <p className="text-gray-700 mb-1"><strong>National Holidays:</strong></p>
                      <p className="text-gray-700">Limited delivery</p>
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">5. Order Tracking</h2>
                <p className="text-gray-700 mb-6">
                  Stay updated with real-time order tracking:
                </p>
                <div className="grid md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-cream-white rounded-lg">
                    <div className="w-12 h-12 bg-royal-green rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-white font-bold">1</span>
                    </div>
                    <h4 className="font-semibold text-royal-green mb-1">Order Placed</h4>
                    <p className="text-sm text-gray-600">Confirmation sent</p>
                  </div>
                  <div className="text-center p-4 bg-cream-white rounded-lg">
                    <div className="w-12 h-12 bg-royal-green rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-white font-bold">2</span>
                    </div>
                    <h4 className="font-semibold text-royal-green mb-1">Preparing</h4>
                    <p className="text-sm text-gray-600">Fresh paan being made</p>
                  </div>
                  <div className="text-center p-4 bg-cream-white rounded-lg">
                    <div className="w-12 h-12 bg-royal-green rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-white font-bold">3</span>
                    </div>
                    <h4 className="font-semibold text-royal-green mb-1">Out for Delivery</h4>
                    <p className="text-sm text-gray-600">On the way to you</p>
                  </div>
                  <div className="text-center p-4 bg-cream-white rounded-lg">
                    <div className="w-12 h-12 bg-royal-green rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-white font-bold">4</span>
                    </div>
                    <h4 className="font-semibold text-royal-green mb-1">Delivered</h4>
                    <p className="text-sm text-gray-600">Enjoy your paan!</p>
                  </div>
                </div>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">6. Delivery Guidelines</h2>
                <p className="text-gray-700 mb-6">
                  To ensure smooth delivery, please note:
                </p>
                <ul className="list-disc pl-6 mb-6 text-gray-700">
                  <li>Provide accurate address with landmark</li>
                  <li>Keep your phone accessible for delivery updates</li>
                  <li>Be available at the delivery address</li>
                  <li>Have exact change ready for COD orders</li>
                  <li>Check your order upon delivery</li>
                </ul>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">7. Special Delivery Services</h2>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-gold-premium bg-opacity-10 p-6 rounded-lg border border-gold-premium">
                    <h3 className="font-semibold text-royal-green mb-3">Bulk Orders</h3>
                    <p className="text-gray-700 mb-2">Orders of 20+ items</p>
                    <ul className="list-disc pl-6 text-gray-700 text-sm space-y-1">
                      <li>Free delivery anywhere in Delhi</li>
                      <li>Dedicated delivery executive</li>
                      <li>Advance booking required</li>
                      <li>Special packaging included</li>
                    </ul>
                  </div>
                  
                  <div className="bg-royal-green bg-opacity-10 p-6 rounded-lg border border-royal-green">
                    <h3 className="font-semibold text-royal-green mb-3">Corporate Delivery</h3>
                    <p className="text-gray-700 mb-2">Office and event catering</p>
                    <ul className="list-disc pl-6 text-gray-700 text-sm space-y-1">
                      <li>Scheduled delivery slots</li>
                      <li>Professional presentation</li>
                      <li>Invoice and GST billing</li>
                      <li>Dedicated account manager</li>
                    </ul>
                  </div>
                </div>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">8. Delivery Issues</h2>
                <p className="text-gray-700 mb-6">
                  If you face any delivery issues:
                </p>
                <div className="bg-red-50 border border-red-200 p-6 rounded-lg mb-6">
                  <h3 className="font-semibold text-red-800 mb-3">Common Issues & Solutions</h3>
                  <ul className="list-disc pl-6 text-red-700 space-y-2">
                    <li><strong>Delayed Delivery:</strong> Call us immediately for updates</li>
                    <li><strong>Wrong Address:</strong> Additional charges may apply for re-delivery</li>
                    <li><strong>Quality Issues:</strong> Report within 2 hours for replacement</li>
                    <li><strong>Missing Items:</strong> We'll deliver missing items free of charge</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-playfair font-bold text-royal-green mb-4">9. Contact Delivery Support</h2>
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center p-6 bg-cream-white rounded-lg">
                    <div className="w-12 h-12 bg-royal-green rounded-full flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <h3 className="font-semibold text-royal-green mb-2">Call Support</h3>
                    <a href="tel:+919876543210" className="text-gold-premium font-semibold hover:underline">
                      +91 98765 43210
                    </a>
                    <p className="text-sm text-gray-600 mt-1">24/7 delivery support</p>
                  </div>
                  
                  <div className="text-center p-6 bg-cream-white rounded-lg">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                      </svg>
                    </div>
                    <h3 className="font-semibold text-royal-green mb-2">WhatsApp</h3>
                    <a 
                      href="https://wa.me/919876543210" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gold-premium font-semibold hover:underline"
                    >
                      Chat with us
                    </a>
                    <p className="text-sm text-gray-600 mt-1">Quick delivery updates</p>
                  </div>
                  
                  <div className="text-center p-6 bg-cream-white rounded-lg">
                    <div className="w-12 h-12 bg-royal-green rounded-full flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h3 className="font-semibold text-royal-green mb-2">Email</h3>
                    <a href="mailto:delivery@manakpaanpalace.com" className="text-gold-premium font-semibold hover:underline">
                      delivery@manakpaanpalace.com
                    </a>
                    <p className="text-sm text-gray-600 mt-1">Delivery inquiries</p>
                  </div>
                </div>

                <div className="mt-12 p-6 bg-royal-green text-white rounded-lg">
                  <h3 className="text-xl font-semibold mb-2">Fast & Fresh Delivery</h3>
                  <p>
                    We're committed to delivering the freshest paan to your doorstep quickly and safely. 
                    Our experienced delivery team ensures your order arrives in perfect condition, maintaining 
                    the authentic taste and quality you expect from Manak Paan Palace.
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
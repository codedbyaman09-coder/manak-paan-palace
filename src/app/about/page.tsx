import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream-white">
        {/* Hero Section */}
        <section className="bg-royal-green text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
              About Manak Paan Palace
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Discover the story behind India's most trusted premium paan brand
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-playfair font-bold text-royal-green mb-6">
                  Our Story
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Manak Paan Palace was founded with a vision to preserve and celebrate the centuries-old tradition of paan making. Starting from a small shop, we've grown into India's most trusted premium paan brand.
                </p>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Every paan we craft is a masterpiece, made with the finest ingredients sourced from across India. Our expert craftsmen dedicate themselves to maintaining the authentic taste and quality that our customers have come to love.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Today, we serve millions of paan lovers across the country, delivering premium quality and authentic taste directly to your doorstep.
                </p>
              </div>
              <div className="bg-gold-premium rounded-lg p-8 text-white">
                <div className="text-5xl font-bold mb-4">20+</div>
                <p className="text-lg mb-6">Years of Excellence in Paan Making</p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">✓</span>
                    <span>Premium Quality Ingredients</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">✓</span>
                    <span>Expert Craftsmen</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">✓</span>
                    <span>Authentic Taste</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">✓</span>
                    <span>Fast Delivery</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Values Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-playfair font-bold text-royal-green mb-12 text-center">
                Our Core Values
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-md text-center">
                  <div className="text-5xl mb-4">🎯</div>
                  <h3 className="text-xl font-bold text-royal-green mb-3">Quality</h3>
                  <p className="text-gray-600">
                    We never compromise on the quality of our ingredients and craftsmanship. Every paan is made with precision and care.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-md text-center">
                  <div className="text-5xl mb-4">🌿</div>
                  <h3 className="text-xl font-bold text-royal-green mb-3">Tradition</h3>
                  <p className="text-gray-600">
                    We honor the centuries-old paan-making traditions while embracing modern convenience through online delivery.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-md text-center">
                  <div className="text-5xl mb-4">❤️</div>
                  <h3 className="text-xl font-bold text-royal-green mb-3">Customer First</h3>
                  <p className="text-gray-600">
                    Your satisfaction is our priority. We listen to feedback and continuously improve our products and services.
                  </p>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <section className="bg-royal-green text-white rounded-lg p-12 text-center">
              <h2 className="text-3xl font-playfair font-bold mb-8">
                Why Choose Manak Paan Palace?
              </h2>
              <div className="grid md:grid-cols-4 gap-6">
                <div>
                  <div className="text-4xl mb-3">👨‍🍳</div>
                  <h3 className="font-bold mb-2">Expert Makers</h3>
                  <p className="text-sm opacity-90">
                    Trained craftsmen with 20+ years of experience
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-3">🌱</div>
                  <h3 className="font-bold mb-2">Fresh Ingredients</h3>
                  <p className="text-sm opacity-90">
                    Sourced daily from trusted suppliers
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-3">🚚</div>
                  <h3 className="font-bold mb-2">Fast Delivery</h3>
                  <p className="text-sm opacity-90">
                    Same-day delivery in select areas
                  </p>
                </div>
                <div>
                  <div className="text-4xl mb-3">⭐</div>
                  <h3 className="font-bold mb-2">Customer Loved</h3>
                  <p className="text-sm opacity-90">
                    4.9/5 ratings from 10,000+ happy customers
                  </p>
                </div>
              </div>
            </section>
          </div>
        </section>

        <WhatsAppFloat />
      </main>
      <Footer />
    </>
  );
}
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GalleryImage from '@/components/GalleryImage';
import ProcessImage from '@/components/ProcessImage';

const galleryImages = [
  {
    id: 1,
    src: '/images/gallery/banarasi-paan.jpg',
    alt: 'Banarasi Meetha Paan',
    title: 'Banarasi Meetha Paan',
    description: 'Traditional sweet paan with premium ingredients'
  },
  {
    id: 2,
    src: '/images/gallery/chocolate-paan.jpg',
    alt: 'Chocolate Paan',
    title: 'Chocolate Paan',
    description: 'Rich chocolate flavored paan for chocolate lovers'
  },
  {
    id: 3,
    src: '/images/gallery/fire-paan.jpg',
    alt: 'Fire Paan',
    title: 'Fire Paan',
    description: 'Spicy and flavorful fire paan experience'
  },
  {
    id: 4,
    src: '/images/gallery/gulkand-paan.jpg',
    alt: 'Gulkand Paan',
    title: 'Gulkand Paan',
    description: 'Sweet rose petal jam paan'
  },
  {
    id: 5,
    src: '/images/gallery/sada-paan.jpg',
    alt: 'Sada Paan',
    title: 'Sada Paan',
    description: 'Simple and traditional plain paan'
  },
  {
    id: 6,
    src: '/images/gallery/paan-making.jpg',
    alt: 'Paan Making Process',
    title: 'Paan Making Process',
    description: 'Expert hands crafting the perfect paan'
  },
  {
    id: 7,
    src: '/images/gallery/ingredients.jpg',
    alt: 'Fresh Ingredients',
    title: 'Fresh Ingredients',
    description: 'Premium quality ingredients for authentic taste'
  },
  {
    id: 8,
    src: '/images/gallery/store-front.jpg',
    alt: 'Manak Paan Palace Store',
    title: 'Our Store',
    description: 'Visit our beautiful store in the heart of Delhi'
  },
  {
    id: 9,
    src: '/images/gallery/paan-varieties.jpg',
    alt: 'Paan Varieties',
    title: 'Paan Varieties',
    description: 'Wide range of paan varieties to choose from'
  }
];

export default function GalleryPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-cream-white">
        {/* Hero Section */}
        <section className="bg-royal-green text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
              Gallery
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Explore our beautiful collection of premium paan varieties and witness the artistry behind each creation.
            </p>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {galleryImages.map((image) => (
                <GalleryImage
                  key={image.id}
                  src={image.src}
                  alt={image.alt}
                  title={image.title}
                  description={image.description}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-royal-green mb-4">
                Our Paan Categories
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover the different types of paan we offer, each with its unique flavor and preparation style.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Meetha Paan */}
              <div className="text-center p-6 bg-cream-white rounded-lg">
                <div className="w-16 h-16 bg-royal-green rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🌿</span>
                </div>
                <h3 className="text-xl font-semibold text-royal-green mb-2">Meetha Paan</h3>
                <p className="text-gray-600 text-sm">
                  Sweet and aromatic paan with traditional ingredients like gulkand, coconut, and dates.
                </p>
              </div>

              {/* Sada Paan */}
              <div className="text-center p-6 bg-cream-white rounded-lg">
                <div className="w-16 h-16 bg-royal-green rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🍃</span>
                </div>
                <h3 className="text-xl font-semibold text-royal-green mb-2">Sada Paan</h3>
                <p className="text-gray-600 text-sm">
                  Simple and traditional plain paan with basic ingredients for authentic taste.
                </p>
              </div>

              {/* Special Paan */}
              <div className="text-center p-6 bg-cream-white rounded-lg">
                <div className="w-16 h-16 bg-royal-green rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⭐</span>
                </div>
                <h3 className="text-xl font-semibold text-royal-green mb-2">Special Paan</h3>
                <p className="text-gray-600 text-sm">
                  Premium paan varieties with exotic ingredients and unique flavor combinations.
                </p>
              </div>

              {/* Flavored Paan */}
              <div className="text-center p-6 bg-cream-white rounded-lg">
                <div className="w-16 h-16 bg-royal-green rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎨</span>
                </div>
                <h3 className="text-xl font-semibold text-royal-green mb-2">Flavored Paan</h3>
                <p className="text-gray-600 text-sm">
                  Modern twist on traditional paan with chocolate, ice cream, and fruit flavors.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-playfair font-bold text-royal-green mb-4">
                The Art of Paan Making
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Watch our skilled artisans create the perfect paan with years of experience and traditional techniques.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <ProcessImage
                src="/images/process/step1-selection.jpg"
                alt="Ingredient Selection"
                step={1}
                title="Selection"
                description="We carefully select the freshest betel leaves and premium ingredients for each paan."
              />
              <ProcessImage
                src="/images/process/step2-preparation.jpg"
                alt="Paan Preparation"
                step={2}
                title="Preparation"
                description="Our experts skillfully layer each ingredient with precision and care."
              />
              <ProcessImage
                src="/images/process/step3-presentation.jpg"
                alt="Final Presentation"
                step={3}
                title="Presentation"
                description="The final paan is beautifully presented, ready to deliver an unforgettable experience."
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-royal-green text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
              Ready to Experience Our Paan?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Visit our store or order online to taste the authentic flavors of our premium paan varieties.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/products"
                className="bg-gold-premium text-royal-green px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
              >
                Order Online
              </a>
              <a
                href="/contact"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-royal-green transition-colors"
              >
                Visit Store
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
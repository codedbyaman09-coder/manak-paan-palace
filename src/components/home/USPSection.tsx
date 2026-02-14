export default function USPSection() {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "100% Premium Ingredients",
      description: "Only the finest betel leaves, premium gulkand, and authentic spices sourced from trusted suppliers across India."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Freshly Made",
      description: "Every paan is prepared fresh to order, ensuring maximum flavor and the perfect texture in every bite."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        </svg>
      ),
      title: "All India Brand",
      description: "Trusted by customers nationwide with delivery across major cities. Experience authentic taste wherever you are."
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
      title: "Signature Paan",
      description: "Our exclusive recipes and unique flavor combinations that you won't find anywhere else. Taste the difference."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-royal-green/10 text-royal-green rounded-full text-sm font-medium mb-4">
            Why Choose Us
          </div>
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl text-dark-black mb-6">
            The Manak Paan Palace
            <span className="text-gradient block">Difference</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            We're not just another paan shop. We're craftsmen dedicated to preserving the authentic taste 
            of traditional paan while innovating with premium ingredients and modern techniques.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group text-center p-8 rounded-2xl bg-gradient-to-br from-cream-white to-white border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-primary rounded-2xl flex items-center justify-center text-cream-white group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="font-playfair font-semibold text-xl text-dark-black mb-4 group-hover:text-royal-green transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative element */}
              <div className="w-12 h-1 bg-gradient-secondary rounded-full mx-auto mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-gradient-primary rounded-3xl p-8 lg:p-12 text-center">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="text-cream-white">
              <div className="font-playfair font-bold text-4xl lg:text-5xl mb-2">50K+</div>
              <div className="text-cream-white/80 text-lg">Happy Customers</div>
            </div>
            <div className="text-cream-white">
              <div className="font-playfair font-bold text-4xl lg:text-5xl mb-2">25+</div>
              <div className="text-cream-white/80 text-lg">Paan Varieties</div>
            </div>
            <div className="text-cream-white">
              <div className="font-playfair font-bold text-4xl lg:text-5xl mb-2">15+</div>
              <div className="text-cream-white/80 text-lg">Cities Served</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "India's Premium Paan Brand",
      subtitle: "Experience the Royal Taste",
      description: "Crafted with 100% premium ingredients, our signature paan varieties offer an authentic taste that's been perfected over generations.",
      image: "/images/hero-paan-1.jpg",
      cta: "Order Now"
    },
    {
      title: "Freshly Made Daily",
      subtitle: "Quality You Can Trust",
      description: "Every paan is prepared fresh with the finest betel leaves, premium gulkand, and carefully selected ingredients for the perfect taste.",
      image: "/images/hero-paan-2.jpg",
      cta: "Explore Menu"
    },
    {
      title: "Signature Paan Collection",
      subtitle: "Taste the Tradition",
      description: "From classic meetha paan to innovative chocolate varieties, discover our exclusive collection of handcrafted paan delicacies.",
      image: "/images/hero-paan-3.jpg",
      cta: "View Products"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden bg-gradient-to-br from-royal-green via-emerald-800 to-royal-green">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('/images/pattern-leaves.svg')] bg-repeat bg-center"></div>
      </div>

      {/* Slide Content */}
      <div className="relative h-full flex items-center">
        <div className="container-max section-padding w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left animate-fade-in-up">
              <div className="mb-4">
                <span className="inline-block px-4 py-2 bg-gold-premium/20 text-gold-premium rounded-full text-sm font-medium mb-4">
                  {slides[currentSlide].subtitle}
                </span>
              </div>
              
              <h1 className="font-playfair font-bold text-4xl sm:text-5xl lg:text-6xl text-cream-white mb-6 leading-tight">
                {slides[currentSlide].title}
              </h1>
              
              <p className="text-cream-white/90 text-lg sm:text-xl mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {slides[currentSlide].description}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/products"
                  className="btn-secondary text-lg px-8 py-4 inline-flex items-center justify-center space-x-2 group"
                >
                  <span>{slides[currentSlide].cta}</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                
                <Link
                  href="/gallery"
                  className="btn-outline border-cream-white text-cream-white hover:bg-cream-white hover:text-royal-green text-lg px-8 py-4 inline-flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>View Gallery</span>
                </Link>
              </div>
            </div>

            {/* Image Content */}
            <div className="relative animate-fade-in-right">
              <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                {/* Placeholder for hero image */}
                <div className="w-full h-full bg-gradient-to-br from-gold-premium to-yellow-600 flex items-center justify-center">
                  <div className="text-center text-royal-green">
                    <div className="w-32 h-32 mx-auto mb-4 bg-royal-green/20 rounded-full flex items-center justify-center">
                      <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    </div>
                    <h3 className="font-playfair font-bold text-2xl mb-2">Premium Paan</h3>
                    <p className="text-royal-green/80">Authentic • Fresh • Delicious</p>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold-premium/30 rounded-full blur-xl"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-cream-white/20 rounded-full blur-xl"></div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-8 -left-8 w-16 h-16 bg-gold-premium/20 rounded-full animate-bounce-slow"></div>
              <div className="absolute -bottom-8 -right-8 w-12 h-12 bg-cream-white/30 rounded-full animate-pulse-slow"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-gold-premium scale-125' 
                : 'bg-cream-white/50 hover:bg-cream-white/80'
            }`}
          />
        ))}
      </div>

      {/* Arrow Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-cream-white/20 hover:bg-cream-white/30 rounded-full flex items-center justify-center text-cream-white transition-all duration-300 backdrop-blur-sm"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-cream-white/20 hover:bg-cream-white/30 rounded-full flex items-center justify-center text-cream-white transition-all duration-300 backdrop-blur-sm"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 right-8 animate-bounce">
        <div className="flex flex-col items-center text-cream-white/80">
          <span className="text-sm mb-2">Scroll</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
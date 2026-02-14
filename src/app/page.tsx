'use client';

import { useState, useEffect } from 'react';
import ErrorBoundary from '@/components/ErrorBoundary';

// Import original components
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/home/HeroSection';
import USPSection from '@/components/home/USPSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import LocationSection from '@/components/home/LocationSection';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [useOriginalDesign, setUseOriginalDesign] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setMounted(true);
    // Small delay to prevent hydration issues
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  // Loading screen
  if (!mounted || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-royal-green to-emerald-800">
        <div className="text-center text-cream-white">
          <div className="w-20 h-20 mx-auto mb-6 relative">
            <div className="w-20 h-20 border-4 border-cream-white/30 rounded-full"></div>
            <div className="w-20 h-20 border-4 border-cream-white border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
          </div>
          <h2 className="text-3xl font-playfair font-bold mb-2">Manak Paan Palace</h2>
          <p className="text-cream-white/80 text-lg">Loading premium experience...</p>
          <div className="mt-4 flex justify-center space-x-2">
            <div className="w-2 h-2 bg-cream-white rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-cream-white rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-2 h-2 bg-cream-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
        </div>
      </div>
    );
  }

  // Simple fallback design
  if (!useOriginalDesign) {
    return (
      <ErrorBoundary>
        <div className="min-h-screen flex flex-col bg-cream-white">
          {/* Simple Header */}
          <header className="bg-white shadow-lg">
            <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
              <h1 className="text-2xl font-playfair font-bold text-royal-green">Manak Paan Palace</h1>
              <button
                onClick={() => setUseOriginalDesign(true)}
                className="bg-royal-green text-cream-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
              >
                Load Full Design
              </button>
            </div>
          </header>

          {/* Simple Hero */}
          <main className="flex-1">
            <section className="bg-gradient-to-r from-royal-green to-emerald-800 text-cream-white py-20">
              <div className="max-w-7xl mx-auto px-4 text-center">
                <h1 className="text-5xl font-playfair font-bold mb-4">Welcome to Manak Paan Palace</h1>
                <p className="text-xl mb-8">India's Premium Paan Brand</p>
                <div className="space-x-4">
                  <a href="/products" className="btn-secondary">Explore Products</a>
                  <a href="/admin/products" className="btn-outline border-cream-white text-cream-white hover:bg-cream-white hover:text-royal-green">Admin Panel</a>
                </div>
              </div>
            </section>

            {/* Quick Access */}
            <section className="py-16 bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-8 text-royal-green">Quick Access</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <a href="/admin/products/new" className="card card-hover p-6 text-center">
                    <h3 className="text-xl font-semibold mb-2 text-royal-green">Add Product</h3>
                    <p className="text-gray-600">Create new paan products</p>
                  </a>
                  <a href="/admin/test-auth" className="card card-hover p-6 text-center">
                    <h3 className="text-xl font-semibold mb-2 text-royal-green">Test Auth</h3>
                    <p className="text-gray-600">Test authentication system</p>
                  </a>
                  <a href="/test" className="card card-hover p-6 text-center">
                    <h3 className="text-xl font-semibold mb-2 text-royal-green">System Test</h3>
                    <p className="text-gray-600">Test application components</p>
                  </a>
                </div>
              </div>
            </section>
          </main>

          {/* Simple Footer */}
          <footer className="bg-royal-green text-cream-white py-8">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p>&copy; 2024 Manak Paan Palace. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </ErrorBoundary>
    );
  }

  // Original beautiful design with error boundaries
  return (
    <ErrorBoundary
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-red-50">
          <div className="text-center p-8">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Design Loading Error</h1>
            <p className="text-gray-600 mb-4">There was an issue loading the full design.</p>
            <button
              onClick={() => setUseOriginalDesign(false)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Use Simple Design
            </button>
          </div>
        </div>
      }
    >
      <div className="min-h-screen flex flex-col">
        {/* Design Toggle (for development) */}
        <div className="fixed top-4 right-4 z-50 no-print">
          <button
            onClick={() => setUseOriginalDesign(false)}
            className="bg-gray-800 text-white px-3 py-2 rounded-lg text-sm hover:bg-gray-700 transition-colors"
          >
            Simple Mode
          </button>
        </div>

        {/* Original Components with Error Boundaries */}
        <ErrorBoundary fallback={<div className="h-16 bg-white shadow-lg"></div>}>
          <Header />
        </ErrorBoundary>

        <main className="flex-1">
          <ErrorBoundary fallback={
            <section className="h-screen bg-gradient-to-br from-royal-green to-emerald-800 flex items-center justify-center">
              <div className="text-center text-cream-white">
                <h1 className="text-5xl font-playfair font-bold mb-4">Manak Paan Palace</h1>
                <p className="text-xl">India's Premium Paan Brand</p>
              </div>
            </section>
          }>
            <HeroSection />
          </ErrorBoundary>

          <ErrorBoundary fallback={<div className="h-32 bg-gray-50"></div>}>
            <USPSection />
          </ErrorBoundary>

          <ErrorBoundary fallback={<div className="h-64 bg-white"></div>}>
            <FeaturedProducts />
          </ErrorBoundary>

          <ErrorBoundary fallback={<div className="h-32 bg-gray-50"></div>}>
            <TestimonialsSection />
          </ErrorBoundary>

          <ErrorBoundary fallback={<div className="h-32 bg-white"></div>}>
            <LocationSection />
          </ErrorBoundary>
        </main>

        <ErrorBoundary fallback={
          <footer className="bg-royal-green text-cream-white py-8">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p>&copy; 2024 Manak Paan Palace. All rights reserved.</p>
            </div>
          </footer>
        }>
          <Footer />
        </ErrorBoundary>

        <ErrorBoundary fallback={null}>
          <WhatsAppFloat />
        </ErrorBoundary>

        {/* Quick Admin Access */}
        <div className="fixed bottom-4 left-4 z-50 space-y-2 no-print">
          <a
            href="/admin/products"
            className="block bg-royal-green text-cream-white px-3 py-2 rounded-lg text-sm hover:bg-opacity-90 transition-colors shadow-lg"
          >
            Admin
          </a>
          <a
            href="/original"
            className="block bg-gold-premium text-royal-green px-3 py-2 rounded-lg text-sm hover:bg-opacity-90 transition-colors shadow-lg"
          >
            Original
          </a>
        </div>
      </div>
    </ErrorBoundary>
  );
}
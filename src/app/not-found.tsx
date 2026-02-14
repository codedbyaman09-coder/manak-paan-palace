'use client';

import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full text-center">
          <div className="text-8xl font-playfair mb-4 text-royal-green font-bold">
            404
          </div>
          <h1 className="text-3xl font-playfair font-bold text-gray-800 mb-4">
            Page Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>

          <div className="space-y-3">
            <Link
              href="/"
              className="inline-block px-6 py-2 bg-royal-green text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors w-full"
            >
              Back to Home
            </Link>
            <Link
              href="/products"
              className="inline-block px-6 py-2 bg-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-400 transition-colors w-full"
            >
              Browse Products
            </Link>
          </div>

          <div className="mt-8 text-6xl">🔍</div>
        </div>
      </div>
      <Footer />
    </>
  );
}

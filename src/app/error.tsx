'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <>
      <Header />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full text-center">
          <div className="text-6xl font-playfair mb-4 text-red-600">⚠️</div>
          <h1 className="text-3xl font-playfair font-bold text-gray-800 mb-4">
            Oops! Something went wrong
          </h1>
          <p className="text-gray-600 mb-2">
            We encountered an unexpected error.
          </p>
          <p className="text-sm text-gray-500 mb-6">
            {error.message || 'An unknown error occurred'}
          </p>

          <div className="flex gap-4 justify-center mb-6">
            <button
              onClick={reset}
              className="px-6 py-2 bg-royal-green text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="px-6 py-2 bg-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-400 transition-colors"
            >
              Go Home
            </Link>
          </div>

          <p className="text-xs text-gray-400">
            Error ID: {error.digest || 'unknown'}
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}

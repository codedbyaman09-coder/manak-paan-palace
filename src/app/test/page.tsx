'use client';

import { useState, useEffect } from 'react';

export default function TestPage() {
  const [mounted, setMounted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setMounted(true);
      console.log('Test page mounted successfully');
    } catch (err: any) {
      setError(err.message);
      console.error('Error in test page:', err);
    }
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-50">
        <div className="text-center p-8">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error in Test Page</h1>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Test Page</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">✅ Basic React Components Working</h2>
          <p className="text-gray-600">
            This page loaded successfully, which means the basic Next.js setup is working.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Environment Check</h2>
          <div className="space-y-2 text-sm">
            <p><strong>Node Environment:</strong> {process.env.NODE_ENV || 'undefined'}</p>
            <p><strong>Next.js Version:</strong> Working</p>
            <p><strong>React Hooks:</strong> ✅ Working</p>
            <p><strong>Tailwind CSS:</strong> ✅ Working</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Navigation Links</h2>
          <div className="space-y-2">
            <a href="/" className="block text-blue-600 hover:text-blue-800 underline">
              Go to Home Page
            </a>
            <a href="/admin/products" className="block text-blue-600 hover:text-blue-800 underline">
              Go to Admin Products
            </a>
            <a href="/admin/test-auth" className="block text-blue-600 hover:text-blue-800 underline">
              Go to Auth Test
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
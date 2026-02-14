'use client';

import { useEffect, useState } from 'react';

export default function TestAuthPage() {
  const [authStatus, setAuthStatus] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const testAuth = async () => {
      try {
        // Get token from localStorage
        const storedToken = localStorage.getItem('auth-token');
        setToken(storedToken);

        if (!storedToken) {
          setAuthStatus({ error: 'No token found in localStorage' });
          setLoading(false);
          return;
        }

        // Test the auth verification API
        const response = await fetch('/api/auth/verify', {
          headers: {
            'Authorization': `Bearer ${storedToken}`
          }
        });

        const result = await response.json();
        setAuthStatus({
          status: response.status,
          result: result,
          headers: Object.fromEntries(response.headers.entries())
        });

      } catch (error: any) {
        setAuthStatus({ error: error.message });
      } finally {
        setLoading(false);
      }
    };

    testAuth();
  }, []);

  const testProductAPI = async () => {
    try {
      const storedToken = localStorage.getItem('auth-token');
      
      const testProduct = {
        name: 'Test Paan',
        category: 'Meetha Paan',
        price: '25',
        shortDescription: 'Test description',
        fullDescription: 'Test full description',
        tasteType: 'Sweet',
        mainImage: 'https://example.com/test.jpg'
      };

      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${storedToken}`
        },
        body: JSON.stringify(testProduct)
      });

      const result = await response.json();
      
      alert(`Product API Test:\nStatus: ${response.status}\nResult: ${JSON.stringify(result, null, 2)}`);
      
    } catch (error: any) {
      alert(`Product API Error: ${error.message}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Authentication Test</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Token Status</h2>
          <div className="bg-gray-100 p-4 rounded">
            <p><strong>Token exists:</strong> {token ? 'Yes' : 'No'}</p>
            {token && (
              <p><strong>Token preview:</strong> {token.substring(0, 50)}...</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Auth Verification Result</h2>
          <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
            {JSON.stringify(authStatus, null, 2)}
          </pre>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Test Product API</h2>
          <button
            onClick={testProductAPI}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
          >
            Test Create Product API
          </button>
        </div>

        <div className="mt-6">
          <a
            href="/admin/products/new"
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Go to Product Creation Form
          </a>
        </div>
      </div>
    </div>
  );
}
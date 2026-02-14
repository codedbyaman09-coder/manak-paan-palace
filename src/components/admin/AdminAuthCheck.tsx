'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface AdminAuthCheckProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export default function AdminAuthCheck({ children, redirectTo = '/auth/login' }: AdminAuthCheckProps) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('auth-token');
        if (!token) {
          setError('No authentication token found');
          router.push(redirectTo);
          return;
        }

        const response = await fetch('/api/auth/verify', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          setError('Authentication failed');
          localStorage.removeItem('auth-token');
          router.push(redirectTo);
          return;
        }

        const result = await response.json();
        if (!result.success) {
          setError(result.message || 'Authentication verification failed');
          localStorage.removeItem('auth-token');
          router.push(redirectTo);
          return;
        }

        if (result.user?.role !== 'admin') {
          setError('Admin access required');
          router.push('/');
          return;
        }

        setIsAuthenticated(true);
      } catch (error: any) {
        console.error('Auth check failed:', error);
        setError(error.message || 'Authentication check failed');
        router.push(redirectTo);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router, redirectTo]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Verifying admin access...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-red-600 text-xl mb-4">⚠️ Access Denied</div>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
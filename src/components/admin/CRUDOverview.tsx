'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface CRUDModule {
  name: string;
  path: string;
  icon: string;
  color: string;
  operations: string[];
  description: string;
}

export default function AdminCRUDOverview() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    customers: 0,
    gallery: 0,
    revenue: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('auth-token');
      
      // Fetch all stats in parallel
      const [productsRes, ordersRes, galleryRes] = await Promise.all([
        fetch('/api/admin/products?limit=1', {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch('/api/admin/orders?limit=1', {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch('/api/admin/gallery?limit=1', {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ]);

      if (productsRes.ok) {
        const data = await productsRes.json();
        setStats(prev => ({ ...prev, products: data.pagination?.total || 0 }));
      }

      if (ordersRes.ok) {
        const data = await ordersRes.json();
        setStats(prev => ({ ...prev, orders: data.pagination?.total || 0 }));
      }

      if (galleryRes.ok) {
        const data = await galleryRes.json();
        setStats(prev => ({ ...prev, gallery: data.total || 0 }));
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const crudModules: CRUDModule[] = [
    {
      name: 'Products',
      path: '/admin/products',
      icon: '🛍️',
      color: 'blue',
      operations: ['Create', 'Read', 'Update', 'Delete'],
      description: 'Manage product catalog with images and pricing'
    },
    {
      name: 'Orders',
      path: '/admin/orders',
      icon: '📦',
      color: 'green',
      operations: ['View', 'Update Status', 'Track', 'Delete'],
      description: 'Monitor and manage customer orders'
    },
    {
      name: 'Customers',
      path: '/admin/customers',
      icon: '👥',
      color: 'purple',
      operations: ['View', 'Search', 'Analyze Behavior', 'Contact'],
      description: 'View customer information and purchase history'
    },
    {
      name: 'Gallery',
      path: '/admin/gallery',
      icon: '🖼️',
      color: 'red',
      operations: ['Create', 'Read', 'Update', 'Delete'],
      description: 'Manage gallery images and descriptions'
    },
    {
      name: 'Settings',
      path: '/admin/settings',
      icon: '⚙️',
      color: 'orange',
      operations: ['Configure', 'Update', 'Manage Delivery'],
      description: 'Store configuration and business settings'
    }
  ];

  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    green: 'bg-green-50 border-green-200 text-green-700',
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
    orange: 'bg-orange-50 border-orange-200 text-orange-700',
    red: 'bg-red-50 border-red-200 text-red-700'
  };

  const statCards = [
    { label: 'Total Products', value: stats.products, icon: '📦', color: 'bg-blue-100' },
    { label: 'Total Orders', value: stats.orders, icon: '📋', color: 'bg-green-100' },
    { label: 'Gallery Items', value: stats.gallery, icon: '🖼️', color: 'bg-red-100' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-royal-green"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Complete CRUD operations for all modules</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, idx) => (
          <div key={idx} className={`${stat.color} rounded-lg p-6 shadow-sm`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className="text-4xl">{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* CRUD Modules Grid */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">CRUD Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {crudModules.map((module) => (
            <Link
              key={module.path}
              href={module.path}
              className={`border-2 rounded-lg p-6 hover:shadow-lg transition-all cursor-pointer ${colorClasses[module.color as keyof typeof colorClasses]}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{module.icon}</div>
                <div className="text-right">
                  <p className="font-bold text-xl">{module.name}</p>
                </div>
              </div>

              <p className="text-sm text-gray-700 mb-4">{module.description}</p>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-600 uppercase">Operations:</p>
                <div className="flex flex-wrap gap-2">
                  {module.operations.map((op) => (
                    <span
                      key={op}
                      className="px-3 py-1 bg-white rounded-full text-xs font-medium border"
                    >
                      {op}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center text-sm font-semibold">
                Manage <span className="ml-2">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link
            href="/admin/products/new"
            className="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors text-center font-medium"
          >
            ➕ Add Product
          </Link>
          <Link
            href="/admin/products"
            className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors text-center font-medium"
          >
            📋 View Products
          </Link>
          <Link
            href="/admin/orders"
            className="bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors text-center font-medium"
          >
            📦 View Orders
          </Link>
          <Link
            href="/admin/customers"
            className="bg-orange-600 text-white px-4 py-3 rounded-lg hover:bg-orange-700 transition-colors text-center font-medium"
          >
            👥 View Customers
          </Link>
          <Link
            href="/admin/gallery"
            className="bg-red-600 text-white px-4 py-3 rounded-lg hover:bg-red-700 transition-colors text-center font-medium"
          >
            🖼️ Manage Gallery
          </Link>
        </div>
      </div>

      {/* Documentation */}
      <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">📚 Admin Features</h2>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start">
            <span className="mr-3">✅</span>
            <span><strong>Products Management:</strong> Create, read, update, and delete products with images, pricing, and categories</span>
          </li>
          <li className="flex items-start">
            <span className="mr-3">✅</span>
            <span><strong>Orders Management:</strong> View all orders, update status, track deliveries, and manage refunds</span>
          </li>
          <li className="flex items-start">
            <span className="mr-3">✅</span>
            <span><strong>Customers Management:</strong> View customer profiles, order history, and contact information</span>
          </li>
          <li className="flex items-start">
            <span className="mr-3">✅</span>
            <span><strong>Gallery Management:</strong> Create, read, update, and delete gallery items with image categorization</span>
          </li>
          <li className="flex items-start">
            <span className="mr-3">✅</span>
            <span><strong>File Upload:</strong> Upload product images, gallery, and videos with base64 conversion</span>
          </li>
          <li className="flex items-start">
            <span className="mr-3">✅</span>
            <span><strong>Search & Filter:</strong> Search products by name, category, and status with pagination</span>
          </li>
          <li className="flex items-start">
            <span className="mr-3">✅</span>
            <span><strong>Admin Authentication:</strong> Secure admin routes with JWT token verification</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

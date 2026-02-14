'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminMenu() {
  const pathname = usePathname();

  const menuItems = [
    { label: 'Dashboard', href: '/admin', icon: '📊' },
    { label: 'Products', href: '/admin/products', icon: '🛍️' },
    { label: 'Orders', href: '/admin/orders', icon: '📦' },
    { label: 'Customers', href: '/admin/customers', icon: '👥' },
    { label: 'Gallery', href: '/admin/gallery', icon: '🖼️' },
    { label: 'Settings', href: '/admin/settings', icon: '⚙️' },
    { label: 'Profile', href: '/admin/profile', icon: '👤' },
  ];

  const isActive = (href: string) => {
    if (href === '/admin') {
      return pathname === '/admin';
    }
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-royal-green">Admin Panel</h1>
        <p className="text-sm text-gray-600 mt-1">Manak Paan Palace</p>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isActive(item.href)
                ? 'bg-royal-green text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-0 w-64 p-4 border-t border-gray-200 bg-gray-50">
        <button
          onClick={() => {
            localStorage.removeItem('auth-token');
            window.location.href = '/auth/login';
          }}
          className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}

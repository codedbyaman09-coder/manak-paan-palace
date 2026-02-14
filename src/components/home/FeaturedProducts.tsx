'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/products/ProductCard';

interface Product {
  _id: string;
  productId: string;
  name: string;
  category: string;
  price: number;
  discount: number;
  stockStatus: string;
  shortDescription: string;
  mainImage: string;
  featured: boolean;
  slug: string;
}

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await fetch('/api/products?featured=true&limit=8');
      const data = await response.json();

      if (data.success) {
        setProducts(data.data.products);
      } else {
        setError('Failed to load products');
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-20 bg-cream-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-royal-green/10 text-royal-green rounded-full text-sm font-medium mb-4">
              Our Specialties
            </div>
            <h2 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl text-dark-black mb-6">
              Featured Products
            </h2>
          </div>
          
          {/* Loading skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="card animate-pulse">
                <div className="h-48 bg-gray-200 rounded-t-xl"></div>
                <div className="p-6">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded mb-4 w-3/4"></div>
                  <div className="h-6 bg-gray-200 rounded mb-4 w-1/2"></div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 bg-cream-white">
        <div className="container-max section-padding">
          <div className="text-center">
            <div className="text-red-600 mb-4">{error}</div>
            <button
              onClick={fetchFeaturedProducts}
              className="btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-cream-white">
      <div className="container-max section-padding">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-royal-green/10 text-royal-green rounded-full text-sm font-medium mb-4">
            Our Specialties
          </div>
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl text-dark-black mb-6">
            Featured Products
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Discover our most popular and signature paan varieties, carefully crafted with premium ingredients 
            and traditional techniques passed down through generations.
          </p>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {products.filter(product => product != null).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center">
              <Link
                href="/products"
                className="btn-outline inline-flex items-center space-x-2 group"
              >
                <span>View All Products</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4-8-4m16 0v10l-8 4-8-4V7" />
              </svg>
            </div>
            <h3 className="font-playfair font-semibold text-xl text-dark-black mb-2">
              No Featured Products
            </h3>
            <p className="text-gray-600 mb-6">
              Featured products will appear here once they are added by the admin.
            </p>
            <Link href="/products" className="btn-primary">
              Browse All Products
            </Link>
          </div>
        )}

        {/* Categories Preview */}
        <div className="mt-20">
          <h3 className="font-playfair font-semibold text-2xl text-center text-dark-black mb-12">
            Explore Our Categories
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {[
              { name: 'Meetha Paan', icon: '🌿' },
              { name: 'Sada Paan', icon: '🍃' },
              { name: 'Flavour Paan', icon: '🌺' },
              { name: 'Chocolate Paan', icon: '🍫' },
              { name: 'Special Paan', icon: '⭐' },
              { name: 'Gulkand', icon: '🌹' },
              { name: 'Supari', icon: '🥥' },
              { name: 'Mouth Freshener', icon: '🌱' }
            ].map((category) => (
              <Link
                key={category.name}
                href={`/products?category=${encodeURIComponent(category.name)}`}
                className="group p-4 bg-white rounded-xl border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
              >
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <div className="text-sm font-medium text-dark-black group-hover:text-royal-green transition-colors duration-300">
                  {category.name}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
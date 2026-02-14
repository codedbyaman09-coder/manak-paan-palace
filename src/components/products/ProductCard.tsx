'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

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

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Add null check
  if (!product) {
    return null;
  }

  const discountedPrice = product.discount > 0 
    ? product.price - (product.price * product.discount / 100)
    : product.price;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const token = localStorage.getItem('auth-token');
    if (!token) {
      // Redirect to login
      window.location.href = '/auth/login';
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          productId: product._id,
          quantity: 1
        })
      });

      const data = await response.json();

      if (data.success) {
        // Show success message with better UX
        const productName = product.name;
        alert(`${productName} added to cart successfully!`);
        
        // Update cart count in header
        window.dispatchEvent(new CustomEvent('cartUpdated'));
      } else {
        alert(data.message || 'Failed to add product to cart');
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      alert('Failed to add product to cart');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card card-hover group">
      <Link href={`/products/${product.slug}`}>
        {/* Product Image */}
        <div className="relative h-48 overflow-hidden rounded-t-xl bg-gray-100">
          {!imageError && product.mainImage ? (
            <Image
              src={product.mainImage}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() => setImageError(true)}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gold-premium/20 to-royal-green/20 flex items-center justify-center">
              {/* Fallback placeholder */}
              <div className="text-center text-royal-green">
                <div className="w-16 h-16 mx-auto mb-2 bg-royal-green/20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <div className="text-xs font-medium">{product.category}</div>
              </div>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col space-y-2">
            {product.featured && (
              <span className="px-2 py-1 bg-gold-premium text-dark-black text-xs font-medium rounded-full">
                Featured
              </span>
            )}
            {product.discount > 0 && (
              <span className="px-2 py-1 bg-red-500 text-white text-xs font-medium rounded-full">
                {product.discount}% OFF
              </span>
            )}
          </div>

          {/* Stock Status */}
          <div className="absolute top-3 right-3">
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${
              product.stockStatus === 'In Stock' 
                ? 'bg-green-100 text-green-800'
                : product.stockStatus === 'Limited Stock'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-red-100 text-red-800'
            }`}>
              {product.stockStatus}
            </span>
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-royal-green/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="text-center text-cream-white">
              <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span className="text-sm font-medium">View Details</span>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-6">
          {/* Category */}
          <div className="text-xs text-royal-green font-medium mb-2 uppercase tracking-wide">
            {product.category}
          </div>

          {/* Name */}
          <h3 className="font-playfair font-semibold text-lg text-dark-black mb-2 group-hover:text-royal-green transition-colors duration-300 line-clamp-1">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Price */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg text-royal-green">
                ₹{discountedPrice.toFixed(0)}
              </span>
              {product.discount > 0 && (
                <span className="text-sm text-gray-500 line-through">
                  ₹{product.price.toFixed(0)}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <div className="px-6 pb-6">
        <button
          onClick={handleAddToCart}
          disabled={isLoading || product.stockStatus === 'Out of Stock'}
          className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
            product.stockStatus === 'Out of Stock'
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : 'btn-primary hover:shadow-lg'
          }`}
        >
          {isLoading ? (
            <>
              <div className="loading-spinner w-4 h-4"></div>
              <span>Adding...</span>
            </>
          ) : product.stockStatus === 'Out of Stock' ? (
            <span>Out of Stock</span>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9m-9 0V19a2 2 0 002 2h7a2 2 0 002-2v-.5" />
              </svg>
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface Product {
  _id: string;
  productId: string;
  name: string;
  category: string;
  subCategory: string;
  price: number;
  discount: number;
  stockStatus: string;
  minOrderQty: number;
  shortDescription: string;
  fullDescription: string;
  ingredients: string[];
  tasteType: string;
  mainImage: string;
  galleryImages: string[];
  customOptions: {
    name: string;
    price: number;
    available: boolean;
  }[];
  packagingType: string;
  deliveryAvailable: boolean;
  preparationTime: string;
  slug: string;
}

interface ProductDetailPageProps {
  slug: string;
}

export default function ProductDetailPage({ slug }: ProductDetailPageProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [addingToCart, setAddingToCart] = useState(false);
  const [imageError, setImageError] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${slug}`);
      const data = await response.json();

      if (data.success) {
        setProduct(data.data);
      } else {
        setError('Product not found');
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      setError('Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    const token = localStorage.getItem('auth-token');
    if (!token) {
      router.push('/auth/login');
      return;
    }

    setAddingToCart(true);

    try {
      const customOptions = selectedOptions.map(optionName => {
        const option = product!.customOptions.find(opt => opt.name === optionName);
        return {
          name: optionName,
          price: option?.price || 0
        };
      });

      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          productId: product!._id,
          quantity,
          customOptions
        })
      });

      const data = await response.json();

      if (data.success) {
        alert('Product added to cart successfully!');
        window.dispatchEvent(new CustomEvent('cartUpdated'));
      } else {
        alert(data.message || 'Failed to add product to cart');
      }
    } catch (error) {
      console.error('Add to cart error:', error);
      alert('Failed to add product to cart');
    } finally {
      setAddingToCart(false);
    }
  };

  const toggleOption = (optionName: string) => {
    setSelectedOptions(prev => 
      prev.includes(optionName)
        ? prev.filter(name => name !== optionName)
        : [...prev, optionName]
    );
  };

  const calculateTotalPrice = () => {
    if (!product) return 0;
    
    const basePrice = product.discount > 0 
      ? product.price - (product.price * product.discount / 100)
      : product.price;
    
    const optionsPrice = selectedOptions.reduce((total, optionName) => {
      const option = product.customOptions.find(opt => opt.name === optionName);
      return total + (option?.price || 0);
    }, 0);
    
    return (basePrice + optionsPrice) * quantity;
  };

  if (loading) {
    return (
      <section className="py-20 bg-cream-white min-h-screen">
        <div className="container-max section-padding">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="h-96 bg-gray-200 rounded-2xl"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="py-20 bg-cream-white min-h-screen">
        <div className="container-max section-padding">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="font-playfair font-bold text-2xl text-dark-black mb-4">
              Product Not Found
            </h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <Link href="/products" className="btn-primary">
              Browse All Products
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const discountedPrice = product.discount > 0 
    ? product.price - (product.price * product.discount / 100)
    : product.price;

  return (
    <section className="py-20 bg-cream-white min-h-screen">
      <div className="container-max section-padding">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li><Link href="/" className="hover:text-royal-green">Home</Link></li>
            <li><span>/</span></li>
            <li><Link href="/products" className="hover:text-royal-green">Products</Link></li>
            <li><span>/</span></li>
            <li><span className="text-dark-black">{product.name}</span></li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative h-96 bg-gradient-to-br from-gold-premium/20 to-royal-green/20 rounded-2xl overflow-hidden">
              {!imageError && product.mainImage ? (
                <Image
                  src={product.mainImage}
                  alt={product.name}
                  fill
                  className="object-cover"
                  onError={() => setImageError(true)}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-royal-green">
                    <div className="w-24 h-24 mx-auto mb-4 bg-royal-green/20 rounded-full flex items-center justify-center">
                      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </div>
                    <h3 className="font-playfair font-bold text-xl mb-2">{product.name}</h3>
                    <p className="text-royal-green/80">{product.category}</p>
                  </div>
                </div>
              )}
              
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col space-y-2">
                {product.discount > 0 && (
                  <span className="px-3 py-1 bg-red-500 text-white text-sm font-medium rounded-full">
                    {product.discount}% OFF
                  </span>
                )}
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  product.stockStatus === 'In Stock' 
                    ? 'bg-green-100 text-green-800'
                    : product.stockStatus === 'Limited Stock'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {product.stockStatus}
                </span>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="text-sm text-royal-green font-medium mb-2 uppercase tracking-wide">
                {product.category} • {product.subCategory}
              </div>
              <h1 className="font-playfair font-bold text-3xl text-dark-black mb-4">
                {product.name}
              </h1>
              <p className="text-gray-600 leading-relaxed">
                {product.fullDescription}
              </p>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-4">
              <span className="font-bold text-3xl text-royal-green">
                ₹{discountedPrice.toFixed(0)}
              </span>
              {product.discount > 0 && (
                <span className="text-xl text-gray-500 line-through">
                  ₹{product.price.toFixed(0)}
                </span>
              )}
            </div>

            {/* Product Info */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-white rounded-lg border border-gray-100">
              <div>
                <span className="text-sm text-gray-600">Taste Type</span>
                <p className="font-medium text-dark-black">{product.tasteType}</p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Preparation Time</span>
                <p className="font-medium text-dark-black">{product.preparationTime}</p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Packaging</span>
                <p className="font-medium text-dark-black">{product.packagingType}</p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Delivery</span>
                <p className="font-medium text-dark-black">
                  {product.deliveryAvailable ? 'Available' : 'Pickup Only'}
                </p>
              </div>
            </div>

            {/* Ingredients */}
            <div>
              <h3 className="font-playfair font-semibold text-lg text-dark-black mb-3">
                Ingredients
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ingredient, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-royal-green/10 text-royal-green text-sm rounded-full"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>

            {/* Custom Options */}
            {product.customOptions.length > 0 && (
              <div>
                <h3 className="font-playfair font-semibold text-lg text-dark-black mb-3">
                  Customize Your Order
                </h3>
                <div className="space-y-2">
                  {product.customOptions.map((option, index) => (
                    <label
                      key={index}
                      className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100 cursor-pointer hover:bg-gray-50"
                    >
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={selectedOptions.includes(option.name)}
                          onChange={() => toggleOption(option.name)}
                          className="w-4 h-4 text-royal-green border-gray-300 rounded focus:ring-royal-green"
                        />
                        <span className="font-medium text-dark-black">{option.name}</span>
                      </div>
                      <span className="text-royal-green font-medium">+₹{option.price}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-black mb-2">
                  Quantity (Min: {product.minOrderQty})
                </label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(product.minOrderQty, quantity - 1))}
                    className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                  <span className="w-16 text-center font-medium text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Total Price */}
              <div className="p-4 bg-royal-green/5 rounded-lg border border-royal-green/20">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-dark-black">Total Price:</span>
                  <span className="font-bold text-2xl text-royal-green">
                    ₹{calculateTotalPrice().toFixed(0)}
                  </span>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={addingToCart || product.stockStatus === 'Out of Stock'}
                className={`w-full py-4 px-6 rounded-lg font-medium text-lg transition-all duration-300 flex items-center justify-center space-x-2 ${
                  product.stockStatus === 'Out of Stock'
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'btn-primary hover:shadow-lg'
                }`}
              >
                {addingToCart ? (
                  <>
                    <div className="loading-spinner w-5 h-5"></div>
                    <span>Adding to Cart...</span>
                  </>
                ) : product.stockStatus === 'Out of Stock' ? (
                  <span>Out of Stock</span>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9m-9 0V19a2 2 0 002 2h7a2 2 0 002-2v-.5" />
                    </svg>
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Product {
  _id: string;
  name: string;
  price: number;
  mainImage: string;
  stockStatus: string;
  slug: string;
  category: string;
}

interface CartItem {
  productId: Product | string;
  quantity: number;
  price: number;
  customOptions: {
    name: string;
    price: number;
  }[];
}

interface Cart {
  _id?: string;
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
}

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('auth-token');
    if (!token) {
      router.push('/auth/login');
      return;
    }
    fetchCart();
  }, [router]);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch('/api/cart', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (data.success && data.data && data.data.cart) {
        // Ensure items have proper product data
        const cartData = data.data.cart;
        if (cartData.items && cartData.items.length > 0) {
          // Map items to ensure productId is the populated product object
          const mappedCart = {
            ...cartData,
            items: cartData.items.map((item: any) => ({
              productId: typeof item.productId === 'string' 
                ? { _id: item.productId, name: 'Unknown', price: item.price, mainImage: '', stockStatus: '', slug: '', category: '' }
                : item.productId,
              quantity: item.quantity,
              price: item.price,
              customOptions: item.customOptions || []
            }))
          };
          setCart(mappedCart);
        } else {
          setCart(cartData);
        }
      } else {
        setError('Failed to load cart');
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
      setError('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    setUpdating(productId);
    
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch('/api/cart', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          productId,
          quantity: newQuantity
        })
      });

      const data = await response.json();

      if (data.success && data.data && data.data.cart) {
        const cartData = data.data.cart;
        const mappedCart = {
          ...cartData,
          items: cartData.items.map((item: any) => ({
            productId: typeof item.productId === 'string' 
              ? { _id: item.productId, name: 'Unknown', price: item.price, mainImage: '', stockStatus: '', slug: '', category: '' }
              : item.productId,
            quantity: item.quantity,
            price: item.price,
            customOptions: item.customOptions || []
          }))
        };
        setCart(mappedCart);
        window.dispatchEvent(new CustomEvent('cartUpdated'));
      } else {
        alert(data.message || 'Failed to update cart');
      }
    } catch (error) {
      console.error('Update cart error:', error);
      alert('Failed to update cart');
    } finally {
      setUpdating(null);
    }
  };

  const removeItem = async (productId: string) => {
    setUpdating(productId);
    
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch('/api/cart', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          productId,
          quantity: 0
        })
      });

      const data = await response.json();

      if (data.success && data.data && data.data.cart) {
        const cartData = data.data.cart;
        const mappedCart = {
          ...cartData,
          items: cartData.items.map((item: any) => ({
            productId: typeof item.productId === 'string' 
              ? { _id: item.productId, name: 'Unknown', price: item.price, mainImage: '', stockStatus: '', slug: '', category: '' }
              : item.productId,
            quantity: item.quantity,
            price: item.price,
            customOptions: item.customOptions || []
          }))
        };
        setCart(mappedCart);
        window.dispatchEvent(new CustomEvent('cartUpdated'));
      } else {
        alert(data.message || 'Failed to remove item');
      }
    } catch (error) {
      console.error('Remove item error:', error);
      alert('Failed to remove item');
    } finally {
      setUpdating(null);
    }
  };

  const clearCart = async () => {
    if (!confirm('Are you sure you want to clear your cart?')) return;
    
    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch('/api/cart', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (data.success) {
        setCart({ items: [], totalItems: 0, totalAmount: 0 });
        window.dispatchEvent(new CustomEvent('cartUpdated'));
      } else {
        alert(data.message || 'Failed to clear cart');
      }
    } catch (error) {
      console.error('Clear cart error:', error);
      alert('Failed to clear cart');
    }
  };

  const calculateItemTotal = (item: CartItem) => {
    const product = typeof item.productId === 'string' ? null : item.productId;
    const basePrice = product ? product.price : item.price;
    const optionsPrice = item.customOptions.reduce((sum, opt) => sum + opt.price, 0);
    return (basePrice + optionsPrice) * item.quantity;
  };

  const calculateSubtotal = () => {
    if (!cart) return 0;
    return cart.items.reduce((total, item) => total + calculateItemTotal(item), 0);
  };

  const deliveryCharges = calculateSubtotal() >= 500 ? 0 : 50;
  const total = calculateSubtotal() + deliveryCharges;

  if (loading) {
    return (
      <section className="py-20 bg-cream-white min-h-screen">
        <div className="container-max section-padding">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="space-y-4">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="h-24 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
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
              Error Loading Cart
            </h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button onClick={fetchCart} className="btn-primary">
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <section className="py-20 bg-cream-white min-h-screen">
        <div className="container-max section-padding">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9m-9 0V19a2 2 0 002 2h7a2 2 0 002-2v-.5" />
              </svg>
            </div>
            <h2 className="font-playfair font-bold text-2xl text-dark-black mb-4">
              Your Cart is Empty
            </h2>
            <p className="text-gray-600 mb-6">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Link href="/products" className="btn-primary">
              Start Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-cream-white min-h-screen">
      <div className="container-max section-padding">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-playfair font-bold text-3xl text-dark-black">
            Shopping Cart ({cart.totalItems} items)
          </h1>
          <button
            onClick={clearCart}
            className="text-red-600 hover:text-red-700 font-medium"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => {
              const product = typeof item.productId === 'string' ? null : item.productId;
              if (!product) return null;
              
              return (
              <div key={product._id} className="card p-6">
                <div className="flex items-center space-x-4">
                  {/* Product Image */}
                  <div className="w-20 h-20 bg-gradient-to-br from-gold-premium/20 to-royal-green/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="text-center text-royal-green">
                      <svg className="w-8 h-8 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <Link
                      href={`/products/${product.slug}`}
                      className="font-playfair font-semibold text-lg text-dark-black hover:text-royal-green"
                    >
                      {product.name}
                    </Link>
                    <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                    
                    {/* Custom Options */}
                    {item.customOptions.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {item.customOptions.map((option, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-royal-green/10 text-royal-green text-xs rounded-full"
                          >
                            {option.name} (+₹{option.price})
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(product._id, item.quantity - 1)}
                          disabled={updating === product._id || item.quantity <= 1}
                          className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded flex items-center justify-center disabled:opacity-50"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="w-8 text-center font-medium">
                          {updating === product._id ? '...' : item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product._id, item.quantity + 1)}
                          disabled={updating === product._id}
                          className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded flex items-center justify-center disabled:opacity-50"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>

                      {/* Price and Remove */}
                      <div className="flex items-center space-x-4">
                        <span className="font-bold text-lg text-royal-green">
                          ₹{calculateItemTotal(item).toFixed(0)}
                        </span>
                        <button
                          onClick={() => removeItem(product._id)}
                          disabled={updating === product._id}
                          className="text-red-600 hover:text-red-700 disabled:opacity-50"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h3 className="font-playfair font-semibold text-xl text-dark-black mb-6">
                Order Summary
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">₹{calculateSubtotal().toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery Charges</span>
                  <span className="font-medium">
                    {deliveryCharges === 0 ? 'FREE' : `₹${deliveryCharges}`}
                  </span>
                </div>
                {deliveryCharges > 0 && (
                  <p className="text-sm text-gray-500">
                    Free delivery on orders above ₹500
                  </p>
                )}
                <hr />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-royal-green">₹{total.toFixed(0)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full btn-primary text-center block"
              >
                Proceed to Checkout
              </Link>

              <Link
                href="/products"
                className="w-full btn-outline text-center block mt-4"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
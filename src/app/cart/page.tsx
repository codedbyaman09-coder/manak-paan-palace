'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';

interface CartItem {
  _id: string;
  productId: {
    _id: string;
    name: string;
    price: number;
    mainImage: string;
    stockStatus: string;
  } | null;
  quantity: number;
  price: number;
  customOptions: {
    name: string;
    price: number;
  }[];
}

interface Cart {
  _id: string;
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
}

// Error Boundary Component
function CartErrorBoundary({ children }: { children: React.ReactNode }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const handleError = (error: ErrorEvent) => {
      console.error('Cart page error:', error);
      setHasError(true);
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  if (hasError) {
    return (
      <div className="min-h-screen bg-cream-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
          <p className="text-gray-600 mb-8">We're having trouble loading your cart. Please try refreshing the page.</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary mr-4"
          >
            Refresh Page
          </button>
          <button
            onClick={() => window.location.href = '/products'}
            className="btn-outline"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export default function CartPage() {
  return (
    <CartErrorBoundary>
      <CartPageContent />
    </CartErrorBoundary>
  );
}

function CartPageContent() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('auth-token');
    if (!token) {
      router.push('/auth/login');
      return;
    }
    
    // Check if user just placed an order
    const justOrdered = sessionStorage.getItem('justOrdered');
    if (justOrdered) {
      setShowOrderSuccess(true);
      sessionStorage.removeItem('justOrdered');
      // Hide the message after 5 seconds
      setTimeout(() => setShowOrderSuccess(false), 5000);
    }
    
    fetchCart();
  }, [router]);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem('auth-token');
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await fetch('/api/cart', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success) {
        // Ensure cart data is properly structured
        if (data.data && data.data.cart) {
          const cart = data.data.cart;
          // Filter out any invalid items
          if (cart.items) {
            cart.items = cart.items.filter((item: any) => 
              item && item.productId && item.productId._id
            );
          }
          setCart(cart);
        } else {
          setCart(null);
        }
      } else {
        console.warn('Cart fetch unsuccessful:', data.message);
        setCart(null);
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
      setCart(null);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId: string, newQuantity: number) => {
    if (newQuantity < 0 || !productId) return;
    
    setUpdating(productId);
    
    try {
      const token = localStorage.getItem('auth-token');
      if (!token) {
        setUpdating(null);
        return;
      }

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

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.success) {
        // Ensure cart data is properly structured
        if (data.data && data.data.cart) {
          const cart = data.data.cart;
          // Filter out any invalid items
          if (cart.items) {
            cart.items = cart.items.filter((item: any) => 
              item && item.productId && item.productId._id
            );
          }
          setCart(cart);
        } else {
          setCart(null);
        }
        window.dispatchEvent(new CustomEvent('cartUpdated'));
      } else {
        alert(data.message || 'Failed to update cart');
      }
    } catch (error) {
      console.error('Error updating cart:', error);
      alert('Failed to update cart');
    } finally {
      setUpdating(null);
    }
  };

  const removeItem = async (productId: string) => {
    await updateQuantity(productId, 0);
  };

  const clearCart = async () => {
    if (!confirm('Are you sure you want to clear your cart?')) return;
    
    try {
      const token = localStorage.getItem('auth-token');
      if (!token) return;

      const response = await fetch('/api/cart', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (data.success) {
        setCart(null);
        window.dispatchEvent(new CustomEvent('cartUpdated'));
      }
    } catch (error) {
      console.error('Error clearing cart:', error);
      alert('Failed to clear cart');
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-cream-white py-8">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-royal-green mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading your cart...</p>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      
      {/* Order Success Message */}
      {showOrderSuccess && (
        <div className="bg-green-50 border-l-4 border-green-400 p-4 mx-4 mt-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-green-700">
                <strong>Order placed successfully!</strong> Your delicious paan will be delivered in 45-60 minutes. 
                <span className="block mt-1">You can track your order in the Orders section.</span>
              </p>
            </div>
          </div>
        </div>
      )}

      <main className="min-h-screen bg-cream-white py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-3xl font-playfair font-bold text-royal-green mb-8">Shopping Cart</h1>

          {!cart || cart.items.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9m-9 0V19a2 2 0 002 2h7a2 2 0 002-2v-.5" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                {showOrderSuccess ? 'Order Placed Successfully!' : 'Your cart is empty'}
              </h2>
              <p className="text-gray-600 mb-8">
                {showOrderSuccess 
                  ? 'Your cart has been cleared after placing your order. Ready to order more delicious paan?'
                  : 'Add some delicious paan to your cart to get started!'
                }
              </p>
              <button
                onClick={() => router.push('/products')}
                className="btn-primary"
              >
                {showOrderSuccess ? 'Order More Paan' : 'Browse Products'}
              </button>
              {showOrderSuccess && (
                <button
                  onClick={() => router.push('/orders')}
                  className="btn-outline ml-4"
                >
                  View My Orders
                </button>
              )}
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold">Cart Items ({cart.totalItems})</h2>
                    <button
                      onClick={clearCart}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Clear Cart
                    </button>
                  </div>

                  <div className="space-y-4">
                    {cart.items.map((item) => {
                      // Safety check for item and productId
                      if (!item || !item.productId) {
                        return null;
                      }

                      return (
                        <div key={item._id} className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 p-4 border border-gray-200 rounded-lg">
                          {/* Product Image and Info Group */}
                          <div className="flex items-center space-x-4 w-full sm:flex-1">
                            {/* Product Image */}
                            <div className="relative w-20 h-20 flex-shrink-0">
                              <Image
                                src={item.productId?.mainImage || '/placeholder-product.svg'}
                                alt={item.productId?.name || 'Product'}
                                fill
                                className="object-cover rounded-lg"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.src = '/placeholder-product.svg';
                                }}
                              />
                            </div>

                            {/* Product Details */}
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-900 truncate">{item.productId?.name || 'Unknown Product'}</h3>
                              <p className="text-sm text-gray-600">₹{item.price || 0} each</p>
                              {item.customOptions && item.customOptions.length > 0 && (
                                <div className="text-xs text-gray-500 mt-1 line-clamp-1">
                                  {item.customOptions.map(opt => `${opt.name}`).join(', ')}
                                </div>
                              )}
                              <p className="text-xs text-gray-500 mt-1">
                                <span className={`font-medium ${
                                  item.productId?.stockStatus === 'In Stock' ? 'text-green-600' : 'text-red-600'
                                }`}>
                                  {item.productId?.stockStatus || 'Unknown'}
                                </span>
                              </p>
                            </div>
                          </div>

                          {/* Controls and Price Group */}
                          <div className="flex items-center justify-between w-full sm:w-auto sm:space-x-6 pt-4 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                            {/* Quantity Controls */}
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => updateQuantity(item.productId?._id || '', item.quantity - 1)}
                                disabled={updating === item.productId?._id || item.quantity <= 1}
                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50"
                              >
                                -
                              </button>
                              <span className="w-8 text-center font-medium">
                                {updating === item.productId?._id ? '...' : item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.productId?._id || '', item.quantity + 1)}
                                disabled={updating === item.productId?._id || item.productId?.stockStatus === 'Out of Stock'}
                                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50"
                              >
                                +
                              </button>
                            </div>

                            {/* Item Total */}
                            <div className="text-right">
                              <p className="font-semibold text-royal-green">
                                ₹{((item.price + (item.customOptions?.reduce((sum, opt) => sum + opt.price, 0) || 0)) * item.quantity).toFixed(0)}
                              </p>
                              <button
                                onClick={() => removeItem(item.productId?._id || '')}
                                disabled={updating === item.productId?._id}
                                className="text-red-600 hover:text-red-800 text-xs font-medium"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    }).filter(Boolean)}
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                  <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span>Subtotal ({cart.totalItems} items)</span>
                      <span>₹{cart.totalAmount.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Charges</span>
                      <span className="text-green-600">
                        {cart.totalAmount >= 300 ? 'FREE' : '₹40'}
                      </span>
                    </div>
                    <hr />
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span className="text-royal-green">
                        ₹{(cart.totalAmount + (cart.totalAmount >= 300 ? 0 : 40)).toFixed(0)}
                      </span>
                    </div>
                  </div>

                  {cart.totalAmount < 300 && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-6">
                      <p className="text-sm text-yellow-800">
                        Add ₹{(300 - cart.totalAmount).toFixed(0)} more for free delivery!
                      </p>
                    </div>
                  )}

                  <button
                    onClick={() => router.push('/checkout')}
                    className="w-full btn-primary mb-4"
                  >
                    Proceed to Checkout
                  </button>

                  <button
                    onClick={() => router.push('/products')}
                    className="w-full btn-outline"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
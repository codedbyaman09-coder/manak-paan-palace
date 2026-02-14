'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Product {
  _id: string;
  name: string;
  price: number;
  mainImage: string;
  category: string;
  slug: string;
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

export default function CheckoutPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    deliveryAddress: {
      street: '',
      city: '',
      state: '',
      pincode: '',
      landmark: ''
    },
    paymentMethod: 'Cash on Delivery',
    specialInstructions: ''
  });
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
        const cartData = data.data.cart;
        if (cartData.items.length === 0) {
          router.push('/cart');
          return;
        }
        
        // Ensure items have proper product data
        const mappedCart = {
          ...cartData,
          items: cartData.items.map((item: any) => ({
            productId: typeof item.productId === 'string' 
              ? { _id: item.productId, name: 'Unknown', price: item.price, mainImage: '', category: '', slug: '' }
              : item.productId,
            quantity: item.quantity,
            price: item.price,
            customOptions: item.customOptions || []
          }))
        };
        setCart(mappedCart);
      } else {
        router.push('/cart');
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
      router.push('/cart');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name.startsWith('deliveryAddress.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        deliveryAddress: {
          ...prev.deliveryAddress,
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const token = localStorage.getItem('auth-token');
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        // Redirect to success page with order details
        router.push(`/order-success?orderId=${data.order.orderId}`);
      } else {
        alert(data.message || 'Failed to place order');
      }
    } catch (error) {
      console.error('Order submission error:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section className="py-20 bg-cream-white min-h-screen">
        <div className="container-max section-padding">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="h-64 bg-gray-200 rounded-lg"></div>
              </div>
              <div className="h-96 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!cart) {
    return null;
  }

  return (
    <section className="py-20 bg-cream-white min-h-screen">
      <div className="container-max section-padding">
        <h1 className="font-playfair font-bold text-3xl text-dark-black mb-8">
          Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Checkout Form */}
            <div className="space-y-6">
              {/* Delivery Address */}
              <div className="card p-6">
                <h3 className="font-playfair font-semibold text-xl text-dark-black mb-4">
                  Delivery Address
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-dark-black mb-2">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      name="deliveryAddress.street"
                      value={formData.deliveryAddress.street}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                      placeholder="Enter your street address"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-black mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="deliveryAddress.city"
                      value={formData.deliveryAddress.city}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                      placeholder="Enter city"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-black mb-2">
                      State *
                    </label>
                    <input
                      type="text"
                      name="deliveryAddress.state"
                      value={formData.deliveryAddress.state}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                      placeholder="Enter state"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-black mb-2">
                      Pincode *
                    </label>
                    <input
                      type="text"
                      name="deliveryAddress.pincode"
                      value={formData.deliveryAddress.pincode}
                      onChange={handleInputChange}
                      required
                      pattern="[1-9][0-9]{5}"
                      className="input-field"
                      placeholder="Enter 6-digit pincode"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-black mb-2">
                      Landmark
                    </label>
                    <input
                      type="text"
                      name="deliveryAddress.landmark"
                      value={formData.deliveryAddress.landmark}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Enter landmark (optional)"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="card p-6">
                <h3 className="font-playfair font-semibold text-xl text-dark-black mb-4">
                  Payment Method
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash on Delivery"
                      checked={formData.paymentMethod === 'Cash on Delivery'}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-royal-green border-gray-300 focus:ring-royal-green"
                    />
                    <div className="ml-3">
                      <div className="font-medium text-dark-black">Cash on Delivery</div>
                      <div className="text-sm text-gray-600">Pay when your order arrives</div>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="UPI"
                      checked={formData.paymentMethod === 'UPI'}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-royal-green border-gray-300 focus:ring-royal-green"
                    />
                    <div className="ml-3">
                      <div className="font-medium text-dark-black">UPI Payment</div>
                      <div className="text-sm text-gray-600">Pay using UPI apps like GPay, PhonePe</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Special Instructions */}
              <div className="card p-6">
                <h3 className="font-playfair font-semibold text-xl text-dark-black mb-4">
                  Special Instructions
                </h3>
                <textarea
                  name="specialInstructions"
                  value={formData.specialInstructions}
                  onChange={handleInputChange}
                  rows={3}
                  className="input-field"
                  placeholder="Any special instructions for your order (optional)"
                />
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="card p-6 sticky top-24">
                <h3 className="font-playfair font-semibold text-xl text-dark-black mb-6">
                  Order Summary
                </h3>

                {/* Order Items */}
                <div className="space-y-4 mb-6">
                  {cart.items.map((item) => {
                    const product = typeof item.productId === 'string' ? null : item.productId;
                    if (!product) return null;
                    
                    return (
                    <div key={product._id} className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-gold-premium/20 to-royal-green/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-royal-green" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-dark-black">{product.name}</div>
                        <div className="text-sm text-gray-600">
                          Qty: {item.quantity}
                          {item.customOptions.length > 0 && (
                            <span className="ml-2">
                              ({item.customOptions.map(opt => opt.name).join(', ')})
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="font-medium text-royal-green">
                        ₹{calculateItemTotal(item).toFixed(0)}
                      </div>
                    </div>
                    );
                  })}
                </div>

                {/* Pricing */}
                <div className="space-y-3 mb-6">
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

                {/* Place Order Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  {submitting ? (
                    <>
                      <div className="loading-spinner w-5 h-5"></div>
                      <span>Placing Order...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Place Order</span>
                    </>
                  )}
                </button>

                <p className="text-sm text-gray-500 text-center mt-4">
                  By placing this order, you agree to our terms and conditions.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
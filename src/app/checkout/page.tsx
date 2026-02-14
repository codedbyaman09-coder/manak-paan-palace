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
  };
  quantity: number;
  price: number;
  customOptions: {
    name: string;
    price: number;
  }[];
}

interface Cart {
  items: CartItem[];
  totalItems: number;
  totalAmount: number;
}

interface DeliveryAddress {
  name: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
}

export default function CheckoutPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState<DeliveryAddress>({
    name: '',
    phone: '',
    street: '',
    city: 'Delhi',
    state: 'Delhi',
    pincode: '',
    landmark: ''
  });
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('auth-token');
    if (!token) {
      router.push('/auth/login');
      return;
    }
    
    fetchCart();
    loadUserData();
  }, [router]);

  const loadUserData = () => {
    const userData = localStorage.getItem('user-data');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setDeliveryAddress(prev => ({
          ...prev,
          name: user.name || '',
          phone: user.phone || ''
        }));
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  };

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem('auth-token');
      if (!token) return;

      const response = await fetch('/api/cart', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (data.success && data.data && data.data.cart && data.data.cart.items && data.data.cart.items.length > 0) {
        setCart(data.data.cart);
      } else {
        // Redirect to cart if no items
        router.push('/cart');
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
      router.push('/cart');
    } finally {
      setLoading(false);
    }
  };

  const handleAddressChange = (field: keyof DeliveryAddress, value: string) => {
    setDeliveryAddress(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    if (!deliveryAddress.name.trim()) {
      alert('Please enter your name');
      return false;
    }
    if (!deliveryAddress.phone.trim() || !/^[6-9]\d{9}$/.test(deliveryAddress.phone)) {
      alert('Please enter a valid phone number');
      return false;
    }
    if (!deliveryAddress.street.trim()) {
      alert('Please enter your street address');
      return false;
    }
    if (!deliveryAddress.pincode.trim() || !/^\d{6}$/.test(deliveryAddress.pincode)) {
      alert('Please enter a valid 6-digit pincode');
      return false;
    }
    return true;
  };

  const placeOrder = async () => {
    if (!validateForm()) return;
    if (!cart || cart.items.length === 0) return;

    setPlacing(true);

    try {
      const token = localStorage.getItem('auth-token');
      if (!token) return;

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          deliveryAddress,
          paymentMethod,
          specialInstructions,
          useCartItems: true
        })
      });

      const data = await response.json();
      if (data.success) {
        // Show success message
        setShowSuccess(true);
        
        // Set flag for cart page to show success message
        sessionStorage.setItem('justOrdered', 'true');
        
        // Wait 3 seconds then redirect to cart page
        setTimeout(() => {
          router.push('/cart');
        }, 3000);
      } else {
        alert(data.message || 'Failed to place order');
      }
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order');
    } finally {
      setPlacing(false);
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
              <p className="mt-4 text-gray-600">Loading checkout...</p>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-cream-white py-8">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">No items to checkout</h1>
            <button
              onClick={() => router.push('/products')}
              className="btn-primary"
            >
              Browse Products
            </button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const deliveryCharge = cart.totalAmount >= 300 ? 0 : 40;
  const totalAmount = cart.totalAmount + deliveryCharge;

  return (
    <>
      <Header />
      
      {/* Success Message Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md mx-4 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-royal-green mb-2">Order Placed Successfully!</h2>
            <p className="text-gray-600 mb-4">
              Your delicious paan will be delivered in 45-60 minutes.
            </p>
            <div className="text-sm text-gray-500">
              Redirecting to cart page...
            </div>
            <div className="mt-4">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-royal-green mx-auto"></div>
            </div>
          </div>
        </div>
      )}

      <main className="min-h-screen bg-cream-white py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <h1 className="text-3xl font-playfair font-bold text-royal-green mb-8">Checkout</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Delivery Address */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4">Delivery Address</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={deliveryAddress.name}
                      onChange={(e) => handleAddressChange('name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-transparent"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={deliveryAddress.phone}
                      onChange={(e) => handleAddressChange('phone', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-transparent"
                      placeholder="10-digit mobile number"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      value={deliveryAddress.street}
                      onChange={(e) => handleAddressChange('street', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-transparent"
                      placeholder="House no, Building, Street, Area"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      value={deliveryAddress.city}
                      onChange={(e) => handleAddressChange('city', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      State *
                    </label>
                    <input
                      type="text"
                      value={deliveryAddress.state}
                      onChange={(e) => handleAddressChange('state', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pincode *
                    </label>
                    <input
                      type="text"
                      value={deliveryAddress.pincode}
                      onChange={(e) => handleAddressChange('pincode', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-transparent"
                      placeholder="6-digit pincode"
                      maxLength={6}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Landmark (Optional)
                    </label>
                    <input
                      type="text"
                      value={deliveryAddress.landmark}
                      onChange={(e) => handleAddressChange('landmark', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-transparent"
                      placeholder="Nearby landmark"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
                <div className="space-y-3">
                  <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium">Cash on Delivery</div>
                      <div className="text-sm text-gray-600">Pay when your order arrives</div>
                    </div>
                  </label>
                  <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 opacity-50">
                    <input
                      type="radio"
                      name="payment"
                      value="online"
                      disabled
                      className="mr-3"
                    />
                    <div>
                      <div className="font-medium">Online Payment</div>
                      <div className="text-sm text-gray-600">UPI, Cards, Net Banking (Coming Soon)</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Special Instructions */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4">Special Instructions</h2>
                <textarea
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-transparent"
                  rows={3}
                  placeholder="Any special instructions for your order (optional)"
                  maxLength={500}
                />
                <div className="text-sm text-gray-500 mt-1">
                  {specialInstructions.length}/500 characters
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                
                {/* Order Items */}
                <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                  {cart.items.map((item) => (
                    <div key={item._id} className="flex items-center space-x-3">
                      <div className="relative w-12 h-12 flex-shrink-0">
                        <Image
                          src={item.productId.mainImage || '/placeholder-product.svg'}
                          alt={item.productId.name}
                          fill
                          className="object-cover rounded"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = '/placeholder-product.svg';
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {item.productId.name}
                        </p>
                        <p className="text-xs text-gray-600">
                          Qty: {item.quantity} × ₹{item.price}
                        </p>
                      </div>
                      <div className="text-sm font-medium text-royal-green">
                        ₹{((item.price + item.customOptions.reduce((sum, opt) => sum + opt.price, 0)) * item.quantity).toFixed(0)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pricing */}
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal ({cart.totalItems} items)</span>
                    <span>₹{cart.totalAmount.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Delivery Charges</span>
                    <span className={deliveryCharge === 0 ? 'text-green-600' : ''}>
                      {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                    </span>
                  </div>
                  <hr />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span className="text-royal-green">₹{totalAmount.toFixed(0)}</span>
                  </div>
                </div>

                {/* Estimated Delivery */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6">
                  <div className="text-sm text-green-800">
                    <div className="font-medium">Estimated Delivery</div>
                    <div>45-60 minutes</div>
                  </div>
                </div>

                {/* Place Order Button */}
                <button
                  onClick={placeOrder}
                  disabled={placing}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {placing ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="loading-spinner w-4 h-4"></div>
                      <span>Placing Order...</span>
                    </div>
                  ) : (
                    `Place Order - ₹${totalAmount.toFixed(0)}`
                  )}
                </button>

                <div className="text-xs text-gray-500 text-center mt-3">
                  By placing this order, you agree to our terms and conditions
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
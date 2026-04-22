'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';

interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  customOptions: {
    name: string;
    price: number;
  }[];
}

interface Order {
  _id: string;
  orderId: string;
  items: OrderItem[];
  totalAmount: number;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  deliveryAddress: {
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    landmark?: string;
  };
  estimatedDeliveryTime: string;
  actualDeliveryTime?: string;
  specialInstructions?: string;
  createdAt: string;
  updatedAt: string;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('auth-token');
    if (!token) {
      router.push('/auth/login');
      return;
    }
    
    fetchOrders();
  }, [router, selectedStatus]);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('auth-token');
      if (!token) return;

      const url = selectedStatus === 'all' 
        ? '/api/orders' 
        : `/api/orders?status=${selectedStatus}`;

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (data.success) {
        setOrders(data.data.orders);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'preparing': return 'bg-orange-100 text-orange-800';
      case 'ready': return 'bg-purple-100 text-purple-800';
      case 'out for delivery': return 'bg-indigo-100 text-indigo-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-cream-white py-8">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-royal-green mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading your orders...</p>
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
      <main className="min-h-screen bg-cream-white py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-playfair font-bold text-royal-green">My Orders</h1>
            
            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-royal-green focus:border-transparent"
            >
              <option value="all">All Orders</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Preparing">Preparing</option>
              <option value="Ready">Ready</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 12H6L5 9z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">No orders found</h2>
              <p className="text-gray-600 mb-8">
                {selectedStatus === 'all' 
                  ? "You haven't placed any orders yet." 
                  : `No orders with status "${selectedStatus}" found.`}
              </p>
              <button
                onClick={() => router.push('/products')}
                className="btn-primary"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  {/* Order Header */}
                  <div className="bg-gray-50 px-6 py-4 border-b">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg truncate">Order #{order.orderId}</h3>
                        <p className="text-sm text-gray-600">
                          Placed on {formatDate(order.createdAt)}
                        </p>
                      </div>
                      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`px-2 py-1 rounded-full text-[10px] sm:text-xs font-medium ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-[10px] sm:text-xs font-medium ${getPaymentStatusColor(order.paymentStatus)}`}>
                            {order.paymentStatus}
                          </span>
                        </div>
                        <p className="font-bold text-royal-green text-lg sm:text-base">₹{order.totalAmount.toFixed(0)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="px-6 py-4">
                    <div className="space-y-3">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center space-x-4">
                          <div className="relative w-16 h-16 flex-shrink-0 bg-gray-100 rounded-lg">
                            <div className="w-full h-full bg-gradient-to-br from-gold-premium/20 to-royal-green/20 flex items-center justify-center rounded-lg">
                              <span className="text-2xl">🥬</span>
                            </div>
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{item.name}</h4>
                            <p className="text-sm text-gray-600">
                              Quantity: {item.quantity} × ₹{item.price}
                            </p>
                            {item.customOptions.length > 0 && (
                              <p className="text-xs text-gray-500">
                                Options: {item.customOptions.map(opt => `${opt.name} (+₹${opt.price})`).join(', ')}
                              </p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-royal-green">
                              ₹{((item.price + item.customOptions.reduce((sum, opt) => sum + opt.price, 0)) * item.quantity).toFixed(0)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Order Details */}
                  <div className="px-6 py-4 bg-gray-50 border-t">
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Delivery Address */}
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Delivery Address</h4>
                        <div className="text-sm text-gray-600">
                          <p>{order.deliveryAddress.name}</p>
                          <p>{order.deliveryAddress.phone}</p>
                          <p>{order.deliveryAddress.street}</p>
                          <p>{order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}</p>
                          {order.deliveryAddress.landmark && (
                            <p>Landmark: {order.deliveryAddress.landmark}</p>
                          )}
                        </div>
                      </div>

                      {/* Order Info */}
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Order Information</h4>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>Payment Method: {order.paymentMethod.toUpperCase()}</p>
                          <p>Estimated Delivery: {formatDate(order.estimatedDeliveryTime)}</p>
                          {order.actualDeliveryTime && (
                            <p>Delivered At: {formatDate(order.actualDeliveryTime)}</p>
                          )}
                          {order.specialInstructions && (
                            <p>Special Instructions: {order.specialInstructions}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Order Actions */}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t">
                      <div className="text-sm text-gray-600">
                        Last updated: {formatDate(order.updatedAt)}
                      </div>
                      <div className="flex space-x-3">
                        {order.status === 'Delivered' && (
                          <button className="text-royal-green hover:text-royal-green/80 text-sm font-medium">
                            Reorder
                          </button>
                        )}
                        {['Pending', 'Confirmed'].includes(order.status) && (
                          <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                            Cancel Order
                          </button>
                        )}
                        <button className="text-royal-green hover:text-royal-green/80 text-sm font-medium">
                          Track Order
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
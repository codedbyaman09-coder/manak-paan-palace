'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function OrderSuccessContent() {
  const [whatsappMessage, setWhatsappMessage] = useState('');
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  useEffect(() => {
    if (orderId) {
      // Generate WhatsApp message for the order
      const message = `Hi! I just placed an order (${orderId}) on Manak Paan Palace website. Please confirm my order details. Thank you!`;
      setWhatsappMessage(encodeURIComponent(message));
    }
  }, [orderId]);

  const handleWhatsAppClick = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+919876543210';
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace('+', '')}?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-20 bg-cream-white min-h-screen">
      <div className="container-max section-padding">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="w-24 h-24 mx-auto mb-8 bg-green-100 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Success Message */}
          <h1 className="font-playfair font-bold text-3xl lg:text-4xl text-dark-black mb-4">
            Order Placed Successfully! 🎉
          </h1>
          
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Thank you for choosing Manak Paan Palace! Your order has been received and is being processed.
          </p>

          {/* Order ID */}
          {orderId && (
            <div className="card p-6 mb-8">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <svg className="w-6 h-6 text-royal-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="font-playfair font-semibold text-xl text-dark-black">
                  Order Details
                </h3>
              </div>
              <div className="text-center">
                <p className="text-gray-600 mb-2">Your Order ID</p>
                <p className="font-mono text-2xl font-bold text-royal-green bg-royal-green/10 px-4 py-2 rounded-lg inline-block">
                  {orderId}
                </p>
              </div>
            </div>
          )}

          {/* Next Steps */}
          <div className="card p-6 mb-8">
            <h3 className="font-playfair font-semibold text-xl text-dark-black mb-4">
              What happens next?
            </h3>
            <div className="space-y-4 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-royal-green text-cream-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-medium text-dark-black">Order Confirmation</h4>
                  <p className="text-gray-600 text-sm">We'll send you a WhatsApp message to confirm your order details.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-royal-green text-cream-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-medium text-dark-black">Preparation</h4>
                  <p className="text-gray-600 text-sm">Our expert team will start preparing your fresh paan order.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-royal-green text-cream-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-medium text-dark-black">Delivery</h4>
                  <p className="text-gray-600 text-sm">Your order will be delivered fresh to your doorstep within 45 minutes.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={handleWhatsAppClick}
              className="w-full btn-primary flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              <span>Confirm Order on WhatsApp</span>
            </button>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/orders"
                className="flex-1 btn-outline text-center"
              >
                View My Orders
              </Link>
              <Link
                href="/products"
                className="flex-1 btn-outline text-center"
              >
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mt-12 p-6 bg-royal-green/5 rounded-2xl border border-royal-green/20">
            <h4 className="font-playfair font-semibold text-lg text-dark-black mb-4">
              Need Help?
            </h4>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm">
              <a
                href="tel:+919876543210"
                className="flex items-center space-x-2 text-royal-green hover:text-gold-premium"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+91 98765 43210</span>
              </a>
              <a
                href="mailto:orders@manakpaanpalace.com"
                className="flex items-center space-x-2 text-royal-green hover:text-gold-premium"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>orders@manakpaanpalace.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <section className="py-20 bg-cream-white min-h-screen">
        <div className="container-max section-padding">
          <div className="max-w-2xl mx-auto text-center">
            <div className="animate-pulse">
              <div className="w-24 h-24 mx-auto mb-8 bg-gray-200 rounded-full"></div>
              <div className="h-8 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    }>
      <OrderSuccessContent />
    </Suspense>
  );
}
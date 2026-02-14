import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import { requireAuth } from '@/lib/auth';
import { createRazorpayOrder, createStripePaymentIntent } from '@/lib/payment';

export const runtime = 'nodejs';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    const user = requireAuth(request);
    const body = await request.json();
    const { orderId, gateway, currency = 'INR' } = body;

    // Validation
    if (!orderId || !gateway) {
      return NextResponse.json(
        { success: false, message: 'Order ID and gateway are required' },
        { status: 400 }
      );
    }

    if (!['razorpay', 'stripe'].includes(gateway)) {
      return NextResponse.json(
        { success: false, message: 'Invalid payment gateway' },
        { status: 400 }
      );
    }

    // Find the order
    const order = await Order.findOne({ 
      orderId,
      customer: user.mongoId 
    });

    if (!order) {
      return NextResponse.json(
        { success: false, message: 'Order not found' },
        { status: 404 }
      );
    }

    if (order.paymentStatus === 'Paid') {
      return NextResponse.json(
        { success: false, message: 'Order already paid' },
        { status: 400 }
      );
    }

    let paymentIntent;

    try {
      if (gateway === 'razorpay') {
        paymentIntent = await createRazorpayOrder(
          order.orderSummary.total,
          currency,
          orderId
        );
      } else if (gateway === 'stripe') {
        paymentIntent = await createStripePaymentIntent(
          order.orderSummary.total,
          currency.toLowerCase(),
          orderId
        );
      }

      // Update order with payment intent
      order.paymentGateway = gateway;
      order.paymentIntentId = paymentIntent!.id;
      await order.save();

      return NextResponse.json({
        success: true,
        paymentIntent,
        order: {
          orderId: order.orderId,
          amount: order.orderSummary.total,
          currency
        }
      });

    } catch (paymentError: any) {
      console.error('Payment creation error:', paymentError);
      return NextResponse.json(
        { success: false, message: 'Failed to create payment intent' },
        { status: 500 }
      );
    }

  } catch (error: any) {
    console.error('Payment creation error:', error);
    
    if (error.message === 'Authentication required') {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import Cart from '@/models/Cart';
import { requireAuth } from '@/lib/auth';
import { verifyRazorpayPayment, verifyStripePayment } from '@/lib/payment';
import mongoose from 'mongoose';

export const runtime = 'nodejs';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    const user = requireAuth(request);
    const body = await request.json();
    const { 
      orderId, 
      paymentId, 
      signature, 
      gateway,
      paymentIntentId 
    } = body;

    // Validation
    if (!orderId || !gateway) {
      return NextResponse.json(
        { success: false, message: 'Order ID and gateway are required' },
        { status: 400 }
      );
    }

    // Find the order
    const order = await Order.findOne({ 
      orderId,
      customer: new mongoose.Types.ObjectId(user.mongoId)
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

    let verification;

    try {
      if (gateway === 'razorpay') {
        if (!paymentId || !signature) {
          return NextResponse.json(
            { success: false, message: 'Payment ID and signature are required for Razorpay' },
            { status: 400 }
          );
        }
        verification = await verifyRazorpayPayment(paymentId, order.paymentIntentId!, signature);
      } else if (gateway === 'stripe') {
        if (!paymentIntentId) {
          return NextResponse.json(
            { success: false, message: 'Payment Intent ID is required for Stripe' },
            { status: 400 }
          );
        }
        verification = await verifyStripePayment(paymentIntentId);
      } else {
        return NextResponse.json(
          { success: false, message: 'Invalid payment gateway' },
          { status: 400 }
        );
      }

      if (verification.success) {
        // Update order status
        order.paymentStatus = 'Paid';
        order.orderStatus = 'Confirmed';
        order.transactionId = verification.transactionId;
        await order.save();

        // Clear user's cart
        await Cart.findOneAndDelete({ user: new mongoose.Types.ObjectId(user.mongoId) });

        // Send confirmation (WhatsApp, Email, etc.)
        // This would be implemented based on your notification system

        return NextResponse.json({
          success: true,
          message: 'Payment verified successfully',
          order: {
            orderId: order.orderId,
            paymentStatus: order.paymentStatus,
            orderStatus: order.orderStatus,
            transactionId: order.transactionId
          }
        });
      } else {
        // Payment verification failed
        order.paymentStatus = 'Failed';
        await order.save();

        return NextResponse.json(
          { success: false, message: 'Payment verification failed' },
          { status: 400 }
        );
      }

    } catch (verificationError: any) {
      console.error('Payment verification error:', verificationError);
      
      // Mark payment as failed
      order.paymentStatus = 'Failed';
      await order.save();

      return NextResponse.json(
        { success: false, message: 'Payment verification failed' },
        { status: 500 }
      );
    }

  } catch (error: any) {
    console.error('Payment verification error:', error);
    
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
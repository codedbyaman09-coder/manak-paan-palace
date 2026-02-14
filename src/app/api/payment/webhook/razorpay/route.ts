import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import crypto from 'crypto';

export const runtime = 'nodejs';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    const body = await request.text();
    const signature = request.headers.get('x-razorpay-signature');

    if (!signature) {
      return NextResponse.json(
        { success: false, message: 'Missing signature' },
        { status: 400 }
      );
    }

    // Verify webhook signature
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET!)
      .update(body)
      .digest('hex');

    if (signature !== expectedSignature) {
      console.error('Invalid webhook signature');
      return NextResponse.json(
        { success: false, message: 'Invalid signature' },
        { status: 400 }
      );
    }

    const event = JSON.parse(body);
    
    switch (event.event) {
      case 'payment.captured':
        await handlePaymentCaptured(event.payload.payment.entity);
        break;
      
      case 'payment.failed':
        await handlePaymentFailed(event.payload.payment.entity);
        break;
      
      case 'refund.created':
        await handleRefundCreated(event.payload.refund.entity);
        break;
      
      default:
        console.log(`Unhandled event type: ${event.event}`);
    }

    return NextResponse.json({ success: true });

  } catch (error: any) {
    console.error('Razorpay webhook error:', error);
    return NextResponse.json(
      { success: false, message: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}

async function handlePaymentCaptured(payment: any) {
  try {
    const order = await Order.findOne({ 
      paymentIntentId: payment.order_id 
    });

    if (order) {
      order.paymentStatus = 'Paid';
      order.orderStatus = 'Confirmed';
      order.transactionId = payment.id;
      await order.save();
      
      console.log(`Payment captured for order: ${order.orderId}`);
    }
  } catch (error) {
    console.error('Error handling payment captured:', error);
  }
}

async function handlePaymentFailed(payment: any) {
  try {
    const order = await Order.findOne({ 
      paymentIntentId: payment.order_id 
    });

    if (order) {
      order.paymentStatus = 'Failed';
      await order.save();
      
      console.log(`Payment failed for order: ${order.orderId}`);
    }
  } catch (error) {
    console.error('Error handling payment failed:', error);
  }
}

async function handleRefundCreated(refund: any) {
  try {
    const order = await Order.findOne({ 
      transactionId: refund.payment_id 
    });

    if (order) {
      order.paymentStatus = refund.amount === order.orderSummary.total * 100 
        ? 'Refunded' 
        : 'Partially Refunded';
      order.refundId = refund.id;
      order.refundAmount = refund.amount / 100;
      await order.save();
      
      console.log(`Refund processed for order: ${order.orderId}`);
    }
  } catch (error) {
    console.error('Error handling refund created:', error);
  }
}
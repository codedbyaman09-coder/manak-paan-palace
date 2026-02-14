import Razorpay from 'razorpay';
import Stripe from 'stripe';

// Razorpay Configuration
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

// Stripe Configuration
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16',
});

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
  gateway: 'razorpay' | 'stripe' | 'paypal';
}

export interface PaymentVerification {
  success: boolean;
  transactionId: string;
  amount: number;
  currency: string;
  gateway: string;
}

// Razorpay Payment Creation
export async function createRazorpayOrder(amount: number, currency: string = 'INR', orderId: string): Promise<PaymentIntent> {
  try {
    const options = {
      amount: amount * 100, // Convert to paise
      currency,
      receipt: orderId,
      payment_capture: 1,
    };

    const order = await razorpay.orders.create(options);
    
    return {
      id: order.id,
      amount: Number(order.amount) / 100,
      currency: order.currency,
      status: order.status,
      gateway: 'razorpay',
    };
  } catch (error: any) {
    console.error('Razorpay order creation failed:', error);
    throw new Error(`Payment creation failed: ${error.message}`);
  }
}

// Stripe Payment Intent Creation
export async function createStripePaymentIntent(amount: number, currency: string = 'usd', orderId: string): Promise<PaymentIntent> {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // Convert to cents
      currency,
      metadata: {
        orderId,
      },
      automatic_payment_methods: {
        enabled: true,
      },
    });

    return {
      id: paymentIntent.id,
      amount: paymentIntent.amount / 100,
      currency: paymentIntent.currency,
      status: paymentIntent.status,
      gateway: 'stripe',
    };
  } catch (error: any) {
    console.error('Stripe payment intent creation failed:', error);
    throw new Error(`Payment creation failed: ${error.message}`);
  }
}

// Razorpay Payment Verification
export async function verifyRazorpayPayment(
  paymentId: string,
  orderId: string,
  signature: string
): Promise<PaymentVerification> {
  try {
    const crypto = require('crypto');
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    const isValid = expectedSignature === signature;
    
    if (isValid) {
      const payment = await razorpay.payments.fetch(paymentId);
      return {
        success: true,
        transactionId: paymentId,
        amount: Number(payment.amount) / 100,
        currency: payment.currency,
        gateway: 'razorpay',
      };
    }

    return {
      success: false,
      transactionId: paymentId,
      amount: 0,
      currency: 'INR',
      gateway: 'razorpay',
    };
  } catch (error: any) {
    console.error('Razorpay verification failed:', error);
    return {
      success: false,
      transactionId: paymentId,
      amount: 0,
      currency: 'INR',
      gateway: 'razorpay',
    };
  }
}

// Stripe Payment Verification
export async function verifyStripePayment(paymentIntentId: string): Promise<PaymentVerification> {
  try {
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    
    return {
      success: paymentIntent.status === 'succeeded',
      transactionId: paymentIntent.id,
      amount: paymentIntent.amount / 100,
      currency: paymentIntent.currency,
      gateway: 'stripe',
    };
  } catch (error: any) {
    console.error('Stripe verification failed:', error);
    return {
      success: false,
      transactionId: paymentIntentId,
      amount: 0,
      currency: 'usd',
      gateway: 'stripe',
    };
  }
}

// Refund Processing
export async function processRefund(
  transactionId: string,
  amount: number,
  gateway: 'razorpay' | 'stripe'
): Promise<{ success: boolean; refundId?: string; error?: string }> {
  try {
    if (gateway === 'razorpay') {
      const refund = await razorpay.payments.refund(transactionId, {
        amount: amount * 100,
      });
      return {
        success: true,
        refundId: refund.id,
      };
    } else if (gateway === 'stripe') {
      const refund = await stripe.refunds.create({
        payment_intent: transactionId,
        amount: amount * 100,
      });
      return {
        success: true,
        refundId: refund.id,
      };
    }

    return {
      success: false,
      error: 'Unsupported payment gateway',
    };
  } catch (error: any) {
    console.error('Refund processing failed:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

// PayPal Configuration (Basic)
export async function createPayPalOrder(amount: number, currency: string = 'USD', orderId: string) {
  // PayPal SDK integration would go here
  // This is a placeholder for PayPal implementation
  return {
    id: `paypal_${orderId}`,
    amount,
    currency,
    status: 'created',
    gateway: 'paypal' as const,
  };
}

export async function verifyPayPalPayment(paymentId: string): Promise<PaymentVerification> {
  // PayPal verification would go here
  return {
    success: false,
    transactionId: paymentId,
    amount: 0,
    currency: 'USD',
    gateway: 'paypal',
  };
}
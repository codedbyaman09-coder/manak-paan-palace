import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import { requireAuth, requireAdmin } from '@/lib/auth';

export const runtime = 'nodejs';

// GET - Fetch single order
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const user = requireAuth(request);
    const { id } = await context.params;

    // Build query based on user role
    let query: any = {
      $or: [
        { orderId: id },
        { _id: id }
      ]
    };

    // If not admin, only show user's own orders
    if (user.role !== 'admin') {
      query.customer = user.mongoId;
    }

    const order = await Order.findOne(query)
      .populate({
        path: 'items.product',
        select: 'name mainImage category slug'
      })
      .populate({
        path: 'customer',
        select: 'name email phone'
      });

    if (!order) {
      return NextResponse.json(
        { success: false, message: 'Order not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      order
    });

  } catch (error: any) {
    console.error('Order fetch error:', error);
    
    if (error.message === 'Authentication required') {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to fetch order' },
      { status: 500 }
    );
  }
}

// PUT - Update order (admin only)
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    requireAdmin(request);
    const { id } = await context.params;
    const body = await request.json();

    const order = await Order.findOne({
      $or: [
        { orderId: id },
        { _id: id }
      ]
    });

    if (!order) {
      return NextResponse.json(
        { success: false, message: 'Order not found' },
        { status: 404 }
      );
    }

    // Update allowed fields
    const allowedUpdates = [
      'orderStatus',
      'paymentStatus',
      'adminNotes',
      'estimatedDeliveryTime',
      'actualDeliveryTime'
    ];

    Object.keys(body).forEach(key => {
      if (allowedUpdates.includes(key) && body[key] !== undefined) {
        order[key] = body[key];
      }
    });

    // Set actual delivery time when status is 'Delivered'
    if (body.orderStatus === 'Delivered' && !order.actualDeliveryTime) {
      order.actualDeliveryTime = new Date();
    }

    await order.save();

    return NextResponse.json({
      success: true,
      message: 'Order updated successfully',
      order
    });

  } catch (error: any) {
    console.error('Order update error:', error);
    
    if (error.message === 'Admin access required') {
      return NextResponse.json(
        { success: false, message: 'Admin access required' },
        { status: 403 }
      );
    }

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err: any) => err.message);
      return NextResponse.json(
        { success: false, message: messages.join(', ') },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to update order' },
      { status: 500 }
    );
  }
}

// DELETE - Cancel order
export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const user = requireAuth(request);
    const { id } = await context.params;

    // Build query based on user role
    let query: any = {
      $or: [
        { orderId: id },
        { _id: id }
      ]
    };

    // If not admin, only allow cancelling own orders
    if (user.role !== 'admin') {
      query.customer = user.mongoId;
    }

    const order = await Order.findOne(query);

    if (!order) {
      return NextResponse.json(
        { success: false, message: 'Order not found' },
        { status: 404 }
      );
    }

    // Check if order can be cancelled
    if (['Delivered', 'Cancelled'].includes(order.orderStatus)) {
      return NextResponse.json(
        { success: false, message: 'Order cannot be cancelled' },
        { status: 400 }
      );
    }

    // Update order status
    order.orderStatus = 'Cancelled';
    if (order.paymentStatus === 'Paid') {
      order.paymentStatus = 'Refunded';
    }

    await order.save();

    return NextResponse.json({
      success: true,
      message: 'Order cancelled successfully',
      order
    });

  } catch (error: any) {
    console.error('Order cancellation error:', error);
    
    if (error.message === 'Authentication required') {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to cancel order' },
      { status: 500 }
    );
  }
}
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Order from '@/models/Order';
import { requireAuth } from '@/lib/auth';
import mongoose from 'mongoose';

export const runtime = 'nodejs';

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    const user = requireAuth(request);
    
    // Check if user is admin
    if (user.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Admin access required' },
        { status: 403 }
      );
    }

    // Get all customers (non-admin users)
    const customers = await User.find({ role: { $ne: 'admin' } })
      .select('name email phone address createdAt')
      .sort({ createdAt: -1 });

    // Get order statistics for each customer
    const customersWithStats = await Promise.all(
      customers.map(async (customer) => {
        const orders = await Order.find({ 
          customer: new mongoose.Types.ObjectId(customer._id) 
        });

        const totalOrders = orders.length;
        const totalSpent = orders.reduce((sum, order) => sum + order.orderSummary.total, 0);
        const lastOrder = orders.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )[0];

        return {
          _id: customer._id,
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          address: customer.address,
          totalOrders,
          totalSpent,
          lastOrderDate: lastOrder?.createdAt,
          createdAt: customer.createdAt,
          isActive: totalOrders > 0 && lastOrder && 
            new Date(lastOrder.createdAt).getTime() > Date.now() - (90 * 24 * 60 * 60 * 1000) // Active if ordered in last 90 days
        };
      })
    );

    return NextResponse.json({
      success: true,
      customers: customersWithStats
    });

  } catch (error: any) {
    console.error('Admin customers fetch error:', error);
    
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
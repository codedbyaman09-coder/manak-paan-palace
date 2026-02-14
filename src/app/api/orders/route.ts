import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import Cart from '@/models/Cart';
import Product from '@/models/Product';
import User from '@/models/User';
import { verifyTokenFromRequest } from '@/lib/auth';

export const runtime = 'nodejs';

// GET /api/orders - Get user's orders
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    const authResult = verifyTokenFromRequest(request);
    if (!authResult.success || !authResult.user) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');

    const filter: any = { userId: authResult.user.mongoId };
    if (status) {
      filter.status = status;
    }

    const skip = (page - 1) * limit;

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalOrders = await Order.countDocuments(filter);
    const totalPages = Math.ceil(totalOrders / limit);

    return NextResponse.json({
      success: true,
      data: {
        orders,
        pagination: {
          currentPage: page,
          totalPages,
          totalOrders,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1
        }
      }
    });

  } catch (error: any) {
    console.error('Orders GET error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

// POST /api/orders - Create new order
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    const authResult = verifyTokenFromRequest(request);
    if (!authResult.success || !authResult.user) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { 
      deliveryAddress, 
      paymentMethod, 
      specialInstructions,
      useCartItems = true,
      items // If not using cart items
    } = body;

    // Validation
    if (!deliveryAddress || !deliveryAddress.street || !deliveryAddress.city) {
      return NextResponse.json(
        { success: false, message: 'Complete delivery address is required' },
        { status: 400 }
      );
    }

    if (!paymentMethod) {
      return NextResponse.json(
        { success: false, message: 'Payment method is required' },
        { status: 400 }
      );
    }

    let orderItems = [];
    let totalAmount = 0;

    if (useCartItems) {
      // Get items from user's cart
      const cart = await Cart.findOne({ userId: authResult.user.mongoId })
        .populate('items.productId');

      if (!cart || cart.items.length === 0) {
        return NextResponse.json(
          { success: false, message: 'Cart is empty' },
          { status: 400 }
        );
      }

      orderItems = cart.items.map((item: any) => ({
        productId: item.productId._id.toString(), // Convert to string
        name: item.productId.name,
        quantity: item.quantity,
        price: item.price,
        customOptions: item.customOptions
      }));

      totalAmount = cart.totalAmount;
    } else {
      // Use provided items
      if (!items || items.length === 0) {
        return NextResponse.json(
          { success: false, message: 'Order items are required' },
          { status: 400 }
        );
      }

      // Validate and calculate total for provided items
      for (const item of items) {
        const product = await Product.findById(item.productId);
        if (!product) {
          return NextResponse.json(
            { success: false, message: `Product ${item.productId} not found` },
            { status: 404 }
          );
        }

        if (product.stockStatus === 'Out of Stock') {
          return NextResponse.json(
            { success: false, message: `${product.name} is out of stock` },
            { status: 400 }
          );
        }

        const customOptionsPrice = (item.customOptions || []).reduce(
          (sum: number, option: any) => sum + option.price, 0
        );

        orderItems.push({
          productId: product._id.toString(), // Convert to string
          name: product.name,
          quantity: item.quantity,
          price: product.price,
          customOptions: item.customOptions || []
        });

        totalAmount += (product.price + customOptionsPrice) * item.quantity;
      }
    }

    // Create order
    const order = new Order({
      orderId: `ORD_${Date.now()}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      userId: authResult.user.mongoId,
      items: orderItems,
      totalAmount,
      deliveryAddress,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Pending',
      status: 'Pending',
      specialInstructions: specialInstructions || '',
      estimatedDeliveryTime: new Date(Date.now() + 45 * 60 * 1000) // 45 minutes from now
    });

    await order.save();

    // Clear cart if we used cart items
    if (useCartItems) {
      await Cart.findOneAndDelete({ userId: authResult.user.mongoId });
    }

    // Add order to user's order history
    await User.findByIdAndUpdate(authResult.user.mongoId, {
      $push: { orderHistory: order._id }
    });

    // Return order without populate since items already have product data
    return NextResponse.json({
      success: true,
      message: 'Order placed successfully',
      data: { order }
    });

  } catch (error: any) {
    console.error('Orders POST error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create order' },
      { status: 500 }
    );
  }
}
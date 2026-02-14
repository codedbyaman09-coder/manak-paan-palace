import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Cart from '@/models/Cart';
import Product from '@/models/Product';
import { verifyTokenFromRequest } from '@/lib/auth';

export const runtime = 'nodejs';

// GET /api/cart - Get user's cart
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

    const cart = await Cart.findOne({ userId: authResult.user.mongoId })
      .populate('items.productId', 'name price mainImage stockStatus');

    if (!cart) {
      return NextResponse.json({
        success: true,
        data: {
          cart: {
            items: [],
            totalItems: 0,
            totalAmount: 0
          }
        }
      });
    }

    return NextResponse.json({
      success: true,
      data: { cart }
    });

  } catch (error: any) {
    console.error('Cart GET error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch cart' },
      { status: 500 }
    );
  }
}

// POST /api/cart - Add item to cart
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
    const { productId, quantity = 1, customOptions = [] } = body;

    if (!productId) {
      return NextResponse.json(
        { success: false, message: 'Product ID is required' },
        { status: 400 }
      );
    }

    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      return NextResponse.json(
        { success: false, message: 'Product not found' },
        { status: 404 }
      );
    }

    if (product.stockStatus === 'Out of Stock') {
      return NextResponse.json(
        { success: false, message: 'Product is out of stock' },
        { status: 400 }
      );
    }

    // Find or create cart
    let cart = await Cart.findOne({ userId: authResult.user.mongoId });
    
    if (!cart) {
      cart = new Cart({
        userId: authResult.user.mongoId,
        items: [],
        totalItems: 0,
        totalAmount: 0
      });
    }

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (existingItemIndex > -1) {
      // Update existing item
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        productId,
        quantity,
        price: product.price,
        customOptions
      });
    }

    // Recalculate totals
    cart.totalItems = cart.items.reduce((total, item) => total + item.quantity, 0);
    cart.totalAmount = cart.items.reduce((total, item) => {
      const customOptionsPrice = item.customOptions.reduce((sum, option) => sum + option.price, 0);
      return total + ((item.price + customOptionsPrice) * item.quantity);
    }, 0);

    await cart.save();

    // Populate product details for response
    await cart.populate('items.productId', 'name price mainImage stockStatus');

    return NextResponse.json({
      success: true,
      message: 'Item added to cart',
      data: { cart }
    });

  } catch (error: any) {
    console.error('Cart POST error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to add item to cart' },
      { status: 500 }
    );
  }
}

// PUT /api/cart - Update cart item quantity
export async function PUT(request: NextRequest): Promise<NextResponse> {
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
    const { productId, quantity } = body;

    if (!productId || quantity < 0) {
      return NextResponse.json(
        { success: false, message: 'Valid product ID and quantity are required' },
        { status: 400 }
      );
    }

    const cart = await Cart.findOne({ userId: authResult.user.mongoId });
    if (!cart) {
      return NextResponse.json(
        { success: false, message: 'Cart not found' },
        { status: 404 }
      );
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'Item not found in cart' },
        { status: 404 }
      );
    }

    if (quantity === 0) {
      // Remove item from cart
      cart.items.splice(itemIndex, 1);
    } else {
      // Update quantity
      cart.items[itemIndex].quantity = quantity;
    }

    // Recalculate totals
    cart.totalItems = cart.items.reduce((total, item) => total + item.quantity, 0);
    cart.totalAmount = cart.items.reduce((total, item) => {
      const customOptionsPrice = item.customOptions.reduce((sum, option) => sum + option.price, 0);
      return total + ((item.price + customOptionsPrice) * item.quantity);
    }, 0);

    await cart.save();
    await cart.populate('items.productId', 'name price mainImage stockStatus');

    return NextResponse.json({
      success: true,
      message: 'Cart updated',
      data: { cart }
    });

  } catch (error: any) {
    console.error('Cart PUT error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update cart' },
      { status: 500 }
    );
  }
}

// DELETE /api/cart - Clear entire cart
export async function DELETE(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    const authResult = verifyTokenFromRequest(request);
    if (!authResult.success || !authResult.user) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    await Cart.findOneAndDelete({ userId: authResult.user.mongoId });

    return NextResponse.json({
      success: true,
      message: 'Cart cleared'
    });

  } catch (error: any) {
    console.error('Cart DELETE error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to clear cart' },
      { status: 500 }
    );
  }
}
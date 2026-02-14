import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Product from '@/models/Product';
import { verifyTokenFromRequest } from '@/lib/auth';

export const runtime = 'nodejs';

// GET /api/wishlist - Get user's wishlist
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

    const user = await User.findById(authResult.user.mongoId)
      .populate('wishlist', 'name price mainImage category stockStatus featured');

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        wishlist: user.wishlist || [],
        totalItems: user.wishlist?.length || 0
      }
    });

  } catch (error: any) {
    console.error('Wishlist GET error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch wishlist' },
      { status: 500 }
    );
  }
}

// POST /api/wishlist - Add item to wishlist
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
    const { productId } = body;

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

    const user = await User.findById(authResult.user.mongoId);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    // Check if product is already in wishlist
    const isAlreadyInWishlist = user.wishlist.some(
      (id: any) => id.toString() === productId
    );

    if (isAlreadyInWishlist) {
      return NextResponse.json(
        { success: false, message: 'Product already in wishlist' },
        { status: 400 }
      );
    }

    // Add to wishlist
    user.wishlist.push(productId);
    await user.save();

    // Populate the wishlist for response
    await user.populate('wishlist', 'name price mainImage category stockStatus featured');

    return NextResponse.json({
      success: true,
      message: 'Product added to wishlist',
      data: {
        wishlist: user.wishlist,
        totalItems: user.wishlist.length
      }
    });

  } catch (error: any) {
    console.error('Wishlist POST error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to add to wishlist' },
      { status: 500 }
    );
  }
}

// DELETE /api/wishlist - Remove item from wishlist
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

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');

    if (!productId) {
      return NextResponse.json(
        { success: false, message: 'Product ID is required' },
        { status: 400 }
      );
    }

    const user = await User.findById(authResult.user.mongoId);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    // Remove from wishlist
    user.wishlist = user.wishlist.filter(
      (id: any) => id.toString() !== productId
    );
    await user.save();

    // Populate the wishlist for response
    await user.populate('wishlist', 'name price mainImage category stockStatus featured');

    return NextResponse.json({
      success: true,
      message: 'Product removed from wishlist',
      data: {
        wishlist: user.wishlist,
        totalItems: user.wishlist.length
      }
    });

  } catch (error: any) {
    console.error('Wishlist DELETE error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to remove from wishlist' },
      { status: 500 }
    );
  }
}
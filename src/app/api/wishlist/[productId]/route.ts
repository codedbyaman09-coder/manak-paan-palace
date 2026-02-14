import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { requireAuth } from '@/lib/auth';

export const runtime = 'nodejs';

// DELETE - Remove product from wishlist
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  try {
    await connectDB();

    const user = requireAuth(request);
    const { productId } = await params;

    if (!productId) {
      return NextResponse.json(
        { success: false, message: 'Product ID is required' },
        { status: 400 }
      );
    }

    // Remove from wishlist
    const userDoc = await User.findOneAndUpdate(
      { userId: user.userId },
      { $pull: { wishlist: productId } },
      { new: true }
    ).populate({
      path: 'wishlist',
      select: 'productId name mainImage price discount category stockStatus'
    });

    if (!userDoc) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Product removed from wishlist',
      wishlist: userDoc.wishlist
    });

  } catch (error: any) {
    console.error('Remove from wishlist error:', error);
    
    if (error.message === 'Authentication required') {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to remove from wishlist' },
      { status: 500 }
    );
  }
}
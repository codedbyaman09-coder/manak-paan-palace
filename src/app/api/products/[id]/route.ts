import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import { verifyTokenFromRequest } from '@/lib/auth';
import mongoose from 'mongoose';

export const runtime = 'nodejs';

// GET /api/products/[id] - Get single product
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  try {
    await connectDB();

    const { id } = await params;

    // Find by MongoDB _id, productId, or slug
    let product;
    
    if (mongoose.Types.ObjectId.isValid(id)) {
      product = await Product.findById(id);
    } else {
      product = await Product.findOne({
        $or: [
          { productId: id },
          { slug: id }
        ]
      });
    }

    if (!product) {
      return NextResponse.json(
        { success: false, message: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: product
    });

  } catch (error: any) {
    console.error('Get product error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch product' },
      { status: 500 }
    );
  }
}

// PUT /api/products/[id] - Update product (Admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  try {
    await connectDB();

    // Verify admin token
    const authResult = verifyTokenFromRequest(request);
    if (!authResult.success || authResult.user?.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Admin access required' },
        { status: 403 }
      );
    }

    const { id } = await params;
    const body = await request.json();

    // Find product
    let product;
    if (mongoose.Types.ObjectId.isValid(id)) {
      product = await Product.findById(id);
    } else {
      product = await Product.findOne({
        $or: [
          { productId: id },
          { slug: id }
        ]
      });
    }

    if (!product) {
      return NextResponse.json(
        { success: false, message: 'Product not found' },
        { status: 404 }
      );
    }

    // Update fields
    const updateFields = [
      'name', 'category', 'subCategory', 'price', 'discount', 'stockStatus',
      'minOrderQty', 'shortDescription', 'fullDescription', 'ingredients',
      'tasteType', 'mainImage', 'galleryImages', 'video', 'customOptions',
      'packagingType', 'deliveryAvailable', 'preparationTime', 'seoTitle',
      'seoDescription', 'showOnHomepage', 'featured', 'status'
    ];

    updateFields.forEach(field => {
      if (body[field] !== undefined) {
        if (field === 'price' || field === 'discount') {
          product[field] = parseFloat(body[field]);
        } else if (field === 'minOrderQty') {
          product[field] = parseInt(body[field]);
        } else if (field === 'deliveryAvailable' || field === 'showOnHomepage' || field === 'featured') {
          product[field] = Boolean(body[field]);
        } else {
          product[field] = body[field];
        }
      }
    });

    await product.save();

    return NextResponse.json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });

  } catch (error: any) {
    console.error('Update product error:', error);
    
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: 'Product name or slug already exists' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to update product' },
      { status: 500 }
    );
  }
}

// DELETE /api/products/[id] - Delete product (Admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  try {
    await connectDB();

    // Verify admin token
    const authResult = verifyTokenFromRequest(request);
    if (!authResult.success || authResult.user?.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Admin access required' },
        { status: 403 }
      );
    }

    const { id } = await params;

    // Find and delete product
    let product;
    if (mongoose.Types.ObjectId.isValid(id)) {
      product = await Product.findByIdAndDelete(id);
    } else {
      product = await Product.findOneAndDelete({
        $or: [
          { productId: id },
          { slug: id }
        ]
      });
    }

    if (!product) {
      return NextResponse.json(
        { success: false, message: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Product deleted successfully'
    });

  } catch (error: any) {
    console.error('Delete product error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to delete product' },
      { status: 500 }
    );
  }
}
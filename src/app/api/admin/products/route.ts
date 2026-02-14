import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import { requireAdmin } from '@/lib/auth';

export const runtime = 'nodejs';

// GET - Get all products for admin
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    requireAdmin(request);

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const search = searchParams.get('search');
    const category = searchParams.get('category');
    const status = searchParams.get('status');

    // Build query
    let query: any = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { productId: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) {
      query.category = category;
    }

    if (status) {
      query.status = status;
    }

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      Product.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(query)
    ]);

    return NextResponse.json({
      success: true,
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error: any) {
    console.error('Admin products fetch error:', error);
    
    if (error.message === 'Authentication required' || error.message === 'Admin access required') {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

// POST - Create new product (admin only)
export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    requireAdmin(request);

    const body = await request.json();
    const {
      name,
      category,
      subCategory,
      price,
      discount = 0,
      stockStatus = 'In Stock',
      minOrderQty = 1,
      shortDescription,
      fullDescription,
      ingredients = [],
      tasteType,
      mainImage,
      galleryImages = [],
      customOptions = [],
      packagingType,
      deliveryAvailable = true,
      preparationTime,
      showOnHomepage = false,
      featured = false
    } = body;

    // Validation
    if (!name || !category || !price || !shortDescription || !tasteType || !mainImage) {
      return NextResponse.json(
        { success: false, message: 'Required fields: name, category, price, shortDescription, tasteType, mainImage' },
        { status: 400 }
      );
    }

    if (price <= 0) {
      return NextResponse.json(
        { success: false, message: 'Price must be greater than 0' },
        { status: 400 }
      );
    }

    // Generate slug from name
    const slug = name.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim('-');

    // Check if slug already exists
    const existingProduct = await Product.findOne({ slug });
    if (existingProduct) {
      return NextResponse.json(
        { success: false, message: 'Product with similar name already exists' },
        { status: 409 }
      );
    }

    const product = new Product({
      name: name.trim(),
      category,
      subCategory,
      price,
      discount,
      stockStatus,
      minOrderQty,
      shortDescription: shortDescription.trim(),
      fullDescription: fullDescription?.trim(),
      ingredients,
      tasteType,
      mainImage,
      galleryImages,
      customOptions,
      packagingType,
      deliveryAvailable,
      preparationTime,
      slug,
      seoTitle: name.trim(),
      seoDescription: shortDescription.trim(),
      showOnHomepage,
      featured,
      status: 'Active'
    });

    await product.save();

    return NextResponse.json({
      success: true,
      message: 'Product created successfully',
      product
    });

  } catch (error: any) {
    console.error('Product creation error:', error);
    
    if (error.message === 'Authentication required' || error.message === 'Admin access required') {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 401 }
      );
    }

    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: 'Product with this name or slug already exists' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to create product' },
      { status: 500 }
    );
  }
}
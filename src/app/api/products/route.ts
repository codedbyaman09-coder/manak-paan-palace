import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import { verifyTokenFromRequest } from '@/lib/auth';

export const runtime = 'nodejs';

// GET /api/products - Get all products with filtering and pagination
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const status = searchParams.get('status') || 'Active';
    const search = searchParams.get('search');
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

    // Build filter object
    const filter: any = { status };

    if (category && category !== 'all') {
      filter.category = category;
    }

    if (featured === 'true') {
      filter.featured = true;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { shortDescription: { $regex: search, $options: 'i' } },
        { ingredients: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Calculate skip value for pagination
    const skip = (page - 1) * limit;

    // Build sort object
    const sort: any = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Get products with pagination
    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean();

    // Get total count for pagination
    const total = await Product.countDocuments(filter);

    return NextResponse.json({
      success: true,
      data: {
        products,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1
        }
      }
    });

  } catch (error: any) {
    console.error('Get products error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

// POST /api/products - Create new product (Admin only)
export async function POST(request: NextRequest): Promise<NextResponse> {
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

    const body = await request.json();
    const {
      name,
      category,
      subCategory,
      price,
      discount,
      stockStatus,
      minOrderQty,
      shortDescription,
      fullDescription,
      ingredients,
      tasteType,
      mainImage,
      galleryImages,
      video,
      customOptions,
      packagingType,
      deliveryAvailable,
      preparationTime,
      showOnHomepage,
      featured,
      status
    } = body;

    // Validation
    if (!name || !category || !price || !shortDescription || !fullDescription || !tasteType || !mainImage) {
      return NextResponse.json(
        { success: false, message: 'Required fields are missing' },
        { status: 400 }
      );
    }

    // Create new product
    const product = new Product({
      name,
      category,
      subCategory,
      price: parseFloat(price),
      discount: discount ? parseFloat(discount) : 0,
      stockStatus: stockStatus || 'In Stock',
      minOrderQty: minOrderQty ? parseInt(minOrderQty) : 1,
      shortDescription,
      fullDescription,
      ingredients: Array.isArray(ingredients) ? ingredients : [],
      tasteType,
      mainImage,
      galleryImages: Array.isArray(galleryImages) ? galleryImages : [],
      video,
      customOptions: Array.isArray(customOptions) ? customOptions : [],
      packagingType: packagingType || 'Standard Box',
      deliveryAvailable: deliveryAvailable !== false,
      preparationTime: preparationTime || '5-10 minutes',
      showOnHomepage: showOnHomepage === true,
      featured: featured === true,
      status: status || 'Active'
    });

    await product.save();

    return NextResponse.json({
      success: true,
      message: 'Product created successfully',
      data: product
    }, { status: 201 });

  } catch (error: any) {
    console.error('Create product error:', error);
    
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: 'Product with this name already exists' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to create product' },
      { status: 500 }
    );
  }
}
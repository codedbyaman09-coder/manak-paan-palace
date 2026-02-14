import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';

export const runtime = 'nodejs';

// GET /api/categories - Get all categories with product counts
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    // Get all unique categories from products
    const categories = await Product.aggregate([
      { $match: { status: 'Active' } },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          products: { $push: '$$ROOT' }
        }
      },
      {
        $project: {
          _id: 0,
          name: '$_id',
          count: 1,
          slug: {
            $toLower: {
              $replaceAll: {
                input: '$_id',
                find: ' ',
                replacement: '-'
              }
            }
          }
        }
      },
      { $sort: { name: 1 } }
    ]);

    // Add "All" category
    const totalProducts = await Product.countDocuments({ status: 'Active' });
    
    const allCategories = [
      {
        name: 'All Products',
        slug: 'all',
        count: totalProducts
      },
      ...categories
    ];

    return NextResponse.json({
      success: true,
      data: allCategories
    });

  } catch (error: any) {
    console.error('Get categories error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}
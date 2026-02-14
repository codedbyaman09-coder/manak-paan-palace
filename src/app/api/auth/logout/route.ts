import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { verifyTokenFromRequest } from '@/lib/auth';

export const runtime = 'nodejs';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    await connectDB();

    const authResult = verifyTokenFromRequest(request);
    
    // Even if token is invalid, we'll clear the cookie
    const response = NextResponse.json({
      success: true,
      message: 'Logged out successfully'
    });

    // Clear the auth token cookie
    response.cookies.set('auth-token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 0, // Expire immediately
      path: '/'
    });

    // If we have a valid user, update their last activity
    if (authResult.success && authResult.user) {
      try {
        await User.findByIdAndUpdate(authResult.user.mongoId, {
          lastLogin: new Date()
        });
      } catch (error) {
        // Don't fail logout if user update fails
        console.error('Error updating user last login:', error);
      }
    }

    return response;

  } catch (error: any) {
    console.error('Logout error:', error);
    
    // Even if there's an error, clear the cookie
    const response = NextResponse.json({
      success: true,
      message: 'Logged out successfully'
    });

    response.cookies.set('auth-token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 0,
      path: '/'
    });

    return response;
  }
}
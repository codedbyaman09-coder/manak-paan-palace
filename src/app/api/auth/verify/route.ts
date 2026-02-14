import { NextRequest, NextResponse } from 'next/server';
import { verifyTokenFromRequest } from '@/lib/auth';

export const runtime = 'nodejs';

// GET /api/auth/verify - Verify JWT token
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const authResult = verifyTokenFromRequest(request);
    
    if (!authResult.success) {
      return NextResponse.json(
        { success: false, message: authResult.message || 'Invalid or expired token' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      user: authResult.user,
      message: 'Token is valid'
    });

  } catch (error: any) {
    console.error('Token verification error:', error);
    return NextResponse.json(
      { success: false, message: 'Token verification failed' },
      { status: 401 }
    );
  }
}
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'Test endpoint working',
    timestamp: new Date().toISOString()
  });
}

export async function POST(request) {
  const body = await request.json();
  return NextResponse.json({
    success: true,
    message: 'POST test endpoint working',
    received: body,
    timestamp: new Date().toISOString()
  });
}
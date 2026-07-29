import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Token from '@/models/Token';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const tokens = await Token.find().sort({ symbol: 1 });
    return NextResponse.json(tokens, { status: 200 });
  } catch (error) {
    console.error('Error fetching tokens:', error);
    return NextResponse.json(
      { error: 'Failed to fetch tokens' },
      { status: 500 }
    );
  }
}

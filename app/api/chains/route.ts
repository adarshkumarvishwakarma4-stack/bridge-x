import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Chain from '@/models/Chain';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const chains = await Chain.find().sort({ chainId: 1 });
    return NextResponse.json(chains, { status: 200 });
  } catch (error) {
    console.error('Error fetching chains:', error);
    return NextResponse.json(
      { error: 'Failed to fetch chains' },
      { status: 500 }
    );
  }
}

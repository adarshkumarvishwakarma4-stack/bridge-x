import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Transaction from '@/models/Transaction';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '50', 10);
    const walletAddress = searchParams.get('walletAddress');

    let query: any = {};
    if (walletAddress) {
      query.walletAddress = walletAddress.toLowerCase();
    }

    const transactions = await Transaction.find(query)
      .sort({ createdAt: -1 })
      .limit(limit);

    return NextResponse.json(transactions, { status: 200 });
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch transactions' },
      { status: 500 }
    );
  }
}

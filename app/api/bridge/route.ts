import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Transaction from '@/models/Transaction';

function generateTxHash() {
  return '0x' + Array.from({ length: 64 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();

    const {
      walletAddress,
      sourceChain,
      destinationChain,
      token,
      amount,
      midnightTxHash,
    } = body;

    if (
      !walletAddress ||
      !sourceChain ||
      !destinationChain ||
      !token ||
      !amount
    ) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Use Midnight ZK proof hash if provided, otherwise generate bridge transaction hash
    const txHash = midnightTxHash || generateTxHash();
    const bridgeFee = parseFloat((amount * 0.001).toFixed(6)); // 0.1% bridge fee
    const gasFee = parseFloat((Math.random() * 0.05 + 0.01).toFixed(6)); // Random gas fee
    const estimatedTime = Math.floor(Math.random() * 300) + 120; // 2-5 mins in seconds

    const transaction = await Transaction.create({
      walletAddress: walletAddress.toLowerCase(),
      txHash,
      sourceChain,
      destinationChain,
      token,
      amount,
      bridgeFee,
      gasFee,
      estimatedTime,
      status: 'Pending',
    });

    return NextResponse.json(
      {
        success: true,
        txHash: transaction.txHash,
        midnightTxHash: midnightTxHash || null,
        estimatedTime: transaction.estimatedTime,
        status: 'Pending',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating bridge transaction:', error);
    return NextResponse.json(
      { error: 'Failed to create bridge transaction' },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Chain from '@/models/Chain';
import Token from '@/models/Token';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    // Clear existing data to refresh with Midnight Network
    await Chain.deleteMany({});
    await Token.deleteMany({});

    // Seed chains including Midnight Network
    const chains = [
      {
        name: 'Midnight',
        symbol: 'NIGHT',
        chainId: 4001,
        logo: '🌙',
      },
      {
        name: 'Ethereum',
        symbol: 'ETH',
        chainId: 1,
        logo: '⟠',
      },
      {
        name: 'Avalanche',
        symbol: 'AVAX',
        chainId: 43114,
        logo: '▲',
      },
      {
        name: 'Polygon',
        symbol: 'MATIC',
        chainId: 137,
        logo: '◈',
      },
      {
        name: 'BNB Chain',
        symbol: 'BNB',
        chainId: 56,
        logo: '⬡',
      },
      {
        name: 'Arbitrum',
        symbol: 'ARB',
        chainId: 42161,
        logo: '▶',
      },
    ];

    await Chain.insertMany(chains);

    // Seed tokens including tNIGHT
    const tokens = [
      {
        symbol: 'tNIGHT',
        name: 'Midnight Network Token',
        decimals: 6,
        supportedChains: ['Midnight', 'Ethereum', 'Polygon', 'Arbitrum'],
      },
      {
        symbol: 'USDC',
        name: 'USD Coin',
        decimals: 6,
        supportedChains: [
          'Midnight',
          'Ethereum',
          'Avalanche',
          'Polygon',
          'BNB Chain',
          'Arbitrum',
        ],
      },
      {
        symbol: 'USDT',
        name: 'Tether',
        decimals: 6,
        supportedChains: [
          'Midnight',
          'Ethereum',
          'Avalanche',
          'Polygon',
          'BNB Chain',
          'Arbitrum',
        ],
      },
      {
        symbol: 'ETH',
        name: 'Ethereum',
        decimals: 18,
        supportedChains: ['Midnight', 'Ethereum', 'Arbitrum', 'Polygon'],
      },
      {
        symbol: 'BTC',
        name: 'Bitcoin',
        decimals: 8,
        supportedChains: ['Midnight', 'Ethereum', 'Polygon', 'BNB Chain'],
      },
    ];

    await Token.insertMany(tokens);

    return NextResponse.json(
      {
        success: true,
        message: 'Database initialized with Midnight Network support',
        chains: chains.length,
        tokens: tokens.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error initializing database:', error);
    return NextResponse.json(
      { error: 'Failed to initialize database' },
      { status: 500 }
    );
  }
}

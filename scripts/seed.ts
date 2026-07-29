import mongoose from 'mongoose';
import Chain from '../models/Chain';
import Token from '../models/Token';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI as string);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Chain.deleteMany({});
    await Token.deleteMany({});
    console.log('Cleared existing data');

    // Seed chains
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
    console.log('Seeded chains:', chains.length);

    // Seed tokens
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
    console.log('Seeded tokens:', tokens.length);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();

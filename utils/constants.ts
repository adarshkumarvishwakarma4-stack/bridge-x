export const SUPPORTED_CHAINS = [
  {
    name: 'Midnight',
    symbol: 'NIGHT',
    chainId: 4001,
    logo: '🌙',
    badge: 'ZK Privacy',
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

export const SUPPORTED_TOKENS = [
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
    supportedChains: ['Midnight', 'Ethereum', 'Avalanche', 'Polygon', 'BNB Chain', 'Arbitrum'],
  },
  {
    symbol: 'USDT',
    name: 'Tether',
    decimals: 6,
    supportedChains: ['Midnight', 'Ethereum', 'Avalanche', 'Polygon', 'BNB Chain', 'Arbitrum'],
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

export const BRIDGE_FEATURES = [
  {
    title: 'Midnight ZK Privacy Vault',
    description: 'Zero-Knowledge private settlement engine powered by Midnight Compact smart contracts',
    icon: 'Lock',
  },
  {
    title: 'Secure Cross-Chain Transfers',
    description: 'Multi-signature & ZK proof verification for cross-chain lock and release',
    icon: 'Shield',
  },
  {
    title: 'Fast Settlement',
    description: 'Instant ZK proof generation & average settlement in 2-5 minutes',
    icon: 'Zap',
  },
  {
    title: 'Multi-Chain Support',
    description: 'Bridge seamlessly between Midnight Network, Ethereum, Avalanche, Polygon, and Arbitrum',
    icon: 'Network',
  },
];

export const BRIDGE_STEPS = [
  { step: 1, title: 'Connect Midnight / Web3 Wallet', description: 'Link your Lace or Web3 wallet' },
  { step: 2, title: 'Select Source Chain', description: 'Choose origin network (e.g. Midnight)' },
  { step: 3, title: 'Choose Destination', description: 'Pick target blockchain' },
  { step: 4, title: 'ZK Proof Approval', description: 'Sign Compact smart contract vault lock' },
  { step: 5, title: 'Receive Tokens', description: 'Tokens arrive verified on destination' },
];

export const BRIDGE_ARCHITECTURE = [
  { label: 'User Wallet', icon: 'User' },
  { label: 'Midnight Compact Vault', icon: 'Lock' },
  { label: 'ZK Proof Engine', icon: 'Shield' },
  { label: 'Bridge Relayer', icon: 'Radio' },
  { label: 'Destination Chain', icon: 'Link' },
];

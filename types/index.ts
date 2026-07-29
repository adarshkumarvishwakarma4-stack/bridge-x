export interface Chain {
  _id: string;
  name: string;
  symbol: string;
  chainId: number;
  logo: string;
}

export interface Token {
  _id: string;
  symbol: string;
  name: string;
  decimals: number;
  supportedChains: string[];
}

export interface Transaction {
  _id: string;
  walletAddress: string;
  txHash: string;
  sourceChain: string;
  destinationChain: string;
  token: string;
  amount: number;
  bridgeFee: number;
  gasFee: number;
  estimatedTime: number;
  status: 'Pending' | 'Processing' | 'Completed' | 'Failed';
  createdAt: string;
  updatedAt: string;
}

export type BridgeStatus = 'Pending' | 'Processing' | 'Completed' | 'Failed';

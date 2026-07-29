/**
 * Midnight DApp Connector API Type Definitions
 * Compatible with @midnight-ntwrk/dapp-connector-api v4
 */

export type MidnightNetworkId = 'mainnet' | 'preprod' | 'testnet-preview';

export interface SignDataOptions {
  encoding: 'hex' | 'base64' | 'text';
  keyType: 'unshielded';
}

export interface SignatureResult {
  data: string;
  signature: string;
  verifyingKey: string;
}

export interface DesiredOutput {
  kind: 'shielded' | 'unshielded';
  type: string;
  value: bigint;
  recipient: string;
}

export interface MidnightConnectedAPI {
  getUnshieldedAddress(): Promise<{ unshieldedAddress: string }>;
  getShieldedAddresses(): Promise<{
    shieldedAddress: string;
    shieldedCoinPublicKey: string;
    shieldedEncryptionPublicKey: string;
  }>;
  signData(data: string, options: SignDataOptions): Promise<SignatureResult>;
  makeTransfer(desiredOutputs: DesiredOutput[], options?: { payFees?: boolean }): Promise<{ tx: string }>;
  submitTransaction(tx: string): Promise<void>;
  getTxHistory(pageNumber: number, pageSize: number): Promise<Array<{ txHash: string; txStatus: any }>>;
}

export interface MidnightInitialAPI {
  rdns: string;
  name: string;
  icon: string;
  apiVersion: string;
  connect(networkId: string): Promise<MidnightConnectedAPI>;
}

declare global {
  interface Window {
    midnight?: {
      [key: string]: MidnightInitialAPI;
    };
  }
}

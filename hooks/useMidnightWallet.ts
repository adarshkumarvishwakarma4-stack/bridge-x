'use client';

import { useState, useCallback, useRef } from 'react';
import type { MidnightConnectedAPI, MidnightInitialAPI } from '@/types/midnight';

const NETWORK_PRIORITY: Array<'mainnet' | 'preprod' | 'testnet-preview'> = [
  'mainnet',
  'preprod',
  'testnet-preview',
];

export type WalletStatus =
  | 'disconnected'
  | 'connecting'
  | 'connected'
  | 'signing'
  | 'error';

export interface MidnightBridgeResult {
  /** Cryptographic ZK proof / signature hash from Midnight Network */
  txHash: string;
  /** Public key used to verify the bridge settlement signature */
  verifyingKey: string;
  /** The signed bridge transaction payload */
  signedPayload: string;
}

export interface UseMidnightWalletReturn {
  address: string | null;
  network: string | null;
  status: WalletStatus;
  isLoading: boolean;
  isConnected: boolean;
  error: string | null;
  connect: () => Promise<void>;
  signBridgeTransaction: (
    amount: number,
    token: string,
    sourceChain: string,
    destinationChain: string,
    recipientAddress?: string
  ) => Promise<MidnightBridgeResult>;
  disconnect: () => void;
}

export function useMidnightWallet(): UseMidnightWalletReturn {
  const [address, setAddress] = useState<string | null>(null);
  const [network, setNetwork] = useState<string | null>(null);
  const [status, setStatus] = useState<WalletStatus>('disconnected');
  const [error, setError] = useState<string | null>(null);

  const apiRef = useRef<MidnightConnectedAPI | null>(null);

  function detectProvider(): MidnightInitialAPI {
    if (typeof window === 'undefined' || !window.midnight) {
      throw new Error(
        'Midnight wallet not found. Please install the Lace wallet browser extension and enable Midnight.'
      );
    }
    const providers = Object.values(window.midnight);
    if (providers.length === 0) {
      throw new Error('No Midnight wallet provider found in window.midnight.');
    }
    return providers[0];
  }

  async function autoConnect(
    provider: MidnightInitialAPI
  ): Promise<{ api: MidnightConnectedAPI; networkId: string }> {
    const errors: string[] = [];
    for (const networkId of NETWORK_PRIORITY) {
      try {
        const api = await provider.connect(networkId);
        return { api, networkId };
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        errors.push(`${networkId}: ${msg}`);
        if (!/network|mismatch|id/i.test(msg)) break;
      }
    }
    throw new Error(
      `Wallet connection failed on all Midnight networks.\n${errors.join('\n')}\n` +
        'Tip: Open Lace Wallet -> Settings -> Network -> Enable Midnight.'
    );
  }

  const connect = useCallback(async () => {
    if (apiRef.current && address) return;

    setStatus('connecting');
    setError(null);

    try {
      const provider = detectProvider();
      const { api, networkId } = await autoConnect(provider);
      const { unshieldedAddress } = await api.getUnshieldedAddress();

      apiRef.current = api;
      setAddress(unshieldedAddress);
      setNetwork(networkId);
      setStatus('connected');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to connect Midnight wallet.';
      setError(msg);
      setStatus('error');
      throw err;
    }
  }, [address]);

  const signBridgeTransaction = useCallback(
    async (
      amount: number,
      token: string,
      sourceChain: string,
      destinationChain: string,
      recipientAddress?: string
    ): Promise<MidnightBridgeResult> => {
      if (!apiRef.current) await connect();

      const api = apiRef.current;
      if (!api) throw new Error('Midnight Wallet API unavailable after connect.');

      setStatus('signing');
      setError(null);

      try {
        const { unshieldedAddress } = await api.getUnshieldedAddress();
        const recipient = recipientAddress ?? unshieldedAddress;

        const payloadToSign = JSON.stringify({
          protocol: 'BridgeX-Midnight-ZK-Vault',
          action: 'lock_and_bridge',
          amount,
          token,
          sourceChain,
          destinationChain,
          sender: unshieldedAddress,
          recipient,
          timestamp: new Date().toISOString(),
          nonce: Math.floor(Math.random() * 1000000),
        });

        // Use Midnight Wallet's signData API to produce a cryptographic ZK proof signature
        const { signature, verifyingKey } = await api.signData(payloadToSign, {
          encoding: 'text',
          keyType: 'unshielded',
        });

        setStatus('connected');

        return {
          txHash: signature,
          verifyingKey,
          signedPayload: payloadToSign,
        };
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Bridge transaction signing failed.';
        setError(msg);
        setStatus('error');
        throw err;
      }
    },
    [connect]
  );

  const disconnect = useCallback(() => {
    apiRef.current = null;
    setAddress(null);
    setNetwork(null);
    setStatus('disconnected');
    setError(null);
  }, []);

  return {
    address,
    network,
    status,
    isLoading: status === 'connecting' || status === 'signing',
    isConnected: status === 'connected',
    error,
    connect,
    signBridgeTransaction,
    disconnect,
  };
}

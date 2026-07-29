'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRightLeft, Send, Loader, ShieldCheck, Lock } from 'lucide-react';
import ChainSelector from './ChainSelector';
import TokenSelector from './TokenSelector';
import { formatAmount } from '@/utils/format';
import { useMidnightWallet } from '@/hooks/useMidnightWallet';

interface BridgeCardProps {
  onTransactionCreated?: (txHash: string) => void;
}

export default function BridgeCard({ onTransactionCreated }: BridgeCardProps) {
  const [sourceChain, setSourceChain] = useState('Midnight');
  const [destinationChain, setDestinationChain] = useState('Ethereum');
  const [token, setToken] = useState('tNIGHT');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [fees, setFees] = useState({ bridge: 0, gas: 0 });
  const [lastZkProof, setLastZkProof] = useState<string | null>(null);

  const {
    isConnected: midnightConnected,
    address: midnightAddress,
    network: midnightNetwork,
    connect: connectMidnight,
    signBridgeTransaction,
  } = useMidnightWallet();

  // Calculate fees based on amount
  const calculateFees = (value: string) => {
    const num = parseFloat(value) || 0;
    const bridgeFee = num * 0.001; // 0.1%
    const gasFee = 0.05; // Fixed for demo
    setFees({ bridge: bridgeFee, gas: gasFee });
  };

  const handleAmountChange = (e: string) => {
    setAmount(e);
    calculateFees(e);
  };

  const handleSwapChains = () => {
    [setSourceChain, setDestinationChain].forEach((setter, i) => {
      if (i === 0) setter(destinationChain);
      if (i === 1) setter(sourceChain);
    });
  };

  const handleMaxClick = () => {
    setAmount('100');
    calculateFees('100');
  };

  const handleBridge = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    if (sourceChain === destinationChain) {
      alert('Please select different chains');
      return;
    }

    setLoading(true);
    setLastZkProof(null);

    let midnightTxHash: string | undefined;

    try {
      // ── Step 1: Midnight Network ZK Proof & Settlement ──────────────────
      if (sourceChain === 'Midnight' || destinationChain === 'Midnight' || midnightConnected) {
        try {
          if (!midnightConnected) {
            await connectMidnight();
          }
          const signResult = await signBridgeTransaction(
            parseFloat(amount),
            token,
            sourceChain,
            destinationChain
          );
          midnightTxHash = signResult.txHash;
          setLastZkProof(midnightTxHash);
        } catch (walletErr: any) {
          console.warn('[Midnight] Wallet signing skipped/failed:', walletErr?.message);
        }
      }

      // ── Step 2: Post to BridgeX API with Midnight ZK Proof Hash ───────────
      const walletAddress = midnightAddress || 'mn1unconnected_user';

      const response = await fetch('/api/bridge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          walletAddress,
          sourceChain,
          destinationChain,
          token,
          amount: parseFloat(amount),
          midnightTxHash,
        }),
      });

      const data = await response.json();
      if (data.success) {
        const zkNotice = data.midnightTxHash
          ? `\n🔒 Settled via Midnight Compact Vault!\nZK Proof Hash: ${data.midnightTxHash.slice(0, 16)}...`
          : '';
        alert(`Bridge initiated! TX Hash: ${data.txHash.slice(0, 10)}...${zkNotice}`);
        if (onTransactionCreated) {
          onTransactionCreated(data.txHash);
        }
        setAmount('');
        setFees({ bridge: 0, gas: 0 });
      } else {
        alert('Failed to initiate bridge');
      }
    } catch (error) {
      console.error('Bridge error:', error);
      alert('Error initiating bridge transaction');
    } finally {
      setLoading(false);
    }
  };

  const receiveAmount = parseFloat(amount) - fees.bridge - fees.gas || 0;
  const isMidnightInvolved = sourceChain === 'Midnight' || destinationChain === 'Midnight';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative bg-gradient-to-br from-purple-900/30 via-indigo-950/40 to-cyan-950/30 border border-purple-500/40 rounded-2xl p-6 backdrop-blur-md hover:border-purple-500/60 transition-all duration-300 shadow-xl shadow-purple-950/50"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-indigo-600/5 to-cyan-600/10 rounded-2xl blur-xl pointer-events-none"></div>

      <div className="relative z-10 space-y-6">
        {/* Header with Midnight ZK Badge */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-300 via-indigo-200 to-cyan-300 bg-clip-text text-transparent flex items-center gap-2">
              Bridge Assets
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Securely transfer tokens with Midnight ZK Privacy Vault
            </p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
            <Lock className="w-3.5 h-3.5 text-cyan-400" />
            <span>Midnight Compact Vault</span>
          </div>
        </div>

        {/* Chain Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ChainSelector
            label="From"
            value={sourceChain}
            onChange={setSourceChain}
          />
          <ChainSelector
            label="To"
            value={destinationChain}
            onChange={setDestinationChain}
          />
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSwapChains}
            className="p-2.5 rounded-xl bg-purple-500/20 border border-purple-500/40 text-purple-300 hover:bg-purple-500/30 hover:border-purple-400 transition-all duration-300"
          >
            <ArrowRightLeft className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Token and Amount */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TokenSelector
            label="Token"
            value={token}
            onChange={setToken}
            sourceChain={sourceChain}
            destinationChain={destinationChain}
          />
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Amount
            </label>
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white placeholder-gray-500 hover:border-purple-500/50 focus:border-purple-400 focus:outline-none transition"
              />
              <button
                onClick={handleMaxClick}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs font-semibold text-purple-400 hover:text-purple-300 transition px-2 py-1 bg-purple-500/20 rounded-md border border-purple-500/30"
              >
                MAX
              </button>
            </div>
          </div>
        </div>

        {/* Midnight Status Bar inside card */}
        <div className="bg-purple-950/60 rounded-xl p-3 border border-purple-500/30 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="text-base">🌙</span>
            <div>
              <span className="text-gray-300 font-medium">Midnight ZK Settlement: </span>
              <span className={isMidnightInvolved || midnightConnected ? 'text-cyan-400 font-bold' : 'text-purple-300'}>
                {isMidnightInvolved ? 'Direct Vault Routing' : midnightConnected ? 'Connected & Ready' : 'Available (Lace)'}
              </span>
            </div>
          </div>
          {!midnightConnected && (
            <button
              type="button"
              onClick={() => connectMidnight().catch(() => {})}
              className="text-cyan-400 hover:text-cyan-300 font-bold hover:underline"
            >
              Connect Wallet
            </button>
          )}
        </div>

        {/* Fee Information */}
        <div className="bg-black/40 rounded-xl p-4 space-y-2 border border-purple-500/20">
          <div className="flex justify-between text-sm text-gray-400">
            <span>Bridge Fee (0.1%)</span>
            <span>{formatAmount(fees.bridge, 6)} {token}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-400">
            <span>Gas Fee</span>
            <span>{formatAmount(fees.gas, 6)} {token}</span>
          </div>
          <div className="border-t border-purple-500/20 pt-2 flex justify-between text-sm font-semibold text-white">
            <span>You Receive</span>
            <span className="text-cyan-300 font-bold">{formatAmount(Math.max(0, receiveAmount), 6)} {token}</span>
          </div>
        </div>

        {/* Estimated Time */}
        <div className="text-xs text-purple-300/80 text-center flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span>Average ZK Settlement time: 2-5 minutes</span>
        </div>

        {/* Last ZK Proof display if created */}
        {lastZkProof && (
          <div className="bg-purple-900/40 border border-purple-500/40 rounded-xl p-3 text-xs space-y-1">
            <div className="text-cyan-300 font-bold flex items-center gap-1">
              <Lock className="w-3.5 h-3.5" /> Midnight ZK Lock Proof Verified!
            </div>
            <div className="font-mono text-gray-400 truncate">
              Proof Hash: {lastZkProof}
            </div>
          </div>
        )}

        {/* Bridge Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleBridge}
          disabled={loading}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white font-bold hover:shadow-lg hover:shadow-purple-500/40 transition-all duration-300 flex items-center justify-center gap-2 text-base disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader className="w-5 h-5 animate-spin text-cyan-300" />
              <span>Generating ZK Proof & Bridging...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>{midnightConnected ? 'Sign & Bridge via Midnight' : 'Initiate Cross-Chain Bridge'}</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}

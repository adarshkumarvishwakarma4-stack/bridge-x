'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Copy, CheckCircle } from 'lucide-react';
import { Transaction } from '@/types';
import {
  formatAddress,
  formatTxHash,
  formatDate,
  formatAmount,
} from '@/utils/format';
import ProgressTimeline from '@/components/ProgressTimeline';
import StatusBadge from '@/components/StatusBadge';

interface PageProps {
  params: Promise<{ hash: string }>;
}

export default function TransactionDetails({ params }: PageProps) {
  const [tx, setTx] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');

  useEffect(() => {
    const fetchTransaction = async () => {
      try {
        const { hash } = await params;
        const res = await fetch(`/api/transaction/${hash}`);
        if (!res.ok) throw new Error('Transaction not found');
        const data = await res.json();
        setTx(data);
      } catch (err) {
        setError('Failed to load transaction details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransaction();
  }, [params]);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(''), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black overflow-hidden">
        <div className="fixed inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="text-gray-400">Loading transaction details...</div>
        </div>
      </div>
    );
  }

  if (error || !tx) {
    return (
      <div className="min-h-screen bg-black overflow-hidden">
        <div className="fixed inset-0 z-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-4"
          >
            <h1 className="text-3xl font-bold text-white">{error}</h1>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </Link>
            <StatusBadge status={tx.status} size="lg" />
          </div>

          {/* Transaction Hash */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="text-sm text-gray-400 mb-2">Transaction Hash</div>
                <div className="font-mono text-white break-all">{tx.txHash}</div>
              </div>
              <button
                onClick={() => copyToClipboard(tx.txHash, 'hash')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 transition text-purple-400"
              >
                {copied === 'hash' ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Details - Left */}
            <div className="lg:col-span-1 space-y-6">
              {/* Transaction Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm space-y-4"
              >
                <h3 className="text-lg font-bold text-white">Details</h3>

                <div>
                  <div className="text-sm text-gray-400">Wallet Address</div>
                  <div className="text-white font-mono text-sm">{formatAddress(tx.walletAddress)}</div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <div className="text-sm text-gray-400">From</div>
                    <div className="text-white font-semibold">{tx.sourceChain}</div>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-400">To</div>
                    <div className="text-white font-semibold">{tx.destinationChain}</div>
                  </div>
                </div>

                <div>
                  <div className="text-sm text-gray-400">Token</div>
                  <div className="text-white font-semibold">{tx.token}</div>
                </div>

                <div className="pt-2 border-t border-purple-500/10">
                  <div className="text-sm text-gray-400">Amount</div>
                  <div className="text-2xl font-bold text-white">
                    {formatAmount(tx.amount, 2)} {tx.token}
                  </div>
                </div>
              </motion.div>

              {/* Fees */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm space-y-3"
              >
                <h3 className="text-lg font-bold text-white">Fees</h3>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Bridge Fee</span>
                  <span className="text-white">{formatAmount(tx.bridgeFee, 6)} {tx.token}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Gas Fee</span>
                  <span className="text-white">{formatAmount(tx.gasFee, 6)} {tx.token}</span>
                </div>

                <div className="pt-2 border-t border-purple-500/10 flex justify-between text-sm font-bold">
                  <span className="text-gray-300">Total Fee</span>
                  <span className="text-white">
                    {formatAmount(tx.bridgeFee + tx.gasFee, 6)} {tx.token}
                  </span>
                </div>
              </motion.div>

              {/* Timestamps */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm space-y-3"
              >
                <h3 className="text-lg font-bold text-white">Timestamps</h3>

                <div>
                  <div className="text-xs text-gray-400">Created</div>
                  <div className="text-sm text-white">{formatDate(tx.createdAt)}</div>
                </div>

                {tx.updatedAt && (
                  <div>
                    <div className="text-xs text-gray-400">Last Updated</div>
                    <div className="text-sm text-white">{formatDate(tx.updatedAt)}</div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Progress Timeline - Right */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="lg:col-span-2"
            >
              <ProgressTimeline status={tx.status} estimatedTime={tx.estimatedTime} />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

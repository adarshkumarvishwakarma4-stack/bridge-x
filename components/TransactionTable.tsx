'use client';

import Link from 'next/link';
import { Transaction } from '@/types';
import { formatTxHash, formatDate, formatAmount } from '@/utils/format';
import StatusBadge from './StatusBadge';
import { motion } from 'framer-motion';

interface TransactionTableProps {
  transactions: Transaction[];
  loading?: boolean;
}

export default function TransactionTable({
  transactions,
  loading,
}: TransactionTableProps) {
  if (loading) {
    return (
      <div className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-8 backdrop-blur-sm">
        <div className="text-center text-gray-400">Loading transactions...</div>
      </div>
    );
  }

  if (!transactions || transactions.length === 0) {
    return (
      <div className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-8 backdrop-blur-sm text-center">
        <p className="text-gray-400">No transactions yet. Start bridging to see them here!</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl overflow-hidden backdrop-blur-sm"
    >
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-purple-500/20 bg-black/30">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Tx Hash
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                From
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                To
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Token
              </th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">
                Amount
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">
                Status
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, index) => (
              <motion.tr
                key={tx.txHash}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-purple-500/10 hover:bg-purple-500/5 transition"
              >
                <td className="px-6 py-4">
                  <Link
                    href={`/tx/${tx.txHash}`}
                    className="text-purple-400 hover:text-purple-300 transition font-mono text-sm"
                  >
                    {formatTxHash(tx.txHash)}
                  </Link>
                </td>
                <td className="px-6 py-4">
                  <span className="text-white text-sm">{tx.sourceChain}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-white text-sm">{tx.destinationChain}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-white font-semibold text-sm">
                    {tx.token}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-white font-semibold text-sm">
                    {formatAmount(tx.amount, 2)}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <StatusBadge status={tx.status} size="sm" />
                </td>
                <td className="px-6 py-4">
                  <span className="text-gray-400 text-sm">
                    {formatDate(tx.createdAt)}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden p-4 space-y-4">
        {transactions.map((tx, index) => (
          <motion.div
            key={tx.txHash}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-black/50 rounded-lg p-4 border border-purple-500/20"
          >
            <Link
              href={`/tx/${tx.txHash}`}
              className="text-purple-400 hover:text-purple-300 transition font-mono text-sm block mb-3"
            >
              {formatTxHash(tx.txHash)}
            </Link>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Route:</span>
                <span className="text-white font-medium">
                  {tx.sourceChain} → {tx.destinationChain}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Amount:</span>
                <span className="text-white font-semibold">
                  {formatAmount(tx.amount, 2)} {tx.token}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Status:</span>
                <StatusBadge status={tx.status} size="sm" />
              </div>
              <div className="flex justify-between pt-2 border-t border-purple-500/10">
                <span className="text-gray-400 text-xs">
                  {formatDate(tx.createdAt)}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

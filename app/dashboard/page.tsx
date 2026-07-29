'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import BridgeCard from '@/components/BridgeCard';
import TransactionTable from '@/components/TransactionTable';
import { Transaction } from '@/types';

export default function Dashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/transactions?limit=50');
        const data = await res.json();
        setTransactions(data);
      } catch (error) {
        console.error('Failed to fetch transactions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
    // Refresh every 10 seconds
    const interval = setInterval(fetchTransactions, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleTransactionCreated = (txHash: string) => {
    // Refresh transactions after new one is created
    const fetchLatest = async () => {
      try {
        const res = await fetch('/api/transactions?limit=50');
        const data = await res.json();
        setTransactions(data);
      } catch (error) {
        console.error('Failed to refresh transactions:', error);
      }
    };
    
    // Fetch after a short delay to ensure DB is updated
    setTimeout(fetchLatest, 500);
  };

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
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Bridge Dashboard
            </h1>
            <p className="text-gray-400 mt-2">
              Send tokens across blockchains in seconds
            </p>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Bridge Card - Left Side */}
            <div className="lg:col-span-1">
              <BridgeCard onTransactionCreated={handleTransactionCreated} />
            </div>

            {/* Recent Transactions - Right Side */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-2xl font-bold text-white mb-4">Recent Transactions</h2>
                <TransactionTable transactions={transactions} loading={loading} />
              </motion.div>
            </div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-gray-400 text-sm mb-2">Total Bridges</div>
              <div className="text-3xl font-bold text-white">
                {transactions.length}
              </div>
              <div className="text-xs text-gray-500 mt-2">All time</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-gray-400 text-sm mb-2">Completed</div>
              <div className="text-3xl font-bold text-emerald-400">
                {transactions.filter((t) => t.status === 'Completed').length}
              </div>
              <div className="text-xs text-gray-500 mt-2">Success rate</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm">
              <div className="text-gray-400 text-sm mb-2">Pending</div>
              <div className="text-3xl font-bold text-amber-400">
                {transactions.filter(
                  (t) => t.status === 'Pending' || t.status === 'Processing'
                ).length}
              </div>
              <div className="text-xs text-gray-500 mt-2">In progress</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

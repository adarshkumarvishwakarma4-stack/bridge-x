'use client';

import { motion } from 'framer-motion';
import { Chain } from '@/types';

interface ChainCardProps {
  chain: Chain;
  index?: number;
}

export default function ChainCard({ chain, index = 0 }: ChainCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.05 }}
      className="group relative bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-xl p-4 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300 cursor-pointer"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="text-4xl">{chain.logo}</div>
        <div className="text-center">
          <h3 className="text-white font-semibold text-sm">{chain.name}</h3>
          <p className="text-gray-400 text-xs">{chain.symbol}</p>
        </div>
      </div>

      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none"></div>
    </motion.div>
  );
}

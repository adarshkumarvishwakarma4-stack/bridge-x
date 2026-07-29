'use client';

import { motion } from 'framer-motion';
import {
  Shield,
  Zap,
  DollarSign,
  Network,
  LucideIcon,
} from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: 'Shield' | 'Zap' | 'DollarSign' | 'Network';
  index?: number;
}

const iconMap: Record<string, LucideIcon> = {
  Shield,
  Zap,
  DollarSign,
  Network,
};

export default function FeatureCard({
  title,
  description,
  icon,
  index = 0,
}: FeatureCardProps) {
  const Icon = iconMap[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300"
    >
      {/* Animated background on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-cyan-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>

      <div className="relative z-10 space-y-4">
        {/* Icon */}
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-purple-500/50 transition-all duration-300">
          {Icon && <Icon className="w-6 h-6 text-white" />}
        </div>

        {/* Content */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Border animation on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>
    </motion.div>
  );
}

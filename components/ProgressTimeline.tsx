'use client';

import { motion } from 'framer-motion';
import { BridgeStatus } from '@/types';
import {
  CheckCircle,
  Lock,
  Radio,
  Zap,
} from 'lucide-react';

interface ProgressTimelineProps {
  status: BridgeStatus;
  estimatedTime: number;
}

export default function ProgressTimeline({
  status,
  estimatedTime,
}: ProgressTimelineProps) {
  const steps = [
    { label: 'Submitted', icon: CheckCircle },
    { label: 'Locked', icon: Lock },
    { label: 'Relayed', icon: Radio },
    { label: 'Completed', icon: Zap },
  ];

  const getProgressIndex = () => {
    switch (status) {
      case 'Completed':
        return 3;
      case 'Processing':
        return 2;
      case 'Pending':
        return 0;
      case 'Failed':
        return -1;
      default:
        return 0;
    }
  };

  const progressIndex = getProgressIndex();

  return (
    <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-8 backdrop-blur-sm">
      <h3 className="text-lg font-semibold text-white mb-6">Bridge Progress</h3>

      <div className="space-y-8">
        {/* Visual Timeline */}
        <div className="relative">
          {/* Connecting Line */}
          {progressIndex >= 0 && (
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute top-6 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full origin-left"
              style={{
                width: `${(progressIndex / (steps.length - 1)) * 100}%`,
              }}
            />
          )}

          {/* Steps */}
          <div className="grid grid-cols-4 gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index <= progressIndex;
              const isCurrent = index === progressIndex;

              return (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center"
                >
                  <motion.div
                    animate={
                      isCurrent
                        ? { scale: [1, 1.1, 1] }
                        : {}
                    }
                    transition={{
                      repeat: isCurrent ? Infinity : 0,
                      duration: 2,
                    }}
                    className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                      isActive
                        ? 'bg-gradient-to-br from-purple-500 to-cyan-500 text-white'
                        : 'bg-gray-700 text-gray-400'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </motion.div>
                  <span
                    className={`text-sm font-medium text-center transition ${
                      isActive ? 'text-white' : 'text-gray-400'
                    }`}
                  >
                    {step.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Status Info */}
        <div className="bg-black/50 rounded-lg p-4 border border-purple-500/10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400">Current Status</span>
            <span className="text-purple-400 font-semibold capitalize">
              {status}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Estimated Time</span>
            <span className="text-white font-semibold">
              {Math.floor(estimatedTime / 60)} min {estimatedTime % 60} sec
            </span>
          </div>
        </div>

        {/* Message */}
        <div className="text-sm text-gray-400 text-center">
          {status === 'Completed' && (
            'Your tokens have been successfully bridged!'
          )}
          {status === 'Processing' && (
            'Your bridge transaction is being relayed across the network. This usually takes 5-15 minutes.'
          )}
          {status === 'Pending' && (
            'Transaction submitted. Waiting for confirmation on the source chain.'
          )}
          {status === 'Failed' && (
            'Bridge transaction failed. Please try again.'
          )}
        </div>
      </div>
    </div>
  );
}

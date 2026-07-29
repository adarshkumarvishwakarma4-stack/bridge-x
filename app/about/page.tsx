'use client';

import { motion } from 'framer-motion';
import { User, Link as LinkIcon, Lock, Radio } from 'lucide-react';
import { BRIDGE_ARCHITECTURE } from '@/utils/constants';

const iconMap: Record<string, React.ReactNode> = {
  User: <User className="w-6 h-6" />,
  Link: <LinkIcon className="w-6 h-6" />,
  Lock: <Lock className="w-6 h-6" />,
  Radio: <Radio className="w-6 h-6" />,
};

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="min-h-screen bg-black overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-16"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              About BridgeX
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Understanding cross-chain asset transfers and how BridgeX enables seamless token movement across blockchains
            </p>
          </div>

          {/* What is a Bridge Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-3xl p-8 md:p-12 backdrop-blur-sm space-y-6"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                What is a Cross-Chain Bridge?
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                A cross-chain bridge is a protocol that enables users to transfer digital assets from one blockchain network to another. Instead of being locked to a single chain, bridges create a trustless communication channel between different blockchains, allowing tokens and data to move seamlessly across the ecosystem.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white">Key Benefits:</h3>
              <ul className="space-y-3">
                {[
                  'Access liquidity across multiple chains',
                  'Reduced transaction costs by optimizing routes',
                  'Portfolio diversification across ecosystems',
                  'Participate in opportunities on any blockchain',
                ].map((benefit, index) => (
                  <li key={index} className="flex gap-3 text-gray-300">
                    <span className="text-purple-400 font-bold">→</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Architecture Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                Bridge Architecture
              </h2>
              <p className="text-gray-400">How tokens flow through the BridgeX protocol</p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              className="grid grid-cols-1 md:grid-cols-5 gap-4 relative"
            >
              {BRIDGE_ARCHITECTURE.map((item, index) => (
                <motion.div
                  key={item.label}
                  className="relative"
                >
                  {/* Connection line */}
                  {index < BRIDGE_ARCHITECTURE.length - 1 && (
                    <div className="hidden md:block absolute top-20 -right-3 w-6 h-1 bg-gradient-to-r from-purple-500 to-cyan-500"></div>
                  )}

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm text-center space-y-4 hover:border-purple-500/50 transition-all duration-300"
                  >
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white mx-auto">
                      {iconMap[item.icon]}
                    </div>
                    <h3 className="text-white font-semibold">{item.label}</h3>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* How It Works */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                The Bridge Process
              </h2>
              <p className="text-gray-400">Step-by-step flow of a bridge transaction</p>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: 'User Initiation',
                  description:
                    'User connects wallet and selects source chain, destination chain, token, and amount',
                },
                {
                  title: 'Source Chain Lock',
                  description:
                    'Tokens are locked in the source chain bridge smart contract and cannot be moved',
                },
                {
                  title: 'Verification',
                  description:
                    'Bridge validators verify the transaction on the source chain through consensus',
                },
                {
                  title: 'Relay Process',
                  description:
                    'Relayers communicate the verified transaction data to the destination chain',
                },
                {
                  title: 'Minting/Unlocking',
                  description:
                    'Tokens are either minted on destination chain or unlocked if they already exist there',
                },
                {
                  title: 'User Receipt',
                  description:
                    'User receives equivalent tokens on destination chain. Transaction is complete!',
                },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-xl p-6 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300"
                >
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{step.title}</h3>
                      <p className="text-gray-400 text-sm">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Security Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-3xl p-8 md:p-12 backdrop-blur-sm space-y-6"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Security & Trust
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg mb-6">
                BridgeX employs multiple layers of security to ensure your assets remain safe throughout the bridging process. Our infrastructure is designed to be resilient, transparent, and auditable by the community.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Smart Contract Audits',
                  description: 'All contracts are audited by leading security firms',
                },
                {
                  title: 'Multi-Sig Protection',
                  description: 'Critical operations require multiple validator signatures',
                },
                {
                  title: 'Rate Limiting',
                  description: 'Transaction limits prevent large-scale exploits',
                },
                {
                  title: 'Emergency Pause',
                  description: 'Protocol can be paused if suspicious activity is detected',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-black/50 rounded-lg p-4 border border-purple-500/20"
                >
                  <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Future Integrations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-3xl p-8 md:p-12 backdrop-blur-sm space-y-6"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Bridge Protocols We Support
              </h2>
              <p className="text-gray-300 leading-relaxed text-lg mb-6">
                BridgeX is built to integrate with leading cross-chain protocols. Our modular architecture allows us to support multiple bridge standards, giving users flexibility and choice.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  name: 'LayerZero',
                  status: 'Coming Soon',
                },
                {
                  name: 'Wormhole',
                  status: 'Coming Soon',
                },
                {
                  name: 'Axelar',
                  status: 'Coming Soon',
                },
                {
                  name: 'Chainlink CCIP',
                  status: 'Coming Soon',
                },
              ].map((protocol, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-black/50 rounded-lg p-6 border border-purple-500/20 flex items-center justify-between"
                >
                  <span className="text-white font-semibold">{protocol.name}</span>
                  <span className="text-amber-400 text-sm font-medium">{protocol.status}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

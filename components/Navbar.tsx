'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import WalletButton from './WalletButton';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-purple-500/20 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative px-3 py-2 bg-black rounded-lg">
                <Zap className="w-5 h-5 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400" />
              </div>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent hidden sm:block">
              BridgeX
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/dashboard" className="text-gray-300 hover:text-white transition">
              Dashboard
            </Link>
            <Link href="/about" className="text-gray-300 hover:text-white transition">
              About
            </Link>
            <a href="https://github.com" className="text-gray-300 hover:text-white transition">
              GitHub
            </a>
            <WalletButton />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-white"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/dashboard"
              className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-purple-500/10 rounded-lg transition"
            >
              Dashboard
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-purple-500/10 rounded-lg transition"
            >
              About
            </Link>
            <a
              href="https://github.com"
              className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-purple-500/10 rounded-lg transition"
            >
              GitHub
            </a>
            <div className="pt-2">
              <WalletButton />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { Network, ChevronDown } from 'lucide-react';
import { Chain } from '@/types';

interface ChainSelectorProps {
  label: string;
  value: string;
  onChange: (chain: string) => void;
  disabled?: boolean;
}

export default function ChainSelector({
  label,
  value,
  onChange,
  disabled,
}: ChainSelectorProps) {
  const [chains, setChains] = useState<Chain[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChains = async () => {
      try {
        const res = await fetch('/api/chains');
        const data = await res.json();
        setChains(data);
      } catch (error) {
        console.error('Failed to fetch chains:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchChains();
  }, []);

  const selectedChain = chains.find((c) => c.name === value);

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-300 mb-2">
        {label}
      </label>
      <button
        onClick={() => !disabled && setOpen(!open)}
        disabled={disabled}
        className="w-full px-4 py-3 rounded-lg bg-purple-500/10 border border-purple-500/30 text-left hover:border-purple-500/50 transition flex items-center justify-between disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span className="flex items-center gap-2">
          {selectedChain ? (
            <>
              <span className="text-lg">{selectedChain.logo}</span>
              <div>
                <div className="text-white font-medium">{selectedChain.name}</div>
                <div className="text-xs text-gray-400">{selectedChain.symbol}</div>
              </div>
            </>
          ) : (
            <span className="text-gray-400">Select chain...</span>
          )}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transition ${
            open ? 'transform rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-black border border-purple-500/30 rounded-lg shadow-xl z-50">
          {loading ? (
            <div className="p-4 text-center text-gray-400">Loading chains...</div>
          ) : (
            <div className="max-h-60 overflow-y-auto">
              {chains.map((chain) => (
                <button
                  key={chain._id}
                  onClick={() => {
                    onChange(chain.name);
                    setOpen(false);
                  }}
                  className={`w-full px-4 py-3 text-left hover:bg-purple-500/10 transition flex items-center gap-3 ${
                    value === chain.name ? 'bg-purple-500/20 border-l-2 border-purple-500' : ''
                  }`}
                >
                  <span className="text-lg">{chain.logo}</span>
                  <div>
                    <div className="text-white font-medium text-sm">
                      {chain.name}
                    </div>
                    <div className="text-xs text-gray-400">{chain.symbol}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

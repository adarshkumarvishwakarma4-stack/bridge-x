'use client';

import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { Token } from '@/types';

interface TokenSelectorProps {
  label: string;
  value: string;
  onChange: (token: string) => void;
  sourceChain?: string;
  destinationChain?: string;
  disabled?: boolean;
}

export default function TokenSelector({
  label,
  value,
  onChange,
  sourceChain,
  destinationChain,
  disabled,
}: TokenSelectorProps) {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTokens = async () => {
      try {
        const res = await fetch('/api/tokens');
        const data = await res.json();
        setTokens(data);
      } catch (error) {
        console.error('Failed to fetch tokens:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTokens();
  }, []);

  const selectedToken = tokens.find((t) => t.symbol === value);

  // Filter tokens based on supported chains
  const filteredTokens = tokens.filter((token) => {
    if (!sourceChain && !destinationChain) return true;
    const supportsBoth =
      token.supportedChains.includes(sourceChain || '') &&
      token.supportedChains.includes(destinationChain || '');
    return supportsBoth;
  });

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
          {selectedToken ? (
            <div>
              <div className="text-white font-medium">{selectedToken.symbol}</div>
              <div className="text-xs text-gray-400">{selectedToken.name}</div>
            </div>
          ) : (
            <span className="text-gray-400">Select token...</span>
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
            <div className="p-4 text-center text-gray-400">Loading tokens...</div>
          ) : (
            <div className="max-h-60 overflow-y-auto">
              {filteredTokens.length > 0 ? (
                filteredTokens.map((token) => (
                  <button
                    key={token._id}
                    onClick={() => {
                      onChange(token.symbol);
                      setOpen(false);
                    }}
                    className={`w-full px-4 py-3 text-left hover:bg-purple-500/10 transition ${
                      value === token.symbol
                        ? 'bg-purple-500/20 border-l-2 border-purple-500'
                        : ''
                    }`}
                  >
                    <div className="text-white font-medium text-sm">
                      {token.symbol}
                    </div>
                    <div className="text-xs text-gray-400">{token.name}</div>
                  </button>
                ))
              ) : (
                <div className="p-4 text-center text-gray-400 text-sm">
                  No tokens available for selected chains
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

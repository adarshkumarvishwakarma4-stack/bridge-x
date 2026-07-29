'use client';

import { LogOut, Loader2 } from 'lucide-react';
import { useMidnightWallet } from '@/hooks/useMidnightWallet';

export default function WalletButton() {
  const {
    address: midnightAddress,
    network: midnightNetwork,
    isConnected: midnightConnected,
    isLoading: midnightLoading,
    error: midnightError,
    connect: connectMidnight,
    disconnect: disconnectMidnight,
  } = useMidnightWallet();

  return (
    <div className="flex flex-col items-end gap-1.5 w-full md:w-auto">
      {/* ── Midnight Wallet Connect Button / Pill ───────────────────── */}
      {midnightConnected ? (
        <div className="flex items-center gap-2 bg-purple-900/40 border border-purple-500/50 rounded-xl px-4 py-2 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <div className="flex flex-col">
            <span className="text-purple-200 font-bold">Midnight Wallet</span>
            <span className="text-gray-300">
              {midnightAddress?.slice(0, 8)}...{midnightAddress?.slice(-5)}
            </span>
          </div>
          {midnightNetwork && (
            <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] uppercase font-sans font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              {midnightNetwork}
            </span>
          )}
          <button
            onClick={disconnectMidnight}
            className="ml-2 text-gray-400 hover:text-red-400 transition"
            title="Disconnect Midnight Wallet"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button
          onClick={() => connectMidnight().catch(() => {})}
          disabled={midnightLoading}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white text-sm font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 w-full md:w-auto"
        >
          {midnightLoading ? (
            <Loader2 className="w-4 h-4 animate-spin text-cyan-300" />
          ) : (
            <span className="text-base">🌙</span>
          )}
          <span>{midnightLoading ? 'Connecting Midnight...' : 'Connect Midnight (Lace)'}</span>
        </button>
      )}

      {midnightError && (
        <div className="w-full text-center text-[11px] text-amber-400 bg-amber-950/40 border border-amber-500/30 rounded-lg px-2 py-1">
          ⚠️ Midnight: {midnightError}
        </div>
      )}
    </div>
  );
}

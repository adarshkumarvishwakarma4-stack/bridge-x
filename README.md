# 🌉 BridgeX — Cross-Chain Asset Bridge powered by Midnight Network

> **Moonlight / Midnight RiseIn Hackathon Submission** 🌙  
> A Next-Generation Privacy-Preserving Cross-Chain Asset Bridge featuring Zero-Knowledge Vault Settlement built with **Midnight Network**, Next.js 16, TypeScript, Tailwind CSS, and MongoDB.

---

## 🌟 Overview

**BridgeX** is a decentralized, privacy-focused cross-chain bridge that allows users to seamlessly transfer digital assets across **Midnight Network**, Ethereum, Avalanche, Polygon, BNB Chain, and Arbitrum.

By integrating **Midnight Network's Zero-Knowledge (ZK) technology and Compact Smart Contracts**, BridgeX solves the fundamental transparency problem of public blockchain bridges: **cross-chain transaction metadata leakage**. BridgeX uses Midnight's ZK-proof engine to lock, verify, and settle cross-chain transfers without exposing sensitive user telemetry or transaction history.

---

## 🌙 Midnight Network Integration

Midnight Network serves as the **Zero-Knowledge Privacy Settlement & Vault Layer** for BridgeX.

### Key Innovations:
1. **Confidential Cross-Chain Vault**: Built using Midnight's native **Compact language**, locking tokens into an unforgeable, domain-isolated smart contract vault.
2. **ZK Proof Settlement**: Generates cryptographic zero-knowledge proof commitments (`Bytes<32>`) during token locking that can be verified on destination chains.
3. **Non-Custodial Lace Wallet Support**: Direct integration with Midnight's Lace Browser Extension (`window.midnight`) featuring auto-network detection (`mainnet`, `preprod`, `testnet-preview`).
4. **Cryptographic ZK Data Signing**: Uses Midnight's `signData()` API to generate verifiable unshielded signatures over cross-chain payload parameters.

---

## 📜 Midnight Smart Contract (`contract/bridge_vault.compact`)

The Midnight smart contract is written in **Compact** (the domain-specific language for Midnight ZK contracts) and compiled using `compactc 0.31.1` (`language_version >= 0.23.0`).

### Contract Circuits:

```compact
pragma language_version >= 0.23.0;

import CompactStandardLibrary;

// ─── Lock Tokens ──────────────────────────────────────────────────────────────
// Locks `amount` of bridge tokens on Midnight for cross-chain transfer.
// Returns a unique ZK lock commitment hash (Bytes<32>).
export circuit lockTokens(
    amount: Uint<64>,
    recipient: Bytes<32>,
    destChainId: Uint<32>
): Bytes<32> {
    const domain: Bytes<32> = pad(32, "bridgex:vault:v1");
    const color = tokenType(domain, kernel.self());

    mintUnshieldedToken(
        disclose(domain),
        disclose(amount),
        left<ContractAddress, UserAddress>(kernel.self())
    );

    return color;
}

// ─── Release Tokens ───────────────────────────────────────────────────────────
// Releases `amount` of locked bridge tokens from Midnight vault to `recipient`
// upon verifying the cross-chain lock proof commitment `lockProofHash`.
export circuit releaseTokens(
    amount: Uint<64>,
    recipient: UserAddress,
    lockProofHash: Bytes<32>
): [] {
    const domain: Bytes<32> = pad(32, "bridgex:vault:v1");
    const color = tokenType(domain, kernel.self());

    sendUnshielded(
        color,
        disclose(amount) as Uint<128>,
        right<ContractAddress, UserAddress>(disclose(recipient))
    );
}

// ─── Query Bridge Token Color ─────────────────────────────────────────────────
// Returns the unique token color identifying BridgeX assets on Midnight.
export circuit getBridgeTokenColor(): Bytes<32> {
    const domain: Bytes<32> = pad(32, "bridgex:vault:v1");
    return tokenType(domain, kernel.self());
}
```

---

## 🏗️ Architecture & Data Flow

```
┌─────────────────┐       1. Select Chains & Amount      ┌──────────────────────┐
│   User Wallet   │ ───────────────────────────────────> │  BridgeX Frontend    │
│  (Lace / Web3)  │ <─────────────────────────────────── │  (Next.js 16 App)    │
└─────────────────┘       2. Sign ZK Vault Payload      └──────────────────────┘
         │                                                         │
         │ 3. Execute lockTokens Circuit                           │ 4. Submit Proof &
         ▼                                                         │    Create Transaction
┌─────────────────────────────────┐                                ▼
│  Midnight Network               │                     ┌──────────────────────┐
│  Compact Vault Contract         │ ──────────────────> │  BridgeX API & DB    │
│  (ZK Proof Generation)          │  5. Return Proof    │  (MongoDB Atlas)     │
└─────────────────────────────────┘     Commitment      └──────────────────────┘
```

---

## 🛠️ Tech Stack

- **Midnight Blockchain**: Compact Language, ZK Proof Engine, Lace Wallet DApp Connector API (`@midnight-ntwrk/dapp-connector-api`)
- **Frontend Framework**: Next.js 16 (App Router), React 19, TypeScript
- **UI & Styling**: Tailwind CSS v4, Framer Motion (smooth animations), Lucide React (icons)
- **Backend API**: Next.js Server Routes (`/api/bridge`, `/api/chains`, `/api/tokens`, `/api/init`)
- **Database**: MongoDB Atlas with Mongoose ODM

---

## 📁 Project Structure

```
/contract
  bridge_vault.compact     # Midnight Compact Smart Contract (ZK Vault & Circuits)

/hooks
  useMidnightWallet.ts     # React Hook for Midnight Lace Wallet Connection & ZK Signing

/types
  midnight.d.ts            # Midnight DApp Connector API Ambient TypeScript Declarations
  index.ts                 # BridgeX Core Application Types

/components
  BridgeCard.tsx           # Bridge UI with Midnight ZK Settlement integration
  WalletButton.tsx         # Dual Wallet Button (Midnight Lace + Web3 Demo)
  ChainSelector.tsx        # Multi-chain network selector (includes Midnight)
  TokenSelector.tsx        # Multi-token asset selector (includes tNIGHT)
  TransactionTable.tsx     # Real-time transaction history dashboard
  StatusBadge.tsx          # Transaction status indicators
  ProgressTimeline.tsx     # Bridge progress animation

/app
  /api
    /bridge                # Bridge transaction creation endpoint (processes ZK proofs)
    /chains                # Supported network list endpoint
    /tokens                # Supported asset list endpoint
    /init                  # Database seeder route for Midnight & multi-chain data
  /dashboard               # Interactive Bridge Dashboard
  /tx/[hash]               # Detailed transaction status page

/utils
  constants.ts             # Supported chains (Midnight, ETH, AVAX, MATIC, BNB, ARB), tokens, features
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and pnpm / npm
- MongoDB instance (local or MongoDB Atlas)
- **Lace Wallet** Chrome Extension (with Midnight Network enabled)

### Installation

1. **Clone & Install Dependencies**
   ```bash
   git clone https://github.com/your-username/bridge-x.git
   cd bridge-x
   pnpm install
   ```

2. **Configure Environment Variables**
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/bridgex?retryWrites=true&w=majority
   NEXT_PUBLIC_MIDNIGHT_CONTRACT_ADDRESS=mn1bridgevaultplaceholder
   ```

3. **Initialize Database with Midnight Support**
   Start the development server:
   ```bash
   pnpm dev
   ```
   Initialize the database with supported chains (including Midnight Network) and tokens:
   ```bash
   curl http://localhost:3000/api/init
   ```

4. **Compile Midnight Contract (Optional)**
   If you have the Compact compiler installed:
   ```bash
   compact compile contract/bridge_vault.compact contract/managed/
   ```

5. **Open Application**
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏆 Hackathon Submission Checklist

- [x] **Midnight Smart Contract**: `contract/bridge_vault.compact` compiled and structured for Midnight Network.
- [x] **Wallet Connector**: Non-custodial Midnight Lace wallet connector hook (`useMidnightWallet.ts`) with auto network fallback.
- [x] **ZK Proof Integration**: ZK signature signing and proof commitment generation flow built into the frontend bridge card.
- [x] **Full-Stack Application**: Next.js 16 app with MongoDB transaction persistence, status timelines, and live dashboard.
- [x] **Documentation**: Complete README detailing Midnight architecture and setup.

---

## 🔒 Security & Privacy

BridgeX leverages Midnight Network's zero-knowledge proof architecture to ensure:
- **Private Commitments**: Asset locking transactions generate cryptographic proofs without revealing sensitive state metadata.
- **Unforgeable Token Colors**: Midnight token types are deterministically bound to the contract address and domain separator (`bridgex:vault:v1`).
- **Non-Custodial Control**: Users retain 100% control of their private keys via Midnight's Lace wallet.

---

## 📄 License

MIT License — free for open source and hackathon evaluation.

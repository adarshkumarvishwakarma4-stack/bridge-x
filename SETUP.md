# BridgeX Setup Guide

## Quick Start

### 1. Environment Setup

Add your MongoDB URI to `.env.local`:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bridgex?retryWrites=true&w=majority
```

**Get your MongoDB connection string:**
- Visit [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Click "Connect" → "Connect your application"
- Copy the connection string
- Replace `<username>` and `<password>` with your credentials

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Start Development Server

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

### 4. Initialize Database

In a new terminal:

```bash
curl http://localhost:3000/api/init
```

This populates your database with 5 blockchain networks and 4 supported tokens.

## Application Structure

### Pages

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Hero, features, supported networks, how it works |
| Dashboard | `/dashboard` | Bridge card, transaction table, stats |
| Transaction Details | `/tx/[hash]` | Transaction info, progress timeline |
| About | `/about` | Bridge architecture, security, protocols |

### API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/chains` | Get supported blockchains |
| GET | `/api/tokens` | Get supported tokens |
| POST | `/api/bridge` | Create new bridge transaction |
| GET | `/api/transactions` | List recent transactions |
| GET | `/api/transaction/[hash]` | Get transaction details |
| PATCH | `/api/transaction/[hash]` | Update transaction status |
| GET | `/api/init` | Initialize database |

### Components

**Layout Components:**
- `Navbar` - Top navigation with wallet button
- `Footer` - Footer with links

**Bridge Components:**
- `BridgeCard` - Main bridge interface
- `ChainSelector` - Blockchain dropdown
- `TokenSelector` - Token dropdown
- `TransactionTable` - Transaction list with filters

**Status Components:**
- `StatusBadge` - Transaction status indicator
- `ProgressTimeline` - Bridge progress visualization

**Feature Components:**
- `FeatureCard` - Feature showcase cards
- `ChainCard` - Blockchain network card

### Models

**Chain**
```typescript
{
  name: string;      // "Ethereum"
  symbol: string;    // "ETH"
  chainId: number;   // 1
  logo: string;      // "⟠"
}
```

**Token**
```typescript
{
  symbol: string;
  name: string;
  decimals: number;
  supportedChains: string[];
}
```

**Transaction**
```typescript
{
  walletAddress: string;
  txHash: string;
  sourceChain: string;
  destinationChain: string;
  token: string;
  amount: number;
  bridgeFee: number;
  gasFee: number;
  estimatedTime: number;
  status: "Pending" | "Processing" | "Completed" | "Failed";
  createdAt: Date;
  updatedAt: Date;
}
```

## Features

### Frontend
- ✅ Dark theme with purple, blue, cyan gradients
- ✅ Glassmorphism design
- ✅ Framer Motion animations
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Real-time transaction updates
- ✅ Dummy wallet connection demo

### Backend
- ✅ MongoDB Atlas for persistent storage
- ✅ Mongoose ODM with proper schemas
- ✅ RESTful API routes
- ✅ Input validation
- ✅ Error handling
- ✅ Database initialization endpoint

### Security
- ✅ Environment variable protection
- ✅ MongoDB connection pooling
- ✅ Transaction hash validation
- ✅ Status enum restrictions

## Customization

### Change Theme Colors

Edit `/app/globals.css`:

```css
@layer base {
  :root {
    --primary: 280 100% 50%;    /* Purple */
    --secondary: 186 100% 50%;  /* Cyan */
    --accent: 200 100% 50%;     /* Blue */
  }
}
```

### Add More Chains

Edit `/utils/constants.ts` and add to `SUPPORTED_CHAINS`, then run `/api/init` to refresh database.

### Modify Bridge Fees

Edit `/app/api/bridge/route.ts`:

```typescript
const bridgeFee = parseFloat((amount * 0.001).toFixed(6)); // Change 0.001 (0.1%)
```

## Troubleshooting

### "MongoDB connection failed"
- Check `MONGODB_URI` in `.env.local`
- Verify IP whitelist in MongoDB Atlas (allow 0.0.0.0/0 for development)
- Test connection: `curl http://localhost:3000/api/chains`

### "No transactions showing"
- Run `/api/init` to populate database
- Check browser console for errors
- Verify MongoDB Atlas has the data

### "Styling looks wrong"
- Clear `.next` folder: `rm -rf .next`
- Restart dev server: `pnpm dev`
- Clear browser cache (hard refresh: Ctrl+Shift+R)

### "Icon import errors"
- Verify lucide-react is installed: `pnpm list lucide-react`
- Check icon names match lucide-react exports
- Use correct icon names (e.g., `GitBranch` not `Github`)

## Deployment

### Vercel

1. Push code to GitHub
2. Import project to Vercel
3. Add `MONGODB_URI` environment variable
4. Deploy!

```bash
vercel deploy --prod
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN pnpm install
RUN pnpm build
CMD ["pnpm", "start"]
```

## Future Enhancements

- [ ] Real wallet connection (MetaMask, WalletConnect)
- [ ] Actual bridge protocol integration (LayerZero, Wormhole)
- [ ] User authentication and profiles
- [ ] Transaction history and analytics
- [ ] Real-time bridge status updates
- [ ] Fee optimization algorithms
- [ ] Multi-language support
- [ ] Advanced filtering and sorting

## Performance

**Optimizations Already Implemented:**
- ✅ Server-side data fetching
- ✅ Client-side caching with SWR patterns
- ✅ Image optimization
- ✅ Code splitting with dynamic imports
- ✅ CSS minification via Tailwind
- ✅ Responsive images

## Development Commands

```bash
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm seed             # Seed database (alternative to /api/init)
```

## Support

For issues or questions:
1. Check the README.md
2. Review the debug logs
3. Check MongoDB Atlas status
4. Verify environment variables

## Architecture Notes

- **Clean separation**: Components, types, utilities, models
- **Reusable components**: DRY principle throughout
- **Type-safe**: Full TypeScript support
- **Scalable**: Ready for real bridge protocol integration
- **Production-ready**: Error handling, validation, logging

---

**Happy bridging! 🌉**

# 🚀 Quick Start Guide

## Prerequisites Check
- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] MetaMask browser extension installed
- [ ] Git installed

## Setup Steps

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Setup Environment Variables
\`\`\`bash
# Copy the example file
cp .env.example .env

# Edit .env and add:
# - NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID (from cloud.walletconnect.com)
# - Other RPC URLs if deploying to testnets
\`\`\`

### 3. Start Local Blockchain (Terminal 1)
\`\`\`bash
npm run node
\`\`\`

### 4. Deploy Smart Contracts (Terminal 2)
\`\`\`bash
npm run deploy
\`\`\`

**Save the contract addresses** that are printed! You'll need them for the frontend.

### 5. Update Contract Addresses
Edit \`src/config/contracts.ts\` and add your deployed contract addresses to the \`localhost\` section.

### 6. Start Development Server
\`\`\`bash
npm run dev
\`\`\`

### 7. Open Your Browser
Navigate to [http://localhost:3000](http://localhost:3000)

### 8. Connect Your Wallet
- Click "Connect Wallet" in the top right
- Select MetaMask
- Switch to your local network (Hardhat) if prompted
- Import one of the test accounts from the Hardhat node

### 9. Start Posting!
You're all set! Create your first decentralized post.

---

## Deploying to Testnet (Sepolia)

### 1. Get Test ETH
- Go to [Sepolia Faucet](https://sepoliafaucet.com/)
- Enter your wallet address
- Wait for ETH to arrive

### 2. Get RPC URL
- Sign up at [Alchemy](https://www.alchemy.com)
- Create a new app on Sepolia
- Copy the RPC URL
- Add to \`.env\` as \`SEPOLIA_RPC_URL\`

### 3. Add Private Key
**⚠️ NEVER use your main wallet! Create a new wallet for testing.**
- Export your wallet private key
- Add to \`.env\` as \`PRIVATE_KEY\`

### 4. Deploy
\`\`\`bash
npx hardhat run scripts/deploy.ts --network sepolia
\`\`\`

### 5. Update Frontend
- Add contract addresses to \`src/config/contracts.ts\` under \`sepolia\`
- Rebuild: \`npm run build\`

---

## Common Issues

### "Cannot find module 'xyz'"
Run: \`npm install\`

### "Insufficient funds"
Make sure your wallet has enough ETH on the network you're using.

### "Connection refused"
Make sure Hardhat node is running: \`npm run node\`

### PowerShell execution policy error
Use: \`cmd /c npm install\` or \`cmd /c npm run dev\`

---

## Development Tips

### Useful Commands
\`\`\`bash
# Compile contracts
npm run compile

# Run tests
npm run test

# Check for errors
npm run lint

# Build for production
npm run build
\`\`\`

### Reset Local Blockchain
If things get weird, restart the Hardhat node:
1. Stop: Ctrl+C in the terminal running \`npm run node\`
2. Start: \`npm run node\`
3. Redeploy: \`npm run deploy\`

### Clear Browser Cache
Sometimes MetaMask gets confused. Reset it:
- MetaMask → Settings → Advanced → Reset Account

---

## Next Steps

1. ✅ Basic setup complete
2. 🎨 Customize the UI/styling
3. 📝 Add more features (comments, shares, etc.)
4. 🧪 Write tests for smart contracts
5. 🔒 Security audit before mainnet
6. 🚀 Deploy to production

**Happy building! 🎉**

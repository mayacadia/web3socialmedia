# Web3 Decentralized Social Media Platform 🚀

A censorship-resistant social media platform built on Web3 principles where users truly own their data. Content is stored on IPFS, and all interactions are governed by smart contracts on Ethereum-compatible blockchains.

![Web3 Social](https://img.shields.io/badge/Web3-Social-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Solidity](https://img.shields.io/badge/Solidity-0.8.20-orange)
![Next.js](https://img.shields.io/badge/Next.js-14-black)

## ✨ Features

### Core Features
- 🔐 **Wallet Authentication** - Connect with MetaMask, WalletConnect, and more
- 📝 **Decentralized Posts** - Create posts stored permanently on IPFS
- 💬 **Social Interactions** - Like, comment, and share content
- 👤 **Profile NFTs** - Your profile is a unique, non-transferable NFT
- 💰 **Tip Creators** - Support content creators with crypto tips
- 🔗 **Follow System** - Build your decentralized network
- 🎨 **Media Support** - Upload images and videos to IPFS

### Advanced Features
- ⛓️ **Multi-Chain Support** - Works on Ethereum, Polygon, and Arbitrum
- 🌓 **Dark Mode** - Beautiful UI with light/dark themes
- 📱 **Responsive Design** - Works on all devices
- 🔒 **Censorship Resistant** - No central authority can delete your content
- 🏆 **Verified Profiles** - Platform verification system
- 💎 **Token Gating** - NFT-based access control (coming soon)

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Web3 Libraries**: wagmi, viem
- **Wallet Connection**: RainbowKit
- **State Management**: Zustand
- **Icons**: Lucide React

### Smart Contracts
- **Language**: Solidity 0.8.20
- **Framework**: Hardhat
- **Libraries**: OpenZeppelin Contracts
- **Testing**: Hardhat Test Suite

### Storage & Infrastructure
- **Decentralized Storage**: IPFS (Helia / Pinata)
- **Blockchain**: Ethereum, Polygon, Arbitrum
- **Deployment**: Vercel
- **Indexing**: The Graph (optional)

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- MetaMask or compatible Web3 wallet
- Git

### Setup

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/web3-social.git
   cd web3-social
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Configure environment variables**
   \`\`\`bash
   cp .env.example .env
   \`\`\`
   
   Fill in your environment variables in \`.env\`:
   - Get a WalletConnect Project ID from [cloud.walletconnect.com](https://cloud.walletconnect.com)
   - Get RPC URLs from [Alchemy](https://www.alchemy.com) or [Infura](https://infura.io)
   - Get Pinata credentials from [pinata.cloud](https://pinata.cloud)

4. **Compile smart contracts**
   \`\`\`bash
   npm run compile
   \`\`\`

5. **Run local blockchain (for development)**
   \`\`\`bash
   npm run node
   \`\`\`

6. **Deploy contracts (in a new terminal)**
   \`\`\`bash
   # For local development
   npm run deploy

   # For testnet (Sepolia)
   npx hardhat run scripts/deploy.ts --network sepolia
   \`\`\`

7. **Update contract addresses**
   - Copy the deployed contract addresses
   - Add them to your \`.env\` file

8. **Start the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

9. **Open your browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - Connect your wallet and start posting!

## 🚀 Deployment

### Deploy Smart Contracts

\`\`\`bash
# Deploy to Sepolia testnet
npx hardhat run scripts/deploy.ts --network sepolia

# Deploy to Polygon
npx hardhat run scripts/deploy.ts --network polygon

# Deploy to Arbitrum
npx hardhat run scripts/deploy.ts --network arbitrum
\`\`\`

### Deploy Frontend

\`\`\`bash
# Build the application
npm run build

# Deploy to Vercel (recommended)
vercel deploy
\`\`\`

## 📚 Project Structure

\`\`\`
web3-social/
├── contracts/              # Solidity smart contracts
│   ├── Web3Social.sol     # Main social media contract
│   └── ProfileNFT.sol     # Profile NFT contract
├── scripts/               # Deployment scripts
│   └── deploy.ts
├── src/
│   ├── app/              # Next.js app directory
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   └── globals.css   # Global styles
│   ├── components/       # React components
│   │   ├── navbar.tsx
│   │   ├── feed.tsx
│   │   ├── create-post.tsx
│   │   ├── post-card.tsx
│   │   └── providers.tsx
│   ├── lib/              # Utility functions
│   │   ├── ipfs.ts       # IPFS utilities
│   │   └── utils.ts      # Helper functions
│   └── hooks/            # Custom React hooks
├── hardhat.config.ts     # Hardhat configuration
├── tailwind.config.ts    # TailwindCSS config
└── package.json
\`\`\`

## 📖 Smart Contract Overview

### Web3Social Contract

Main contract handling all social interactions:

- \`createPost(contentHash)\` - Create a new post
- \`likePost(postId)\` - Like a post
- \`unlikePost(postId)\` - Unlike a post
- \`tipPost(postId)\` - Tip the post author
- \`deletePost(postId)\` - Delete your post
- \`followUser(address)\` - Follow a user
- \`unfollowUser(address)\` - Unfollow a user
- \`updateProfile(profileHash)\` - Update profile metadata

### ProfileNFT Contract

NFT-based profile system:

- \`mintProfile(tokenURI)\` - Mint your profile NFT
- \`updateProfileURI(tokenURI)\` - Update profile metadata
- \`verifyProfile(tokenId)\` - Verify a profile (admin only)

## 🧪 Testing

\`\`\`bash
# Run smart contract tests
npx hardhat test

# Run with coverage
npx hardhat coverage

# Test specific file
npx hardhat test test/Web3Social.test.ts
\`\`\`

## 🔐 Security

- Smart contracts are based on OpenZeppelin's audited libraries
- ReentrancyGuard protection on financial functions
- Access control with Ownable pattern
- Non-transferable profile NFTs to prevent identity theft

**⚠️ WARNING**: This is a demo project. Do not deploy to mainnet without thorough auditing!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Hardhat](https://hardhat.org/)
- [RainbowKit](https://www.rainbowkit.com/)
- [OpenZeppelin](https://www.openzeppelin.com/)
- [IPFS](https://ipfs.tech/)
- [shadcn/ui](https://ui.shadcn.com/)

## 📞 Support

- 📧 Email: your@email.com
- 🐦 Twitter: [@yourtwitter](https://twitter.com/yourtwitter)
- 💬 Discord: [Join our community](https://discord.gg/yourserver)

## 🗺️ Roadmap

- [x] Basic posting and interactions
- [x] Profile NFTs
- [x] Multi-chain support
- [ ] Comments system
- [ ] Content moderation via DAO
- [ ] Token rewards for creators
- [ ] NFT-gated communities
- [ ] Direct messaging
- [ ] Video streaming integration
- [ ] Mobile app (React Native)

---

**Built with ❤️ for a decentralized future**

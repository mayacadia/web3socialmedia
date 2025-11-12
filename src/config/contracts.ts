export const contractAddresses = {
  // Update these after deploying your contracts
  web3Social: {
    localhost: '0x5FbDB2315678afecb367f032d93F642f64180aa3', // Hardhat default
    sepolia: '',
    polygon: '',
    arbitrum: '',
  },
  profileNFT: {
    localhost: '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512', // Hardhat default
    sepolia: '',
    polygon: '',
    arbitrum: '',
  },
} as const;

export type SupportedChainId = 1 | 137 | 42161 | 11155111 | 1337;

export function getContractAddress(
  contract: 'web3Social' | 'profileNFT',
  chainId: SupportedChainId
): string {
  const chainName = {
    1: 'mainnet',
    137: 'polygon',
    42161: 'arbitrum',
    11155111: 'sepolia',
    1337: 'localhost',
  }[chainId] as keyof typeof contractAddresses.web3Social;

  return contractAddresses[contract][chainName] || '';
}

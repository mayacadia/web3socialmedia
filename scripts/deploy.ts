const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying Web3 Social contracts...");

  // Deploy Web3Social contract
  const Web3Social = await ethers.getContractFactory("Web3Social");
  const web3Social = await Web3Social.deploy();
  await web3Social.waitForDeployment();
  const web3SocialAddress = await web3Social.getAddress();
  console.log("✅ Web3Social deployed to:", web3SocialAddress);

  // Deploy ProfileNFT contract
  const ProfileNFT = await ethers.getContractFactory("ProfileNFT");
  const profileNFT = await ProfileNFT.deploy();
  await profileNFT.waitForDeployment();
  const profileNFTAddress = await profileNFT.getAddress();
  console.log("✅ ProfileNFT deployed to:", profileNFTAddress);

  console.log("\n📝 Deployment Summary:");
  console.log("=======================");
  console.log("Web3Social:", web3SocialAddress);
  console.log("ProfileNFT:", profileNFTAddress);
  console.log("\n💡 Save these addresses to your .env file!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

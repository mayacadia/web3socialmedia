const { ethers } = require("hardhat");

async function main() {
  console.log("🧪 Testing Web3 Social contracts...\n");

  // Get the deployed contracts
  const web3Social = await ethers.getContractAt(
    "Web3Social",
    "0x5FbDB2315678afecb367f032d93F642f64180aa3"
  );

  const profileNFT = await ethers.getContractAt(
    "ProfileNFT",
    "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512"
  );

  console.log("✅ Contracts found!");
  console.log("Web3Social:", await web3Social.getAddress());
  console.log("ProfileNFT:", await profileNFT.getAddress());

  // Get signers
  const [owner, user1] = await ethers.getSigners();

  console.log("\n📝 Testing post creation...");
  const tx = await web3Social.connect(user1).createPost("QmTest123");
  await tx.wait();
  console.log("✅ Post created!");

  // Check post count
  const postCount = await web3Social.postCounter();
  console.log("📊 Total posts:", postCount.toString());

  // Get user posts
  const userPosts = await web3Social.getUserPosts(user1.address);
  console.log("👤 User's posts:", userPosts.toString());

  console.log("\n❤️ Testing likes...");
  const likeTx = await web3Social.connect(owner).likePost(1);
  await likeTx.wait();
  console.log("✅ Post liked!");

  // Check post details
  const post = await web3Social.posts(1);
  console.log("📄 Post details:");
  console.log("  - Author:", post.author);
  console.log("  - Content Hash:", post.contentHash);
  console.log("  - Likes:", post.likes.toString());

  console.log("\n🎉 All tests passed!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Test failed:", error);
    process.exit(1);
  });

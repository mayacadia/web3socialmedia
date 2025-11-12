// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ProfileNFT
 * @dev NFT representing user profiles with metadata stored on IPFS
 */
contract ProfileNFT is ERC721, ERC721URIStorage, Ownable {
    uint256 private _tokenIdCounter;
    mapping(address => uint256) public addressToTokenId;
    mapping(uint256 => bool) public verifiedProfiles;

    event ProfileMinted(address indexed owner, uint256 indexed tokenId, string tokenURI);
    event ProfileVerified(uint256 indexed tokenId);

    constructor() ERC721("Web3 Social Profile", "W3SP") Ownable(msg.sender) {}

    /**
     * @dev Mint a profile NFT
     * @param _tokenURI IPFS URI containing profile metadata
     */
    function mintProfile(string memory _tokenURI) external {
        require(addressToTokenId[msg.sender] == 0, "Profile already exists");

        _tokenIdCounter++;
        uint256 newTokenId = _tokenIdCounter;

        _safeMint(msg.sender, newTokenId);
        _setTokenURI(newTokenId, _tokenURI);

        addressToTokenId[msg.sender] = newTokenId;

        emit ProfileMinted(msg.sender, newTokenId, _tokenURI);
    }

    /**
     * @dev Update profile metadata
     * @param _tokenURI New IPFS URI
     */
    function updateProfileURI(string memory _tokenURI) external {
        uint256 tokenId = addressToTokenId[msg.sender];
        require(tokenId != 0, "Profile does not exist");
        require(ownerOf(tokenId) == msg.sender, "Not the owner");

        _setTokenURI(tokenId, _tokenURI);
    }

    /**
     * @dev Verify a profile (only owner)
     * @param _tokenId Token ID to verify
     */
    function verifyProfile(uint256 _tokenId) external onlyOwner {
        require(ownerOf(_tokenId) != address(0), "Profile does not exist");
        verifiedProfiles[_tokenId] = true;

        emit ProfileVerified(_tokenId);
    }

    /**
     * @dev Get profile token ID by address
     * @param _user User address
     */
    function getProfileTokenId(address _user) external view returns (uint256) {
        return addressToTokenId[_user];
    }

    /**
     * @dev Check if profile is verified
     * @param _tokenId Token ID
     */
    function isVerified(uint256 _tokenId) external view returns (bool) {
        return verifiedProfiles[_tokenId];
    }

    // Override required functions
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }

    // Prevent transfers to keep profile bound to address
    function _update(address to, uint256 tokenId, address auth)
        internal
        virtual
        override
        returns (address)
    {
        address from = _ownerOf(tokenId);
        require(from == address(0), "Profile NFTs are non-transferable");
        return super._update(to, tokenId, auth);
    }
}

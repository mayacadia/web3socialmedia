// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title Web3Social
 * @dev Main contract for decentralized social media platform
 */
contract Web3Social is Ownable, ReentrancyGuard {
    struct Post {
        uint256 id;
        address author;
        string contentHash; // IPFS hash
        uint256 timestamp;
        uint256 likes;
        uint256 tipAmount;
        bool isActive;
    }

    struct Profile {
        string profileHash; // IPFS hash containing profile data
        uint256 followerCount;
        uint256 followingCount;
        uint256 postCount;
        bool exists;
    }

    // State variables
    uint256 public postCounter;
    mapping(uint256 => Post) public posts;
    mapping(address => Profile) public profiles;
    mapping(uint256 => mapping(address => bool)) public postLikes;
    mapping(address => mapping(address => bool)) public follows;
    mapping(address => uint256[]) public userPosts;

    // Events
    event PostCreated(uint256 indexed postId, address indexed author, string contentHash, uint256 timestamp);
    event PostLiked(uint256 indexed postId, address indexed liker);
    event PostUnliked(uint256 indexed postId, address indexed unliker);
    event PostTipped(uint256 indexed postId, address indexed tipper, uint256 amount);
    event PostDeleted(uint256 indexed postId);
    event ProfileUpdated(address indexed user, string profileHash);
    event UserFollowed(address indexed follower, address indexed following);
    event UserUnfollowed(address indexed follower, address indexed unfollowing);

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Create a new post
     * @param _contentHash IPFS hash of the post content
     */
    function createPost(string memory _contentHash) external nonReentrant {
        require(bytes(_contentHash).length > 0, "Content hash cannot be empty");

        if (!profiles[msg.sender].exists) {
            profiles[msg.sender].exists = true;
        }

        postCounter++;
        posts[postCounter] = Post({
            id: postCounter,
            author: msg.sender,
            contentHash: _contentHash,
            timestamp: block.timestamp,
            likes: 0,
            tipAmount: 0,
            isActive: true
        });

        userPosts[msg.sender].push(postCounter);
        profiles[msg.sender].postCount++;

        emit PostCreated(postCounter, msg.sender, _contentHash, block.timestamp);
    }

    /**
     * @dev Like a post
     * @param _postId ID of the post to like
     */
    function likePost(uint256 _postId) external {
        require(posts[_postId].isActive, "Post does not exist or is deleted");
        require(!postLikes[_postId][msg.sender], "Already liked this post");

        postLikes[_postId][msg.sender] = true;
        posts[_postId].likes++;

        emit PostLiked(_postId, msg.sender);
    }

    /**
     * @dev Unlike a post
     * @param _postId ID of the post to unlike
     */
    function unlikePost(uint256 _postId) external {
        require(posts[_postId].isActive, "Post does not exist or is deleted");
        require(postLikes[_postId][msg.sender], "Haven't liked this post");

        postLikes[_postId][msg.sender] = false;
        posts[_postId].likes--;

        emit PostUnliked(_postId, msg.sender);
    }

    /**
     * @dev Tip a post author with ETH
     * @param _postId ID of the post to tip
     */
    function tipPost(uint256 _postId) external payable nonReentrant {
        require(posts[_postId].isActive, "Post does not exist or is deleted");
        require(msg.value > 0, "Tip amount must be greater than 0");

        address author = posts[_postId].author;
        posts[_postId].tipAmount += msg.value;

        (bool sent, ) = author.call{value: msg.value}("");
        require(sent, "Failed to send tip");

        emit PostTipped(_postId, msg.sender, msg.value);
    }

    /**
     * @dev Delete a post (only author can delete)
     * @param _postId ID of the post to delete
     */
    function deletePost(uint256 _postId) external {
        require(posts[_postId].author == msg.sender, "Only author can delete post");
        require(posts[_postId].isActive, "Post already deleted");

        posts[_postId].isActive = false;
        profiles[msg.sender].postCount--;

        emit PostDeleted(_postId);
    }

    /**
     * @dev Update user profile
     * @param _profileHash IPFS hash of profile data
     */
    function updateProfile(string memory _profileHash) external {
        require(bytes(_profileHash).length > 0, "Profile hash cannot be empty");

        if (!profiles[msg.sender].exists) {
            profiles[msg.sender].exists = true;
        }

        profiles[msg.sender].profileHash = _profileHash;

        emit ProfileUpdated(msg.sender, _profileHash);
    }

    /**
     * @dev Follow a user
     * @param _user Address of user to follow
     */
    function followUser(address _user) external {
        require(_user != msg.sender, "Cannot follow yourself");
        require(!follows[msg.sender][_user], "Already following this user");

        follows[msg.sender][_user] = true;
        profiles[msg.sender].followingCount++;
        profiles[_user].followerCount++;

        emit UserFollowed(msg.sender, _user);
    }

    /**
     * @dev Unfollow a user
     * @param _user Address of user to unfollow
     */
    function unfollowUser(address _user) external {
        require(follows[msg.sender][_user], "Not following this user");

        follows[msg.sender][_user] = false;
        profiles[msg.sender].followingCount--;
        profiles[_user].followerCount--;

        emit UserUnfollowed(msg.sender, _user);
    }

    /**
     * @dev Get user's posts
     * @param _user Address of user
     */
    function getUserPosts(address _user) external view returns (uint256[] memory) {
        return userPosts[_user];
    }

    /**
     * @dev Check if user liked a post
     * @param _postId Post ID
     * @param _user User address
     */
    function hasLiked(uint256 _postId, address _user) external view returns (bool) {
        return postLikes[_postId][_user];
    }

    /**
     * @dev Check if user follows another user
     * @param _follower Follower address
     * @param _following Following address
     */
    function isFollowing(address _follower, address _following) external view returns (bool) {
        return follows[_follower][_following];
    }
}

'use client';

import { useAccount, useReadContract, useWriteContract } from 'wagmi';
import { getContractAddress } from '@/config/contracts';

// Web3Social ABI (simplified - add full ABI after compilation)
const WEB3_SOCIAL_ABI = [
  {
    inputs: [{ name: '_contentHash', type: 'string' }],
    name: 'createPost',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ name: '_postId', type: 'uint256' }],
    name: 'likePost',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ name: '_postId', type: 'uint256' }],
    name: 'tipPost',
    outputs: [],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [{ name: '_user', type: 'address' }],
    name: 'getUserPosts',
    outputs: [{ name: '', type: 'uint256[]' }],
    stateMutability: 'view',
    type: 'function',
  },
] as const;

export function useCreatePost() {
  const { writeContract } = useWriteContract();
  const { chain } = useAccount();

  return {
    createPost: async (contentHash: string) => {
      if (!chain) throw new Error('Not connected to a network');

      return writeContract({
        address: getContractAddress('web3Social', chain.id as any) as `0x${string}`,
        abi: WEB3_SOCIAL_ABI,
        functionName: 'createPost',
        args: [contentHash],
      });
    },
  };
}

export function useLikePost() {
  const { writeContract } = useWriteContract();
  const { chain } = useAccount();

  return {
    likePost: async (postId: bigint) => {
      if (!chain) throw new Error('Not connected to a network');

      return writeContract({
        address: getContractAddress('web3Social', chain.id as any) as `0x${string}`,
        abi: WEB3_SOCIAL_ABI,
        functionName: 'likePost',
        args: [postId],
      });
    },
  };
}

export function useUserPosts(userAddress?: string) {
  const { chain } = useAccount();

  return useReadContract({
    address: chain ? (getContractAddress('web3Social', chain.id as any) as `0x${string}`) : undefined,
    abi: WEB3_SOCIAL_ABI,
    functionName: 'getUserPosts',
    args: userAddress ? [userAddress as `0x${string}`] : undefined,
  });
}

export function useTipPost() {
  const { writeContract } = useWriteContract();
  const { chain } = useAccount();

  return {
    tipPost: async (postId: bigint, amount: bigint) => {
      if (!chain) throw new Error('Not connected to a network');

      return writeContract({
        address: getContractAddress('web3Social', chain.id as any) as `0x${string}`,
        abi: WEB3_SOCIAL_ABI,
        functionName: 'tipPost',
        args: [postId],
        value: amount,
      });
    },
  };
}

'use client';

import { useEffect, useState } from 'react';
import { PostCard } from './post-card';

interface Post {
  id: string;
  content: string;
  author: string;
  timestamp: number;
  mediaHash?: string;
  likes: number;
}

export function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch posts from smart contract
    // For now, showing dummy data
    const dummyPosts: Post[] = [
      {
        id: '1',
        content: 'Welcome to Web3 Social! Your data, your rules. Built with Next.js, Solidity, and IPFS. 🚀',
        author: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
        timestamp: Date.now() - 3600000,
        likes: 24,
      },
      {
        id: '2',
        content: 'Just deployed my first smart contract for social interactions! Decentralization is the future. 💎',
        author: '0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199',
        timestamp: Date.now() - 7200000,
        likes: 15,
      },
    ];

    setTimeout(() => {
      setPosts(dummyPosts);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 animate-pulse">
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4">
        Latest Posts
      </h2>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

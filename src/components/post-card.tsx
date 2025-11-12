'use client';

import { Heart, MessageCircle, Share2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Post {
  id: string;
  content: string;
  author: string;
  timestamp: number;
  mediaHash?: string;
  likes: number;
}

export function PostCard({ post }: { post: Post }) {
  const timeAgo = formatDistanceToNow(new Date(post.timestamp), { addSuffix: true });
  const shortAddress = `${post.author.slice(0, 6)}...${post.author.slice(-4)}`;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start space-x-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
          {post.author.slice(2, 4).toUpperCase()}
        </div>
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {shortAddress}
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              · {timeAgo}
            </span>
          </div>
        </div>
      </div>

      <p className="text-slate-800 dark:text-slate-200 mb-4 whitespace-pre-wrap">
        {post.content}
      </p>

      {post.mediaHash && (
        <div className="mb-4 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-700 aspect-video flex items-center justify-center">
          <span className="text-sm text-slate-500">
            IPFS Media: {post.mediaHash.slice(0, 20)}...
          </span>
        </div>
      )}

      <div className="flex items-center space-x-6 pt-4 border-t border-slate-200 dark:border-slate-700">
        <button className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors">
          <Heart size={20} />
          <span className="text-sm">{post.likes}</span>
        </button>
        <button className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
          <MessageCircle size={20} />
          <span className="text-sm">Comment</span>
        </button>
        <button className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-green-500 dark:hover:text-green-400 transition-colors">
          <Share2 size={20} />
          <span className="text-sm">Share</span>
        </button>
      </div>
    </div>
  );
}

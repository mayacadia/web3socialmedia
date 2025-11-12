'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Upload, Image as ImageIcon, Film } from 'lucide-react';
import { uploadToIPFS } from '@/lib/ipfs';

export function CreatePost() {
  const { address, isConnected } = useAccount();
  const [content, setContent] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsUploading(true);
    
    try {
      let mediaHash = null;
      
      if (selectedFile) {
        mediaHash = await uploadToIPFS(selectedFile);
        console.log('Media uploaded to IPFS:', mediaHash);
      }

      const postData = {
        content,
        author: address,
        timestamp: Date.now(),
        mediaHash,
      };

      const postHash = await uploadToIPFS(JSON.stringify(postData));
      console.log('Post uploaded to IPFS:', postHash);

      // TODO: Call smart contract to create post with IPFS hash
      alert('Post created successfully! Hash: ' + postHash);
      
      setContent('');
      setSelectedFile(null);
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Failed to create post');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  if (!isConnected) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 text-center">
        <p className="text-slate-600 dark:text-slate-400">
          Connect your wallet to create posts
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full p-4 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          rows={4}
        />

        {selectedFile && (
          <div className="flex items-center space-x-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <ImageIcon size={20} className="text-blue-600 dark:text-blue-400" />
            <span className="text-sm text-slate-700 dark:text-slate-300">
              {selectedFile.name}
            </span>
            <button
              type="button"
              onClick={() => setSelectedFile(null)}
              className="ml-auto text-red-600 hover:text-red-700 text-sm"
            >
              Remove
            </button>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <label className="cursor-pointer flex items-center space-x-2 px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
              <Upload size={20} className="text-slate-600 dark:text-slate-300" />
              <span className="text-sm text-slate-600 dark:text-slate-300">Upload Media</span>
              <input
                type="file"
                accept="image/*,video/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={!content.trim() || isUploading}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isUploading ? 'Posting...' : 'Post'}
          </button>
        </div>
      </form>
    </div>
  );
}

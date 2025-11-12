import { Feed } from "@/components/feed";
import { Navbar } from "@/components/navbar";
import { CreatePost } from "@/components/create-post";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Welcome to Web3 Social
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              A decentralized, censorship-resistant social media platform where you own your data.
            </p>
          </div>
          
          <CreatePost />
          <Feed />
        </div>
      </main>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Home, Search, Bell, Mail, Bookmark, User, MoreHorizontal, 
  Image as ImageIcon, Smile, Calendar, MapPin, CheckCircle2,
  TrendingUp, Users, Shield, Heart, MessageCircle, Repeat2, Share
} from "lucide-react";

export default function Dashboard() {
  const [postContent, setPostContent] = useState("");
  const [feed, setFeed] = useState([
    { id: 1, author: "PLU Official", handle: "@PLU_Official", time: "2h", content: "Welcome to the new PLU Mobi platform. Together we build a better Uganda. 🇺🇬", likes: 124, comments: 12, verified: true },
    { id: 2, author: "John Doe", handle: "@johndoe", time: "4h", content: "Just registered for the upcoming elections. The new system is incredibly fast and easy to use.", likes: 45, comments: 3, verified: false },
    { id: 3, author: "Jane Smith", handle: "@janesmith", time: "6h", content: "Attended the regional meeting today. The energy is unmatched! Let's keep pushing forward.", likes: 89, comments: 8, verified: true },
  ]);

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postContent.trim()) return;
    
    const newPost = {
      id: Date.now(),
      author: "You",
      handle: "@you",
      time: "Now",
      content: postContent,
      likes: 0,
      comments: 0,
      verified: true
    };
    
    setFeed([newPost, ...feed]);
    setPostContent("");
  };

  return (
    <div className="min-h-screen bg-black flex justify-center text-white font-sans">
      
      {/* ================= LEFT SIDEBAR (NAVIGATION) ================= */}
      <aside className="hidden lg:flex flex-col w-[275px] border-r border-[#2f3336] px-4 py-4 sticky top-0 h-screen">
        <div className="text-[#FFD400] mb-6 pl-2">
          <Shield className="w-8 h-8" />
        </div>
        
        <nav className="flex-1 space-y-2">
          <Link to="/dashboard" className="flex items-center gap-4 p-3 rounded-full hover:bg-[#FFD400]/10 text-[#FFD400] font-bold transition-colors">
            <Home className="w-7 h-7" /> <span className="text-xl">Home</span>
          </Link>
          <Link to="/explore" className="flex items-center gap-4 p-3 rounded-full hover:bg-[#16181c] transition-colors">
            <Search className="w-7 h-7" /> <span className="text-xl">Explore</span>
          </Link>
          <Link to="/notifications" className="flex items-center gap-4 p-3 rounded-full hover:bg-[#16181c] transition-colors">
            <Bell className="w-7 h-7" /> <span className="text-xl">Notifications</span>
          </Link>
          <Link to="/messages" className="flex items-center gap-4 p-3 rounded-full hover:bg-[#16181c] transition-colors">
            <Mail className="w-7 h-7" /> <span className="text-xl">Messages</span>
          </Link>
          <Link to="/bookmarks" className="flex items-center gap-4 p-3 rounded-full hover:bg-[#16181c] transition-colors">
            <Bookmark className="w-7 h-7" /> <span className="text-xl">Bookmarks</span>
          </Link>
          <Link to="/profile" className="flex items-center gap-4 p-3 rounded-full hover:bg-[#16181c] transition-colors">
            <User className="w-7 h-7" /> <span className="text-xl">Profile</span>
          </Link>
        </nav>

        <button className="w-full py-3 mt-4 bg-[#FFD400] text-black font-bold rounded-full hover:bg-[#e6bf00] transition-colors">
          Post
        </button>

        <div className="mt-auto p-3 rounded-full hover:bg-[#16181c] flex items-center justify-between cursor-pointer transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#333333] flex items-center justify-center font-bold text-[#FFD400]">U</div>
            <div>
              <p className="font-bold text-sm">User Name</p>
              <p className="text-[#71767b] text-sm">@username</p>
            </div>
          </div>
          <MoreHorizontal className="w-5 h-5 text-[#71767b]" />
        </div>
      </aside>

      {/* ================= CENTER FEED ================= */}
      <main className="flex-1 max-w-[600px] border-r border-[#2f3336] min-h-screen">
        
        {/* Header */}
        <header className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-[#2f3336] px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-[#FFD400]">Home</h1>
          <div className="p-2 rounded-full hover:bg-[#16181c] cursor-pointer">
            <TrendingUp className="w-5 h-5 text-[#FFD400]" />
          </div>
        </header>

        {/* Post Composer */}
        <div className="p-4 border-b border-[#2f3336]">
          <form onSubmit={handlePost} className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-[#333333] flex items-center justify-center font-bold text-[#FFD400] shrink-0">U</div>
            <div className="flex-1">
              <textarea
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="What is happening?!"
                className="w-full bg-transparent text-xl placeholder-[#71767b] focus:outline-none resize-none mt-2"
                rows={2}
              />
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#2f3336]">
                <div className="flex gap-2 text-[#FFD400]">
                  <button type="button" className="p-2 rounded-full hover:bg-[#FFD400]/10"><ImageIcon className="w-5 h-5" /></button>
                  <button type="button" className="p-2 rounded-full hover:bg-[#FFD400]/10"><Smile className="w-5 h-5" /></button>
                  <button type="button" className="p-2 rounded-full hover:bg-[#FFD400]/10"><Calendar className="w-5 h-5" /></button>
                  <button type="button" className="p-2 rounded-full hover:bg-[#FFD400]/10"><MapPin className="w-5 h-5" /></button>
                </div>
                <button 
                  type="submit" 
                  disabled={!postContent.trim()}
                  className="px-5 py-2 bg-[#FFD400] text-black font-bold rounded-full hover:bg-[#e6bf00] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Post
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Feed */}
        <div>
          {feed.map((post) => (
            <article key={post.id} className="p-4 border-b border-[#2f3336] hover:bg-[#080808] transition-colors cursor-pointer">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-[#333333] flex items-center justify-center font-bold text-[#FFD400] shrink-0">
                  {post.author.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1 text-sm">
                    <span className="font-bold text-white">{post.author}</span>
                    {post.verified && <CheckCircle2 className="w-4 h-4 text-[#FFD400]" />}
                    <span className="text-[#71767b]">{post.handle} · {post.time}</span>
                  </div>
                  <p className="mt-1 text-[15px] leading-relaxed text-white">{post.content}</p>
                  
                  {/* Action Buttons */}
                  <div className="flex items-center justify-between mt-3 text-[#71767b] max-w-[425px]">
                    <button className="flex items-center gap-1 hover:text-[#1d9bf0] transition-colors group">
                      <div className="p-2 rounded-full group-hover:bg-[#1d9bf0]/10"><MessageCircle className="w-5 h-5" /></div>
                      <span className="text-sm">{post.comments}</span>
                    </button>
                    <button className="flex items-center gap-1 hover:text-[#00ba7c] transition-colors group">
                      <div className="p-2 rounded-full group-hover:bg-[#00ba7c]/10"><Repeat2 className="w-5 h-5" /></div>
                    </button>
                    <button className="flex items-center gap-1 hover:text-[#f4212e] transition-colors group">
                      <div className="p-2 rounded-full group-hover:bg-[#f4212e]/10"><Heart className="w-5 h-5" /></div>
                      <span className="text-sm">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 hover:text-[#FFD400] transition-colors group">
                      <div className="p-2 rounded-full group-hover:bg-[#FFD400]/10"><Share className="w-5 h-5" /></div>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* ================= RIGHT SIDEBAR (STATS) ================= */}
      <aside className="hidden xl:block w-[350px] px-6 py-4 sticky top-0 h-screen">
        <div className="bg-[#16181c] rounded-2xl p-4 mb-4 border border-[#2f3336]">
          <h2 className="text-xl font-bold text-[#FFD400] mb-4">PLU Stats</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[#71767b] text-xs uppercase tracking-wider">Registered Members</p>
                <p className="text-2xl font-bold text-white">124,592</p>
              </div>
              <Users className="w-8 h-8 text-[#1d9bf0]" />
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[#71767b] text-xs uppercase tracking-wider">Active Cadres</p>
                <p className="text-2xl font-bold text-white">8,431</p>
              </div>
              <Shield className="w-8 h-8 text-[#00ba7c]" />
            </div>
          </div>
        </div>

        <div className="bg-[#16181c] rounded-2xl p-4 border border-[#2f3336]">
          <h2 className="text-xl font-bold text-[#FFD400] mb-4">Trending in Uganda</h2>
          <div className="space-y-4">
            <div className="cursor-pointer hover:bg-white/5 p-2 -mx-2 rounded-lg transition-colors">
              <p className="text-[#71767b] text-xs">Trending</p>
              <p className="font-bold text-white">#PLU2026</p>
              <p className="text-[#71767b] text-xs">12.4K posts</p>
            </div>
            <div className="cursor-pointer hover:bg-white/5 p-2 -mx-2 rounded-lg transition-colors">
              <p className="text-[#71767b] text-xs">Trending</p>
              <p className="font-bold text-white">#UgandaElections</p>
              <p className="text-[#71767b] text-xs">8,230 posts</p>
            </div>
          </div>
        </div>
      </aside>

    </div>
  );
}

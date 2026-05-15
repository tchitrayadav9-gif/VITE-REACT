import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import { User, Image as ImageIcon, Send, MessageCircle, Heart, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Community = () => {
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [newPostText, setNewPostText] = useState("");
  
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Rajesh Kumar",
      role: "Farmer",
      location: "Warangal, Telangana",
      time: "2h ago",
      content: "My rice crop leaves are turning yellow at the tips. Applied urea last week. Any suggestions?",
      image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=800",
      likes: 24,
      comments: 5
    },
    {
      id: 2,
      author: "Anitha Reddy",
      role: "Farmer",
      location: "Guntur, AP",
      time: "5h ago",
      content: "First harvest of organic tomatoes this season! The yield has improved significantly after switching to vermicompost.",
      image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&q=80&w=800",
      likes: 156,
      comments: 12
    }
  ]);

  const handlePost = () => {
    if (!newPostText.trim()) return;
    
    const newPost = {
      id: Date.now(),
      author: user?.name || "Guest Farmer",
      role: user?.role || "Farmer",
      location: "Local Farm",
      time: "Just now",
      content: newPostText,
      likes: 0,
      comments: 0
    };
    
    setPosts([newPost, ...posts]);
    setNewPostText("");
    addNotification("Your post is live in the community!", "success");
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 min-h-screen">
      
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">Community</h1>
        <p className="text-gray-600 dark:text-gray-400 font-medium">Connect with fellow farmers, share knowledge, solve problems together</p>
      </div>

      {/* Create Post Box */}
      <div className="bg-white dark:bg-[#121c17] rounded-3xl p-6 border border-gray-200 dark:border-[#1d2b24] shadow-sm mb-8">
        <div className="flex gap-4 mb-4">
          <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-[#1d2b24] flex items-center justify-center flex-shrink-0">
            <User className="h-5 w-5 text-gray-500" />
          </div>
          <textarea 
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
            placeholder="Share your farming experience or ask a question..."
            className="w-full bg-transparent resize-none outline-none text-gray-900 dark:text-white placeholder-gray-500 min-h-[80px]"
          />
        </div>
        
        <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-[#1d2b24]">
          <button className="flex items-center gap-2 text-gray-500 hover:text-green-600 font-bold transition-colors px-4 py-2 rounded-xl hover:bg-green-50 dark:hover:bg-[#1d2b24]">
            <ImageIcon className="h-5 w-5" />
            <span className="text-sm">Photo</span>
          </button>
          
          <button 
            onClick={handlePost}
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-full flex items-center gap-2 transition-transform active:scale-95 shadow-md"
          >
            <Send className="h-4 w-4" /> Post
          </button>
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-6">
        {posts.map((post) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            key={post.id} 
            className="bg-white dark:bg-[#121c17] rounded-3xl overflow-hidden border border-gray-200 dark:border-[#1d2b24] shadow-sm"
          >
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-lg">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    {post.author}
                    <span className="text-[10px] bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-0.5 rounded-full uppercase tracking-wider">{post.role}</span>
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">{post.location} • {post.time}</p>
                </div>
              </div>
              
              <p className="text-gray-800 dark:text-gray-200 font-medium mb-4 whitespace-pre-wrap leading-relaxed">{post.content}</p>
            </div>
            
            {post.image && (
              <img src={post.image} alt="Post Attachment" className="w-full h-80 object-cover" />
            )}
            
            <div className="p-4 bg-gray-50 dark:bg-[#0b1410] border-t border-gray-100 dark:border-[#1d2b24] flex gap-2">
              <button className="flex-1 flex justify-center items-center gap-2 py-2 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors font-bold text-sm">
                <Heart className="h-5 w-5" /> {post.likes}
              </button>
              <button className="flex-1 flex justify-center items-center gap-2 py-2 text-gray-500 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/10 rounded-xl transition-colors font-bold text-sm">
                <MessageCircle className="h-5 w-5" /> {post.comments}
              </button>
              <button className="flex-1 flex justify-center items-center gap-2 py-2 text-gray-500 hover:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/10 rounded-xl transition-colors font-bold text-sm">
                <Share2 className="h-5 w-5" /> Share
              </button>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
};

export default Community;


import React, { useState } from 'react';
import { Post } from '../types';
import { Heart, MessageCircle, Sparkles, User, ShieldCheck, Loader2 } from 'lucide-react';
import { getProfessionalResponse } from '../services/geminiService';

interface PostCardProps {
  post: Post;
  onLike: (id: string) => void;
  onAddProfessionalResponse: (id: string, response: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike, onAddProfessionalResponse }) => {
  const [loadingResponse, setLoadingResponse] = useState(false);
  const [showComments, setShowComments] = useState(false);

  const handleGetInsight = async () => {
    if (post.hasProfessionalResponse) return;
    
    setLoadingResponse(true);
    try {
      const response = await getProfessionalResponse(post.content, post.category);
      onAddProfessionalResponse(post.id, response);
    } finally {
      setLoadingResponse(false);
    }
  };

  // Dynamic soft gradients designed for "Atmosphere" rather than "Background"
  const getGradient = () => {
    const sum = post.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const variants = [
      'from-white via-slate-50 to-slate-100 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900', // Neutral
      'from-teal-50/80 via-white to-blue-50/80 dark:from-slate-800 dark:via-slate-800 dark:to-teal-900/30', // Calm
      'from-purple-50/80 via-white to-pink-50/80 dark:from-slate-800 dark:via-slate-800 dark:to-purple-900/30', // Emotion
    ];
    return variants[sum % variants.length];
  };

  return (
    <div className={`
      relative overflow-hidden
      bg-gradient-to-br ${getGradient()}
      backdrop-blur-sm
      rounded-[2rem] p-6 md:p-8
      shadow-lg shadow-slate-200/50 dark:shadow-black/30
      hover:shadow-xl hover:-translate-y-1 hover:shadow-teal-100/50 dark:hover:shadow-purple-900/10
      transition-all duration-500 ease-out
      border border-white dark:border-white/5
      group
    `}>
      {/* Decorative organic shapes */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-teal-200/10 dark:bg-purple-500/5 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000 pointer-events-none"></div>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-700/50 flex items-center justify-center shadow-sm border border-slate-100 dark:border-slate-600/50">
              <User size={20} className="text-slate-400 dark:text-slate-300" />
            </div>
            <div>
              <span className="block text-sm font-bold text-slate-700 dark:text-slate-200 tracking-wide">
                {post.authorAlias || "Anonymous Soul"}
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider flex items-center gap-1">
                {post.category}
              </span>
            </div>
          </div>
          <span className="text-xs text-slate-400 dark:text-slate-500 font-serif italic bg-slate-100 dark:bg-slate-800/50 px-3 py-1 rounded-full">
             {post.timestamp.toLocaleDateString()}
          </span>
        </div>

        <p className="text-slate-800 dark:text-slate-200 font-serif text-xl md:text-2xl leading-relaxed mb-6 opacity-90">
          "{post.content}"
        </p>

        {/* Post Image Attachment */}
        {post.imageUrl && (
          <div className="mb-8 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700/50">
            <img src={post.imageUrl} alt="Post attachment" className="w-full h-auto max-h-[400px] object-cover" />
          </div>
        )}

        {/* Professional Response Section */}
        {post.hasProfessionalResponse && (
          <div className="relative mt-6 mb-8 animate-in fade-in slide-in-from-bottom-2 duration-700">
            <div className="absolute -inset-1 bg-gradient-to-r from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30 rounded-3xl blur-md opacity-70"></div>
            <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-teal-100 dark:border-teal-900/30">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-teal-100 dark:bg-teal-900/50 rounded-xl">
                  <ShieldCheck size={18} className="text-teal-600 dark:text-teal-400" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-teal-700 dark:text-teal-400 uppercase tracking-widest">Psychologist Insight</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider">Verified Professional</span>
                </div>
              </div>
              <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed font-sans">
                {post.professionalResponse}
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/50 mt-4">
          <div className="flex gap-6 mt-4">
            <button 
              onClick={() => onLike(post.id)}
              className="flex items-center gap-2 text-slate-400 hover:text-pink-500 transition-colors group/btn"
            >
              <div className="p-2 rounded-full group-hover/btn:bg-pink-50 dark:group-hover/btn:bg-pink-900/20 transition-colors">
                <Heart size={20} className="group-hover/btn:fill-pink-500 transition-all duration-300 group-active/btn:scale-75" />
              </div>
              <span className="text-sm font-medium">{post.likes}</span>
            </button>
            
            <button 
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-2 text-slate-400 hover:text-teal-500 transition-colors group/btn"
            >
              <div className="p-2 rounded-full group-hover/btn:bg-teal-50 dark:group-hover/btn:bg-teal-900/20 transition-colors">
                <MessageCircle size={20} />
              </div>
              <span className="text-sm font-medium">{post.comments.length}</span>
            </button>
          </div>

          {!post.hasProfessionalResponse && (
            <button
              onClick={handleGetInsight}
              disabled={loadingResponse}
              className="mt-4 group/insight flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 text-slate-600 dark:text-slate-300 rounded-full text-sm font-medium hover:bg-slate-50 dark:hover:bg-white/10 hover:border-teal-200 dark:hover:border-purple-500/30 transition-all disabled:opacity-70 shadow-sm"
            >
              {loadingResponse ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Sparkles size={16} className="text-purple-400 group-hover/insight:text-purple-500" />
              )}
              <span>Ask Professional</span>
            </button>
          )}
        </div>

        {showComments && post.comments.length > 0 && (
           <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700/50 space-y-4 animate-in fade-in slide-in-from-top-2">
             {post.comments.map(comment => (
               <div key={comment.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center shrink-0 text-xs font-bold text-slate-500">
                    {comment.author.charAt(0)}
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl rounded-tl-none p-3 text-sm text-slate-600 dark:text-slate-400">
                    {comment.text}
                  </div>
               </div>
             ))}
           </div>
        )}
      </div>
    </div>
  );
};

export default PostCard;

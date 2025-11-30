
import React, { useState, useEffect } from 'react';
import { View, Category, Post } from './types';
import { Layout } from './components/Layout';
import PostCard from './components/PostCard';
import CreatePostModal from './components/CreatePostModal';
import KnowledgeHub from './components/KnowledgeHub';
import ExploreView from './components/ExploreView';
import HeroSection from './components/HeroSection';
import ProfileView from './components/profile/ProfileView';
import AuthFlow from './components/auth/AuthFlow';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Feather, Search, Sparkles } from 'lucide-react';

const MainApp: React.FC = () => {
  const { user, isLoading, logout } = useAuth();
  const [currentView, setCurrentView] = useState<View>(View.FEED);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Sync theme with user preference
  useEffect(() => {
    if (user?.theme) {
      setIsDarkMode(user.theme === 'dark');
    }
  }, [user?.theme]);

  // Apply theme class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Initialize with dummy data
  useEffect(() => {
    const initialPosts: Post[] = [
      {
        id: '1',
        category: Category.ANXIETY,
        content: "I feel like everyone is judging me when I walk into a room. My chest gets tight and I just want to disappear. Does this ever get easier?",
        timestamp: new Date(),
        likes: 12,
        comments: [],
        hasProfessionalResponse: false,
        authorAlias: 'QuietStorm'
      },
      {
        id: '2',
        category: Category.WORK_STRESS,
        content: "Burnout is real. I've been staring at my screen for 3 hours unable to type a single sentence.",
        timestamp: new Date(Date.now() - 3600000), // 1 hour ago
        likes: 8,
        comments: [{ id: 'c1', text: "Take a break, friend. The work will wait.", author: "HopefulEcho", timestamp: new Date(), isProfessional: false }],
        hasProfessionalResponse: true,
        professionalResponse: "Burnout is your body's way of signaling a need for rest. Try the '20-20-20' rule: Every 20 minutes, look at something 20 feet away for 20 seconds. Be gentle with yourself today."
      }
    ];
    setPosts(initialPosts);
  }, []);

  const handleCreatePost = (content: string, category: Category, imageUrl?: string) => {
    const newPost: Post = {
      id: Date.now().toString(),
      category,
      content,
      imageUrl,
      timestamp: new Date(),
      likes: 0,
      comments: [],
      hasProfessionalResponse: false,
      authorAlias: user?.alias || 'Anonymous Soul'
    };
    setPosts([newPost, ...posts]);
  };

  const handleLike = (id: string) => {
    setPosts(posts.map(post => 
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const handleAddProfessionalResponse = (id: string, response: string) => {
    setPosts(posts.map(post => 
      post.id === id ? { ...post, hasProfessionalResponse: true, professionalResponse: response } : post
    ));
  };

  const filteredPosts = posts.filter(post => 
    post.content.toLowerCase().includes(searchQuery.toLowerCase()) || 
    post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Loading Screen
  if (isLoading) {
    return (
      <div className="min-h-screen bg-calm-50 dark:bg-cosmic-900 flex items-center justify-center">
         <div className="flex flex-col items-center">
           <div className="relative">
              <div className="absolute inset-0 bg-teal-400/30 blur-xl rounded-full animate-pulse"></div>
              <Feather size={64} className="text-teal-600 dark:text-teal-400 animate-float relative z-10" />
           </div>
           <p className="mt-8 text-slate-500 dark:text-slate-400 font-serif tracking-wider animate-pulse">Entering Mindful Space...</p>
         </div>
      </div>
    );
  }

  // Auth Guard
  if (!user) {
    return (
      <div className="min-h-screen bg-calm-50 dark:bg-cosmic-900 overflow-hidden">
         <HeroSection compact={false} />
         <AuthFlow />
      </div>
    );
  }

  return (
    <Layout
      currentView={currentView}
      onViewChange={setCurrentView}
      user={user}
      isDarkMode={isDarkMode}
      onThemeToggle={() => setIsDarkMode(!isDarkMode)}
      onOpenPostModal={() => setIsModalOpen(true)}
      onLogout={logout}
    >
      {/* Sticky Search Bar */}
      {currentView !== View.PROFILE && (
        <div className="sticky top-0 z-30 pt-2 pb-6 px-1">
           <div className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-full shadow-lg shadow-slate-200/20 dark:shadow-black/20 flex items-center px-6 py-3.5 w-full transition-all hover:shadow-xl hover:shadow-teal-500/10 focus-within:ring-2 focus-within:ring-teal-500/30 focus-within:bg-white dark:focus-within:bg-slate-900">
             <Search size={20} className="text-slate-400" />
             <input 
               type="text" 
               placeholder="Search feelings, topics, or people..." 
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="bg-transparent border-none outline-none w-full ml-3 text-slate-700 dark:text-slate-200 placeholder-slate-400"
             />
             {user && (
               <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-100 to-purple-100 dark:from-teal-900 dark:to-purple-900 flex items-center justify-center text-teal-700 dark:text-teal-300 font-bold text-xs cursor-default border border-white/20">
                 {user.alias.charAt(0).toUpperCase()}
               </div>
             )}
           </div>
        </div>
      )}

      <div className="px-1">
        {/* FEED VIEW */}
        {currentView === View.FEED && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
             {/* Magical Banner Hero */}
             <HeroSection />

             <div className="space-y-8 relative">
               {filteredPosts.map((post, index) => (
                 <React.Fragment key={post.id}>
                   <PostCard 
                     post={post} 
                     onLike={handleLike} 
                     onAddProfessionalResponse={handleAddProfessionalResponse}
                   />
                   
                   {/* Interspersed Expert Insight Mock */}
                   {index === 0 && (
                     <div className="bg-gradient-to-r from-indigo-900 to-slate-900 rounded-[2rem] p-8 text-white shadow-2xl shadow-indigo-900/20 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-500">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:scale-110 transition-transform duration-1000"></div>
                        <div className="relative z-10">
                          <div className="flex items-center gap-2 mb-4 text-teal-300 font-bold uppercase tracking-widest text-xs">
                             <Sparkles size={14} className="animate-pulse" />
                             Daily Insight
                          </div>
                          <h3 className="font-serif text-3xl mb-3">Grounding 5-4-3-2-1</h3>
                          <p className="text-white/80 font-light mb-6 text-lg max-w-lg">Anxiety pulls you into the future. Senses pull you back to the now.</p>
                          <div className="flex flex-wrap gap-2">
                            <span className="px-4 py-1.5 bg-white/10 rounded-full text-sm backdrop-blur-md border border-white/10">5 things you see</span>
                            <span className="px-4 py-1.5 bg-white/10 rounded-full text-sm backdrop-blur-md border border-white/10">4 things you touch</span>
                            <span className="px-4 py-1.5 bg-white/10 rounded-full text-sm backdrop-blur-md border border-white/10">...</span>
                          </div>
                        </div>
                     </div>
                   )}
                 </React.Fragment>
               ))}
               
               {filteredPosts.length === 0 && (
                 <div className="text-center py-20 opacity-50 flex flex-col items-center">
                   <div className="w-16 h-1 bg-slate-200 dark:bg-slate-700 rounded-full mb-4"></div>
                   <p className="font-serif italic text-lg text-slate-400">No thoughts found matching your search.</p>
                 </div>
               )}
             </div>
          </div>
        )}

        {/* EXPLORE VIEW */}
        {currentView === View.EXPLORE && <ExploreView />}

        {/* LEARN VIEW */}
        {currentView === View.LEARN && <KnowledgeHub />}
        
        {/* PROFILE VIEW */}
        {currentView === View.PROFILE && user && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
             <ProfileView user={user} />
          </div>
        )}
      </div>

      <CreatePostModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleCreatePost} 
      />
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
};

export default App;

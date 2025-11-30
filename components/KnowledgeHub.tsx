import React, { useState } from 'react';
import { Category, Article } from '../types';
import { getKnowledgeArticle } from '../services/geminiService';
import { BookOpen, ArrowRight, Loader2, Sparkles, X, ChevronRight } from 'lucide-react';

const TOPICS = [
  { title: "Panic Attacks vs Anxiety", category: "Anxiety", color: "bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300" },
  { title: "The Window of Tolerance", category: "Trauma", color: "bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300" },
  { title: "Attachment Styles", category: "Relationships", color: "bg-pink-100 dark:bg-pink-900/20 text-pink-700 dark:text-pink-300" },
  { title: "Imposter Syndrome", category: "Self Esteem", color: "bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300" },
  { title: "Cognitive Distortions", category: "CBT", color: "bg-emerald-100 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300" },
  { title: "Grief Processing", category: "Healing", color: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300" },
  { title: "Digital Burnout", category: "Modern Life", color: "bg-indigo-100 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300" },
  { title: "Grounding Techniques", category: "Tools", color: "bg-teal-100 dark:bg-teal-900/20 text-teal-700 dark:text-teal-300" },
];

const KnowledgeHub: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTopicClick = async (topic: string) => {
    setLoading(true);
    try {
      const data = await getKnowledgeArticle(topic);
      setSelectedArticle({
        id: Date.now().toString(),
        category: Category.GENERAL,
        title: data.title,
        summary: data.summary,
        content: data.content,
        imageUrl: `https://picsum.photos/800/600?random=${Math.floor(Math.random() * 1000)}`
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center md:text-left mb-10">
        <h2 className="text-3xl font-serif text-slate-800 dark:text-slate-100 mb-2">
          Library of the Mind
        </h2>
        <p className="text-slate-500 dark:text-slate-400 font-light">
          Articles, guides, and research to understand the human experience.
        </p>
      </div>

      {/* Masonry-style Grid */}
      {!selectedArticle && !loading && (
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {TOPICS.map((topic, index) => (
            <button
              key={index}
              onClick={() => handleTopicClick(topic.title)}
              className="break-inside-avoid w-full group relative overflow-hidden bg-white dark:bg-slate-800 rounded-3xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Image / Visual Header */}
              <div className={`h-32 md:h-48 w-full ${topic.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-white/10 dark:bg-black/10"></div>
                {/* Abstract shape */}
                <div className="w-24 h-24 rounded-full bg-current opacity-10 blur-xl group-hover:scale-150 transition-transform duration-700"></div>
                <BookOpen size={32} className="relative z-10 opacity-70" />
              </div>
              
              <div className="p-6 text-left">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${topic.color} bg-opacity-20`}>
                  {topic.category}
                </span>
                <h3 className="font-serif text-xl text-slate-800 dark:text-slate-200 mb-2 leading-tight">
                  {topic.title}
                </h3>
                <div className="flex items-center gap-2 text-sm text-slate-400 group-hover:text-teal-500 transition-colors mt-4">
                  <span>Read Insight</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </button>
          ))}
          
          {/* Decorative "Quote" Card */}
          <div className="break-inside-avoid bg-slate-900 dark:bg-cosmic-800 p-8 rounded-3xl text-center text-white flex flex-col items-center justify-center min-h-[300px]">
             <Sparkles size={32} className="mb-4 text-yellow-400 animate-pulse" />
             <p className="font-serif text-xl italic leading-relaxed">"The mind is not a vessel to be filled, but a fire to be kindled."</p>
             <span className="mt-4 text-sm text-slate-400">— Plutarch</span>
          </div>
        </div>
      )}

      {loading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/80 dark:bg-cosmic-900/80 backdrop-blur-md">
          <div className="relative">
            <div className="absolute inset-0 bg-teal-400/30 blur-xl rounded-full animate-pulse"></div>
            <Loader2 size={64} className="relative text-teal-600 dark:text-teal-400 animate-spin" />
          </div>
          <p className="mt-6 text-slate-600 dark:text-slate-300 font-serif text-lg animate-pulse">Unfolding knowledge...</p>
        </div>
      )}

      {/* Article Modal Overlay */}
      {selectedArticle && !loading && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
           <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-[2rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 my-8">
             
             {/* Header Image */}
             <div className="relative h-64 md:h-80 w-full">
               <img 
                 src={selectedArticle.imageUrl} 
                 alt={selectedArticle.title}
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90"></div>
               
               <button 
                 onClick={() => setSelectedArticle(null)}
                 className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full text-white transition-colors"
               >
                 <X size={24} />
               </button>

               <div className="absolute bottom-0 left-0 p-8 md:p-10">
                 <span className="px-3 py-1 bg-teal-500/20 backdrop-blur-md text-teal-100 rounded-full text-xs font-bold uppercase tracking-widest border border-teal-500/30 mb-4 inline-block">
                   Visual Story
                 </span>
                 <h1 className="text-3xl md:text-5xl font-serif text-white leading-tight">{selectedArticle.title}</h1>
               </div>
             </div>
             
             <div className="p-8 md:p-12">
               {/* Key Insight Box */}
               <div className="bg-gradient-to-r from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20 p-6 md:p-8 rounded-2xl mb-10 border border-teal-100 dark:border-teal-900/30">
                 <h4 className="flex items-center gap-2 text-teal-700 dark:text-teal-300 font-bold uppercase text-xs tracking-widest mb-3">
                   <Sparkles size={14} />
                   Core Essence
                 </h4>
                 <p className="text-lg md:text-xl text-slate-700 dark:text-slate-200 font-serif italic leading-relaxed">"{selectedArticle.summary}"</p>
               </div>
               
               {/* Content */}
               <div className="prose prose-lg dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 font-light leading-loose">
                  {selectedArticle.content.split('\n').map((line, i) => {
                    if (line.startsWith('###')) return <h3 key={i} className="text-2xl font-serif font-medium mt-12 mb-6 text-slate-800 dark:text-slate-100 flex items-center gap-2"><span className="w-8 h-[1px] bg-teal-500 inline-block"></span>{line.replace('###', '')}</h3>;
                    if (line.startsWith('-')) return <div key={i} className="flex gap-4 mb-4"><div className="mt-2.5 w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0"></div><p className="m-0">{line.replace('-', '')}</p></div>;
                    if (line.trim() === '') return <br key={i} />;
                    return <p key={i} className="mb-6">{line}</p>;
                  })}
               </div>

               {/* Footer Nav */}
               <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                  <button 
                    onClick={() => setSelectedArticle(null)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors text-sm font-medium"
                  >
                    Close Article
                  </button>
                  <button 
                    onClick={() => setSelectedArticle(null)} // Mock logic for next
                    className="flex items-center gap-2 text-teal-600 dark:text-teal-400 hover:text-teal-700 font-medium group"
                  >
                    <span>Next Topic</span>
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
             </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default KnowledgeHub;
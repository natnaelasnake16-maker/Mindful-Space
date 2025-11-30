import React from 'react';
import { Sparkles, TrendingUp, Activity, Heart, Zap, Wind } from 'lucide-react';

const ExploreView: React.FC = () => {
  return (
    <div className="pb-24 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header */}
      <div className="mb-10 text-center md:text-left">
        <h2 className="text-3xl font-serif text-slate-800 dark:text-slate-100 mb-2">
          The Psyche Wall
        </h2>
        <p className="text-slate-500 dark:text-slate-400 font-light">
          Discover what the world is feeling right now.
        </p>
      </div>

      {/* Community Pulse Section */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-6">
          <Activity className="text-teal-500 animate-pulse" size={20} />
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Community Pulse</h3>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-700 relative overflow-hidden">
          {/* Animated background blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse-slow"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
          
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-colors cursor-default group">
              <Wind className="mx-auto mb-2 text-blue-400 group-hover:scale-110 transition-transform" />
              <span className="block text-2xl font-bold text-slate-800 dark:text-white mb-1">42%</span>
              <span className="text-xs text-slate-500 uppercase tracking-wide">Feeling Anxious</span>
            </div>
            <div className="text-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 hover:bg-pink-50 dark:hover:bg-pink-900/20 transition-colors cursor-default group">
              <Heart className="mx-auto mb-2 text-pink-400 group-hover:scale-110 transition-transform" />
              <span className="block text-2xl font-bold text-slate-800 dark:text-white mb-1">18%</span>
              <span className="text-xs text-slate-500 uppercase tracking-wide">Feeling Loved</span>
            </div>
            <div className="text-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors cursor-default group">
              <Zap className="mx-auto mb-2 text-indigo-400 group-hover:scale-110 transition-transform" />
              <span className="block text-2xl font-bold text-slate-800 dark:text-white mb-1">25%</span>
              <span className="text-xs text-slate-500 uppercase tracking-wide">Overwhelmed</span>
            </div>
            <div className="text-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors cursor-default group">
              <Sparkles className="mx-auto mb-2 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span className="block text-2xl font-bold text-slate-800 dark:text-white mb-1">15%</span>
              <span className="text-xs text-slate-500 uppercase tracking-wide">Hopeful</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Topics (Bubbles) */}
      <div className="mb-12">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="text-teal-500" size={20} />
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">Trending Now</h3>
        </div>
        
        <div className="flex flex-wrap gap-4">
          {[
            { tag: "#HealingPatterns", color: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300" },
            { tag: "#InnerChild", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300" },
            { tag: "#BurnoutRecovery", color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" },
            { tag: "#SleepHygiene", color: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300" },
            { tag: "#MindfulMorning", color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" },
            { tag: "#ShadowWork", color: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300" },
            { tag: "#AttachmentTheory", color: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300" },
          ].map((item, i) => (
            <button 
              key={i}
              className={`px-6 py-3 rounded-full font-medium transition-all hover:scale-105 active:scale-95 ${item.color}`}
            >
              {item.tag}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Mood Board (Masonry Mock) */}
      <div className="columns-2 md:columns-3 gap-6 space-y-6">
        {[
          { h: "h-64", color: "bg-indigo-200 dark:bg-indigo-900", title: "Anxiety Visualization", sub: "Art Therapy" },
          { h: "h-40", color: "bg-rose-200 dark:bg-rose-900", title: "Self Love", sub: "Daily Reminder" },
          { h: "h-56", color: "bg-teal-200 dark:bg-teal-900", title: "Breathe", sub: "Technique" },
          { h: "h-48", color: "bg-amber-200 dark:bg-amber-900", title: "Sunlight", sub: "Mood Booster" },
          { h: "h-72", color: "bg-slate-300 dark:bg-slate-700", title: "The Void", sub: "Understanding Numbness" },
          { h: "h-52", color: "bg-blue-200 dark:bg-blue-900", title: "Flow State", sub: "Psychology" },
        ].map((card, i) => (
          <div key={i} className={`break-inside-avoid rounded-3xl overflow-hidden relative group cursor-pointer`}>
            <div className={`w-full ${card.h} ${card.color} opacity-80 group-hover:opacity-100 transition-opacity`}>
               {/* Abstract Patterns */}
               <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white to-transparent"></div>
            </div>
            <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/50 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
              <h4 className="font-serif text-lg">{card.title}</h4>
              <span className="text-xs opacity-75 uppercase tracking-wider">{card.sub}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default ExploreView;
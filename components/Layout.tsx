import React from 'react';
import { View, UserProfile } from '../types';
import { Home, Compass, BookOpen, User as UserIcon, Plus, Moon, Sun, Feather, LogOut } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  onViewChange: (view: View) => void;
  user: UserProfile | null;
  isDarkMode: boolean;
  onThemeToggle: () => void;
  onOpenPostModal: () => void;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  currentView,
  onViewChange,
  user,
  isDarkMode,
  onThemeToggle,
  onOpenPostModal,
  onLogout
}) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-calm-50 dark:bg-cosmic-900 transition-colors duration-700 font-sans selection:bg-teal-200 dark:selection:bg-teal-900">
      
      {/* --- DESKTOP SIDEBAR --- */}
      <nav className="hidden md:flex flex-col w-72 lg:w-80 fixed h-[calc(100vh-2rem)] top-4 left-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/50 dark:border-white/5 rounded-[2rem] z-40 shadow-2xl shadow-slate-200/50 dark:shadow-black/40 justify-between py-8 animate-in slide-in-from-left-4 duration-700">
        <div className="px-6 lg:px-8">
          {/* Logo */}
          <button 
            onClick={() => onViewChange(View.FEED)}
            className="flex items-center gap-3 text-teal-600 dark:text-teal-400 font-serif text-2xl font-bold mb-12 tracking-tight group"
          >
            <div className="p-2 bg-teal-50 dark:bg-teal-900/30 rounded-xl group-hover:rotate-12 transition-transform duration-500">
              <Feather className="fill-current w-6 h-6" />
            </div>
            <span>MindfulSpace</span>
          </button>
          
          {/* Nav Items */}
          <div className="space-y-3">
            <NavButton 
              active={currentView === View.FEED} 
              onClick={() => onViewChange(View.FEED)} 
              icon={<Home size={20} />} 
              label="Home" 
            />
            <NavButton 
              active={currentView === View.EXPLORE} 
              onClick={() => onViewChange(View.EXPLORE)} 
              icon={<Compass size={20} />} 
              label="Explore" 
            />
            <NavButton 
              active={currentView === View.LEARN} 
              onClick={() => onViewChange(View.LEARN)} 
              icon={<BookOpen size={20} />} 
              label="Learn" 
            />
            <NavButton 
              active={currentView === View.PROFILE} 
              onClick={() => onViewChange(View.PROFILE)} 
              icon={<UserIcon size={20} />} 
              label="Profile" 
            />
          </div>

          {/* CTA */}
          <div className="mt-10">
            <button 
              onClick={onOpenPostModal}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-white py-4 rounded-2xl shadow-lg shadow-teal-500/20 hover:shadow-teal-500/40 transition-all hover:scale-[1.02] active:scale-95 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300 relative z-10" />
              <span className="font-medium relative z-10">New Thought</span>
            </button>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 lg:px-8 space-y-3">
           <button 
             onClick={onThemeToggle}
             className="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-700"
           >
             <span className="text-sm font-medium flex items-center gap-3">
               {isDarkMode ? <Moon size={18} /> : <Sun size={18} />}
               {isDarkMode ? 'Dark Mode' : 'Light Mode'}
             </span>
           </button>

           <button 
             onClick={onLogout}
             className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all text-sm font-medium"
           >
             <LogOut size={18} />
             <span>Sign Out</span>
           </button>
        </div>
      </nav>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 md:ml-[19rem] lg:ml-[21rem] pb-32 md:pb-12 pt-6 px-4 md:pr-8 w-full transition-all duration-500">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>

      {/* --- MOBILE BOTTOM BAR (Floating Island) --- */}
      <div className="md:hidden fixed bottom-6 left-4 right-4 z-50 animate-in slide-in-from-bottom-10 duration-700">
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/40 dark:border-white/10 h-20 rounded-[2.5rem] shadow-2xl shadow-slate-300/30 dark:shadow-black/50 flex items-center justify-between px-6 relative">
          
          <MobileNavButton 
            active={currentView === View.FEED} 
            onClick={() => onViewChange(View.FEED)} 
            icon={<Home size={24} />} 
          />
          
          <MobileNavButton 
            active={currentView === View.EXPLORE} 
            onClick={() => onViewChange(View.EXPLORE)} 
            icon={<Compass size={24} />} 
          />

          {/* Floating Action Button */}
          <div className="relative -top-8">
            <button 
              onClick={onOpenPostModal}
              className="w-16 h-16 bg-gradient-to-tr from-teal-500 to-emerald-400 text-white rounded-[1.5rem] shadow-xl shadow-teal-500/40 flex items-center justify-center transition-all hover:scale-110 active:scale-95 ring-8 ring-calm-50 dark:ring-cosmic-900 group"
            >
              <Plus size={32} className="group-active:rotate-90 transition-transform duration-300" />
            </button>
          </div>

          <MobileNavButton 
            active={currentView === View.LEARN} 
            onClick={() => onViewChange(View.LEARN)} 
            icon={<BookOpen size={24} />} 
          />
          
          <MobileNavButton 
            active={currentView === View.PROFILE} 
            onClick={() => onViewChange(View.PROFILE)} 
            icon={<UserIcon size={24} />} 
          />
        </div>
      </div>

    </div>
  );
};

// Sub-components for Cleanliness

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group relative overflow-hidden ${
      active 
        ? 'bg-calm-50 dark:bg-slate-800 text-teal-600 dark:text-teal-400 font-bold shadow-inner' 
        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:pl-7'
    }`}
  >
    {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-teal-500 rounded-r-full"></div>}
    <span className={`${active ? 'scale-110' : 'group-hover:scale-110'} transition-transform duration-300`}>{icon}</span>
    <span className="tracking-wide text-sm">{label}</span>
  </button>
);

const MobileNavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode }> = ({ active, onClick, icon }) => (
  <button
    onClick={onClick}
    className={`p-3 rounded-2xl transition-all duration-300 relative ${
      active 
        ? 'text-teal-600 dark:text-teal-400 -translate-y-1 bg-teal-50 dark:bg-slate-800' 
        : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
    }`}
  >
    {icon}
    {active && <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-teal-500 rounded-full"></span>}
  </button>
);


import React, { useState } from 'react';
import { UserProfile, MoodEntry, JournalEntry } from '../../types';
import MoodTracker from './MoodTracker';
import EditProfileModal from './EditProfileModal';
import { User, Settings, Book, BarChart2, LogOut, Shield, Moon, EyeOff, Edit2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface ProfileViewProps {
  user: UserProfile;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user }) => {
  const { logout, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'space' | 'journal' | 'settings'>('space');
  const [journalText, setJournalText] = useState('');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const handleMoodSave = (entry: MoodEntry) => {
    const updatedHistory = [entry, ...user.moodHistory];
    updateUser({ moodHistory: updatedHistory });
  };

  const handleJournalSave = () => {
    if (!journalText.trim()) return;
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date(),
      content: journalText,
      tags: []
    };
    updateUser({ journalEntries: [newEntry, ...user.journalEntries] });
    setJournalText('');
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      
      {/* Profile Header Card */}
      <div className="relative mb-8 group">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-purple-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-700"></div>
        <div className="relative bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl border border-slate-100 dark:border-slate-700 flex flex-col md:flex-row items-center md:items-start gap-8">
          
          {/* Avatar Area */}
          <div className="relative">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-teal-100 to-purple-100 dark:from-teal-900 dark:to-purple-900 flex items-center justify-center border-4 border-white dark:border-slate-700 shadow-lg">
               {user.role === 'expert' ? <Shield size={48} className="text-purple-500" /> : <User size={48} className="text-teal-600 dark:text-teal-400" />}
            </div>
            <div className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 border-4 border-white dark:border-slate-700 rounded-full"></div>
          </div>

          <div className="flex-1 text-center md:text-left">
             <div className="flex flex-col md:flex-row items-center gap-3 mb-2">
               <h2 className="text-3xl font-serif text-slate-800 dark:text-white font-bold">{user.alias}</h2>
               {user.role === 'expert' && (
                 <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 text-xs font-bold uppercase tracking-wider rounded-full border border-purple-200 dark:border-purple-800">
                   Verified Professional
                 </span>
               )}
               {user.isAnonymous && (
                 <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1">
                   <EyeOff size={12} /> Anonymous
                 </span>
               )}
             </div>
             <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-lg mx-auto md:mx-0 leading-relaxed">
               {user.bio || (user.role === 'expert' 
                 ? `${user.expertInfo?.title} • License: ${user.expertInfo?.licenseNumber}` 
                 : "Exploring the depths of the mind, one thought at a time.")}
             </p>
             
             <div className="flex flex-wrap justify-center md:justify-start gap-2">
               {user.interests.map(int => (
                 <span key={int} className="px-3 py-1 rounded-lg bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 text-xs font-medium border border-slate-200 dark:border-slate-700">
                   {int}
                 </span>
               ))}
               <button 
                 onClick={() => setIsEditModalOpen(true)}
                 className="px-3 py-1 rounded-lg border border-dashed border-slate-300 dark:border-slate-600 text-slate-400 hover:text-teal-500 text-xs flex items-center gap-1 transition-colors hover:border-teal-400"
               >
                 <Edit2 size={12} /> Edit Profile
               </button>
             </div>
          </div>

          <div className="flex md:flex-col gap-2">
            <button onClick={logout} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-700 hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-colors" title="Log Out">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-6 mb-8 border-b border-slate-200 dark:border-slate-700">
        <button 
          onClick={() => setActiveTab('space')}
          className={`pb-4 px-2 font-medium transition-all ${activeTab === 'space' ? 'text-teal-600 dark:text-teal-400 border-b-2 border-teal-500' : 'text-slate-400 hover:text-slate-600'}`}
        >
          My Space
        </button>
        <button 
          onClick={() => setActiveTab('journal')}
          className={`pb-4 px-2 font-medium transition-all ${activeTab === 'journal' ? 'text-teal-600 dark:text-teal-400 border-b-2 border-teal-500' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Private Journal
        </button>
        <button 
          onClick={() => setActiveTab('settings')}
          className={`pb-4 px-2 font-medium transition-all ${activeTab === 'settings' ? 'text-teal-600 dark:text-teal-400 border-b-2 border-teal-500' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Settings
        </button>
      </div>

      {/* Tab Content */}
      <div className="animate-in fade-in slide-in-from-bottom-4">
        
        {/* MY SPACE TAB */}
        {activeTab === 'space' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <MoodTracker onSave={handleMoodSave} entries={user.moodHistory} />
            
            <div className="space-y-6">
               <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm">
                 <h3 className="text-xl font-serif text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
                   <BarChart2 size={20} className="text-teal-500" /> Stats
                 </h3>
                 <div className="grid grid-cols-2 gap-4">
                   <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl">
                     <span className="block text-3xl font-bold text-slate-800 dark:text-white mb-1">{user.journalEntries.length}</span>
                     <span className="text-xs text-slate-500 uppercase tracking-wide">Journal Entries</span>
                   </div>
                   <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl">
                     <span className="block text-3xl font-bold text-slate-800 dark:text-white mb-1">0</span>
                     <span className="text-xs text-slate-500 uppercase tracking-wide">Shared Posts</span>
                   </div>
                 </div>
               </div>

               <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/30 rounded-full blur-2xl"></div>
                  <h3 className="font-serif text-xl mb-2 relative z-10">Emergency Resources</h3>
                  <p className="text-sm text-slate-300 mb-4 relative z-10">You are never alone. Help is available 24/7.</p>
                  <button className="w-full py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl text-sm font-medium transition-colors border border-white/10">
                    View Helplines
                  </button>
               </div>
            </div>
          </div>
        )}

        {/* JOURNAL TAB */}
        {activeTab === 'journal' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-3 mb-4 text-slate-800 dark:text-white">
                  <Book size={20} className="text-teal-500" />
                  <h3 className="text-lg font-serif">New Entry</h3>
                </div>
                <textarea 
                  value={journalText}
                  onChange={(e) => setJournalText(e.target.value)}
                  placeholder="Write your thoughts freely. Only you can see this..."
                  className="w-full h-64 p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none resize-none mb-4 dark:text-white"
                ></textarea>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400 flex items-center gap-1"><Shield size={10} /> Encrypted & Private</span>
                  <button 
                    onClick={handleJournalSave}
                    disabled={!journalText.trim()}
                    className="px-6 py-2 bg-teal-600 disabled:opacity-50 text-white rounded-full font-medium hover:bg-teal-700 transition-colors shadow-lg shadow-teal-500/20"
                  >
                    Save Entry
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase text-slate-400 tracking-wider">Recent Entries</h3>
              {user.journalEntries.length === 0 ? (
                <div className="text-center p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-dashed border-slate-200 dark:border-slate-700">
                  <Book size={24} className="mx-auto text-slate-300 mb-2" />
                  <p className="text-sm text-slate-500">Your journal is empty.</p>
                </div>
              ) : (
                user.journalEntries.map(entry => (
                  <div key={entry.id} className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-700 hover:shadow-md transition-all cursor-pointer group">
                    <span className="text-xs text-teal-500 font-medium mb-1 block">
                      {new Date(entry.date).toLocaleDateString()}
                    </span>
                    <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                      {entry.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-700 max-w-2xl mx-auto">
             <h3 className="text-xl font-serif text-slate-800 dark:text-white mb-8 flex items-center gap-2">
               <Settings size={22} className="text-slate-400" /> Preferences
             </h3>

             <div className="space-y-6">
               <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl">
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-white dark:bg-slate-800 rounded-full shadow-sm">
                     <Moon size={20} className="text-slate-600 dark:text-slate-300" />
                   </div>
                   <div>
                     <span className="block font-medium text-slate-800 dark:text-white">Dark Mode</span>
                     <span className="text-xs text-slate-500">Easier on the eyes at night</span>
                   </div>
                 </div>
                 <button 
                   onClick={() => updateUser({ theme: user.theme === 'light' ? 'dark' : 'light' })}
                   className={`w-12 h-6 rounded-full transition-colors relative ${user.theme === 'dark' ? 'bg-teal-500' : 'bg-slate-300'}`}
                 >
                   <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${user.theme === 'dark' ? 'left-7' : 'left-1'}`}></div>
                 </button>
               </div>

               <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl">
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-white dark:bg-slate-800 rounded-full shadow-sm">
                     <EyeOff size={20} className="text-slate-600 dark:text-slate-300" />
                   </div>
                   <div>
                     <span className="block font-medium text-slate-800 dark:text-white">Incognito Mode</span>
                     <span className="text-xs text-slate-500">Hide online status</span>
                   </div>
                 </div>
                 <button className="w-12 h-6 bg-slate-300 rounded-full relative">
                   <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"></div>
                 </button>
               </div>

               <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl">
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-white dark:bg-slate-800 rounded-full shadow-sm">
                     <Shield size={20} className="text-slate-600 dark:text-slate-300" />
                   </div>
                   <div>
                     <span className="block font-medium text-slate-800 dark:text-white">Sensitive Content</span>
                     <span className="text-xs text-slate-500">Blur potential triggers</span>
                   </div>
                 </div>
                 <button className="w-12 h-6 bg-teal-500 rounded-full relative">
                   <div className="absolute top-1 left-7 w-4 h-4 bg-white rounded-full"></div>
                 </button>
               </div>
             </div>
          </div>
        )}

      </div>
      
      <EditProfileModal 
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        user={user}
        onSave={updateUser}
      />
    </div>
  );
};

export default ProfileView;

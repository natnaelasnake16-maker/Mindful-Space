
import React, { useState, useEffect } from 'react';
import { UserProfile, Category } from '../../types';
import { X, Save, User, AlignLeft } from 'lucide-react';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onSave: (data: Partial<UserProfile>) => void;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({ isOpen, onClose, user, onSave }) => {
  const [formData, setFormData] = useState({
    alias: '',
    bio: '',
    interests: [] as Category[],
  });

  useEffect(() => {
    if (user) {
      setFormData({
        alias: user.alias || '',
        bio: user.bio || '',
        interests: user.interests || [],
      });
    }
  }, [user, isOpen]);

  if (!isOpen) return null;

  const handleInterestToggle = (cat: Category) => {
    if (formData.interests.includes(cat)) {
      setFormData({ ...formData, interests: formData.interests.filter(c => c !== cat) });
    } else {
      setFormData({ ...formData, interests: [...formData.interests, cat] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-800 rounded-3xl w-full max-w-lg shadow-2xl animate-in fade-in zoom-in duration-200 border border-white/20">
        <div className="flex justify-between items-center p-6 border-b border-slate-100 dark:border-slate-700">
          <h2 className="text-xl font-serif text-slate-800 dark:text-slate-100">Edit Profile</h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {/* Alias */}
          <div>
            <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">
              <User size={14} /> Alias (Public Name)
            </label>
            <input 
              type="text" 
              value={formData.alias}
              onChange={(e) => setFormData({...formData, alias: e.target.value})}
              className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none transition-all dark:text-white"
              placeholder="e.g. MindfulTraveler"
            />
          </div>

          {/* Bio */}
          <div>
            <label className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">
              <AlignLeft size={14} /> Bio
            </label>
            <textarea 
              value={formData.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
              className="w-full h-24 p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none transition-all resize-none dark:text-white"
              placeholder="Share a little about your journey..."
            />
          </div>

          {/* Interests */}
          <div>
            <label className="block text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
              Topics of Interest
            </label>
            <div className="flex flex-wrap gap-2">
              {Object.values(Category).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleInterestToggle(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    formData.interests.includes(cat)
                      ? 'bg-teal-500 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 rounded-full font-medium transition-colors shadow-lg shadow-teal-500/20"
            >
              <Save size={18} />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfileModal;

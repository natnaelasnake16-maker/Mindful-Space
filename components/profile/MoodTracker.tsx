import React, { useState } from 'react';
import { MoodEntry } from '../../types';
import { CloudRain, Cloud, CloudSun, Sun, Sparkles } from 'lucide-react';

interface MoodTrackerProps {
  onSave: (entry: MoodEntry) => void;
  entries: MoodEntry[];
}

const MoodTracker: React.FC<MoodTrackerProps> = ({ onSave, entries }) => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [hasLoggedToday, setHasLoggedToday] = useState(false);

  const moods = [
    { value: 1, icon: <CloudRain size={24} />, color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30', label: 'Heavy' },
    { value: 2, icon: <Cloud size={24} />, color: 'text-slate-500 bg-slate-100 dark:bg-slate-700/50', label: 'Cloudy' },
    { value: 3, icon: <CloudSun size={24} />, color: 'text-teal-600 bg-teal-100 dark:bg-teal-900/30', label: 'Okay' },
    { value: 4, icon: <Sun size={24} />, color: 'text-orange-500 bg-orange-100 dark:bg-orange-900/30', label: 'Bright' },
    { value: 5, icon: <Sparkles size={24} />, color: 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30', label: 'Radiant' },
  ];

  const handleSave = () => {
    if (selectedMood) {
      onSave({
        date: new Date().toISOString(),
        mood: selectedMood as 1|2|3|4|5,
        note
      });
      setHasLoggedToday(true);
      setSelectedMood(null);
      setNote('');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-100 dark:border-slate-700 shadow-sm">
      <h3 className="text-xl font-serif text-slate-800 dark:text-slate-100 mb-6">How does your spirit feel today?</h3>
      
      {!hasLoggedToday ? (
        <div className="space-y-6">
          <div className="flex justify-between gap-2">
            {moods.map((m) => (
              <button
                key={m.value}
                onClick={() => setSelectedMood(m.value)}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-300 ${
                  selectedMood === m.value 
                    ? 'scale-110 ring-2 ring-teal-500 shadow-lg ' + m.color 
                    : 'hover:bg-slate-50 dark:hover:bg-slate-700 opacity-70 hover:opacity-100'
                }`}
              >
                <div className={`p-2 rounded-full ${selectedMood === m.value ? 'bg-white/50' : ''}`}>
                  {m.icon}
                </div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{m.label}</span>
              </button>
            ))}
          </div>

          {selectedMood && (
            <div className="animate-in fade-in slide-in-from-top-2">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add a small note about why..."
                className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none text-sm resize-none h-24 mb-4"
              />
              <button
                onClick={handleSave}
                className="w-full py-3 bg-teal-600 text-white rounded-xl font-medium hover:bg-teal-700 transition-colors shadow-md"
              >
                Log Mood
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-8 bg-teal-50 dark:bg-teal-900/20 rounded-2xl border border-teal-100 dark:border-teal-900/30">
          <Sparkles size={32} className="mx-auto text-teal-500 mb-2 animate-bounce" />
          <p className="text-teal-700 dark:text-teal-300 font-medium">Mood logged for today.</p>
          <p className="text-sm text-teal-600/70 dark:text-teal-400/70 mt-1">Thank you for checking in with yourself.</p>
          <button 
             onClick={() => setHasLoggedToday(false)}
             className="mt-4 text-xs text-teal-500 underline"
          >
            Update entry
          </button>
        </div>
      )}
      
      {/* Mini Visual History */}
      <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
        <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-4">Past 7 Days</h4>
        <div className="flex justify-between items-end h-16 gap-1">
          {[3, 4, 2, 5, 3, 4, selectedMood || 3].map((val, i) => (
             <div key={i} className="flex flex-col items-center gap-1 w-full">
               <div 
                 className={`w-full rounded-t-md transition-all ${
                   val >= 4 ? 'bg-yellow-400/50' : val === 3 ? 'bg-teal-400/50' : 'bg-blue-400/50'
                 }`}
                 style={{ height: `${val * 20}%` }}
               ></div>
               <span className="text-[10px] text-slate-300">{['M','T','W','T','F','S','S'][i]}</span>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MoodTracker;

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Category, Role } from '../../types';
import { User, Shield, ArrowRight, Check, Heart, Loader2, Sparkles, Feather } from 'lucide-react';

enum AuthStep {
  LANDING,
  ROLE_SELECT,
  BASIC_INFO,
  EXPERT_INFO,
  PERSONALIZATION,
  ONBOARDING
}

const AuthFlow: React.FC = () => {
  const { register, login } = useAuth();
  const [step, setStep] = useState<AuthStep>(AuthStep.LANDING);
  const [formData, setFormData] = useState({
    alias: '',
    email: '',
    password: '',
    role: 'user' as Role,
    interests: [] as Category[],
    expertTitle: '',
    license: '',
  });

  // Onboarding Animation Logic
  const [onboardingMessage, setOnboardingMessage] = useState(0);
  const messages = [
    { text: "Share your mind safely...", icon: <Feather size={32} /> },
    { text: "Learn about the psyche...", icon: <Sparkles size={32} /> },
    { text: "Grow at your own pace...", icon: <Heart size={32} /> },
  ];

  useEffect(() => {
    if (step === AuthStep.ONBOARDING) {
      const interval = setInterval(() => {
        setOnboardingMessage(prev => {
          if (prev >= messages.length - 1) {
            clearInterval(interval);
            // Finish registration
            register({
              alias: formData.alias,
              email: formData.email,
              role: formData.role,
              interests: formData.interests,
              expertInfo: formData.role === 'expert' ? {
                title: formData.expertTitle,
                licenseNumber: formData.license,
                specialties: [],
                isVerified: false
              } : undefined
            });
            return prev;
          }
          return prev + 1;
        });
      }, 2000); // 2 seconds per message
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleInterestToggle = (cat: Category) => {
    if (formData.interests.includes(cat)) {
      setFormData({ ...formData, interests: formData.interests.filter(c => c !== cat) });
    } else {
      setFormData({ ...formData, interests: [...formData.interests, cat] });
    }
  };

  const renderLanding = () => (
    <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-center mb-6">
        <div className="p-4 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-xl">
           <Feather size={48} className="text-teal-500 dark:text-teal-300 animate-float" />
        </div>
      </div>
      
      <h2 className="text-3xl md:text-4xl font-serif text-slate-800 dark:text-white leading-tight">
        Welcome to your <br/>
        <span className="italic text-teal-600 dark:text-teal-300">Mindful Space</span>
      </h2>
      
      <div className="space-y-4 max-w-sm mx-auto">
        <button 
          onClick={() => setStep(AuthStep.ROLE_SELECT)}
          className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-medium shadow-lg shadow-teal-500/20 transition-all flex items-center justify-center gap-3"
        >
          <User size={20} />
          Create Account
        </button>
        
        <button 
          onClick={() => login('Anonymous Guest', 'guest')}
          className="w-full py-4 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-medium border border-slate-200 dark:border-slate-700 transition-all flex items-center justify-center gap-3"
        >
          <Shield size={20} />
          Continue Anonymously
        </button>
      </div>
    </div>
  );

  const renderRoleSelect = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
      <h3 className="text-2xl font-serif text-center mb-8 text-slate-800 dark:text-white">How do you want to join?</h3>
      
      <button 
        onClick={() => { setFormData({...formData, role: 'user'}); setStep(AuthStep.BASIC_INFO); }}
        className="w-full p-6 text-left bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-500 rounded-2xl group transition-all"
      >
        <div className="flex items-center gap-4 mb-2">
          <div className="p-3 bg-teal-100 dark:bg-teal-900/50 rounded-full text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform">
            <Heart size={24} />
          </div>
          <span className="text-xl font-medium text-slate-800 dark:text-slate-100">I'm here to heal</span>
        </div>
        <p className="text-slate-500 dark:text-slate-400 pl-[4.5rem] text-sm">
          Share anonymously, track your mood, and find community support.
        </p>
      </button>

      <button 
        onClick={() => { setFormData({...formData, role: 'expert'}); setStep(AuthStep.BASIC_INFO); }}
        className="w-full p-6 text-left bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-purple-500 dark:hover:border-purple-500 rounded-2xl group transition-all"
      >
        <div className="flex items-center gap-4 mb-2">
          <div className="p-3 bg-purple-100 dark:bg-purple-900/50 rounded-full text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
            <Shield size={24} />
          </div>
          <span className="text-xl font-medium text-slate-800 dark:text-slate-100">I'm a Professional</span>
        </div>
        <p className="text-slate-500 dark:text-slate-400 pl-[4.5rem] text-sm">
          Verified psychologists and therapists who want to offer guidance.
        </p>
      </button>
      
      <button onClick={() => setStep(AuthStep.LANDING)} className="text-sm text-slate-400 hover:text-slate-600 block text-center mx-auto mt-4">
        Back
      </button>
    </div>
  );

  const renderBasicInfo = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
       <div className="text-center mb-8">
         <h3 className="text-2xl font-serif text-slate-800 dark:text-white">Create your profile</h3>
         <p className="text-slate-500 text-sm mt-2">Your identity is protected.</p>
       </div>

       <div className="space-y-4">
         <div>
           <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Alias (Username)</label>
           <input 
             type="text" 
             value={formData.alias}
             onChange={(e) => setFormData({...formData, alias: e.target.value})}
             className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
             placeholder="e.g. QuietObserver"
           />
         </div>
         <div>
           <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Email (Private)</label>
           <input 
             type="email" 
             value={formData.email}
             onChange={(e) => setFormData({...formData, email: e.target.value})}
             className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
             placeholder="you@example.com"
           />
         </div>
         <div>
           <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Password</label>
           <input 
             type="password" 
             value={formData.password}
             onChange={(e) => setFormData({...formData, password: e.target.value})}
             className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
             placeholder="••••••••"
           />
         </div>
       </div>

       <button 
         onClick={() => {
            if (formData.role === 'expert') setStep(AuthStep.EXPERT_INFO);
            else setStep(AuthStep.PERSONALIZATION);
         }}
         disabled={!formData.alias || !formData.email || !formData.password}
         className="w-full py-3.5 bg-teal-600 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded-xl font-medium flex items-center justify-center gap-2 mt-4 hover:scale-[1.02] transition-all"
       >
         Continue <ArrowRight size={18} />
       </button>
    </div>
  );

  const renderExpertInfo = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
       <div className="text-center mb-8">
         <h3 className="text-2xl font-serif text-slate-800 dark:text-white">Verification</h3>
         <p className="text-slate-500 text-sm mt-2">Help us ensure safety by verifying your credentials.</p>
       </div>

       <div className="space-y-4">
         <div>
           <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Professional Title</label>
           <input 
             type="text" 
             value={formData.expertTitle}
             onChange={(e) => setFormData({...formData, expertTitle: e.target.value})}
             className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
             placeholder="e.g. Clinical Psychologist"
           />
         </div>
         <div>
           <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">License Number</label>
           <input 
             type="text" 
             value={formData.license}
             onChange={(e) => setFormData({...formData, license: e.target.value})}
             className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
             placeholder="License ID / NPI"
           />
         </div>
       </div>

       <button 
         onClick={() => setStep(AuthStep.PERSONALIZATION)}
         disabled={!formData.expertTitle || !formData.license}
         className="w-full py-3.5 bg-purple-600 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white rounded-xl font-medium flex items-center justify-center gap-2 mt-4 hover:scale-[1.02] transition-all"
       >
         Verify & Continue <ArrowRight size={18} />
       </button>
    </div>
  );

  const renderPersonalization = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
       <div className="text-center mb-6">
         <h3 className="text-2xl font-serif text-slate-800 dark:text-white">What is on your mind?</h3>
         <p className="text-slate-500 text-sm mt-2">Select a few topics to personalize your space.</p>
       </div>

       <div className="flex flex-wrap justify-center gap-3 mb-8">
         {Object.values(Category).map(cat => (
           <button
             key={cat}
             onClick={() => handleInterestToggle(cat)}
             className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                formData.interests.includes(cat)
                  ? 'bg-teal-500 text-white shadow-md scale-105'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
             }`}
           >
             {cat}
           </button>
         ))}
       </div>

       <button 
         onClick={() => setStep(AuthStep.ONBOARDING)}
         className="w-full py-3.5 bg-teal-600 text-white rounded-xl font-medium flex items-center justify-center gap-2 mt-4 hover:scale-[1.02] transition-all shadow-lg shadow-teal-500/20"
       >
         Complete Setup <Check size={18} />
       </button>
    </div>
  );

  const renderOnboarding = () => (
    <div className="flex flex-col items-center justify-center h-full text-center animate-in fade-in duration-1000">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-teal-200 dark:bg-teal-900/40 blur-2xl rounded-full animate-pulse"></div>
        <div className="relative text-teal-600 dark:text-teal-400 animate-float">
          {messages[onboardingMessage].icon}
        </div>
      </div>
      
      <h3 className="text-2xl md:text-3xl font-serif text-slate-800 dark:text-white mb-2 animate-in fade-in slide-in-from-bottom-2 duration-500 key={onboardingMessage}">
        {messages[onboardingMessage].text}
      </h3>
      
      <div className="flex gap-2 mt-8">
        {messages.map((_, i) => (
          <div 
            key={i} 
            className={`w-2 h-2 rounded-full transition-colors duration-500 ${i === onboardingMessage ? 'bg-teal-500' : 'bg-slate-200 dark:bg-slate-700'}`} 
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-white/50 dark:border-white/10 relative">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-teal-400 via-purple-400 to-blue-400"></div>
        
        <div className="p-8 md:p-10 min-h-[500px] flex flex-col justify-center">
          {step === AuthStep.LANDING && renderLanding()}
          {step === AuthStep.ROLE_SELECT && renderRoleSelect()}
          {step === AuthStep.BASIC_INFO && renderBasicInfo()}
          {step === AuthStep.EXPERT_INFO && renderExpertInfo()}
          {step === AuthStep.PERSONALIZATION && renderPersonalization()}
          {step === AuthStep.ONBOARDING && renderOnboarding()}
        </div>
      </div>
    </div>
  );
};

export default AuthFlow;

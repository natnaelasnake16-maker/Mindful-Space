
import React, { useState, useEffect, useRef } from 'react';

interface HeroSectionProps {
  compact?: boolean;
}

// --- THEMES & CONTENT ---
const SLIDES = [
  {
    id: 'serenity',
    theme: 'serenity',
    quote: "Who looks outside, dreams; who looks inside, awakes.",
    author: "Carl Jung",
    colors: {
      bg: "from-teal-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-900 dark:to-teal-900/30",
      accent: "text-teal-600 dark:text-teal-300",
      brainPrimary: "#2dd4bf", // teal-400
      brainSecondary: "#818cf8", // indigo-400
    }
  },
  {
    id: 'insight',
    theme: 'insight',
    quote: "Your visions will become clear only when you can look into your own heart.",
    author: "Carl Jung",
    colors: {
      bg: "from-indigo-50 via-purple-50 to-blue-50 dark:from-slate-900 dark:via-indigo-950/40 dark:to-slate-900",
      accent: "text-indigo-600 dark:text-indigo-300",
      brainPrimary: "#6366f1", // indigo-500
      brainSecondary: "#a855f7", // purple-500
    }
  },
  {
    id: 'shadow',
    theme: 'shadow',
    quote: "One does not become enlightened by imagining figures of light, but by making the darkness conscious.",
    author: "Carl Jung",
    colors: {
      bg: "from-slate-100 via-gray-100 to-zinc-200 dark:from-black dark:via-purple-950/20 dark:to-black",
      accent: "text-purple-700 dark:text-purple-200",
      brainPrimary: "#7e22ce", // purple-700
      brainSecondary: "#e2e8f0", // slate-200
    }
  },
  {
    id: 'healing',
    theme: 'healing',
    quote: "I am not what happened to me, I am what I choose to become.",
    author: "Carl Jung",
    colors: {
      bg: "from-rose-50 via-orange-50 to-amber-50 dark:from-slate-900 dark:via-rose-950/20 dark:to-slate-900",
      accent: "text-rose-600 dark:text-rose-300",
      brainPrimary: "#f43f5e", // rose-500
      brainSecondary: "#fbbf24", // amber-400
    }
  }
];

// --- MAGICAL BRAIN COMPONENT ---
const MagicalBrain: React.FC<{ primary: string; secondary: string; isHovering: boolean }> = ({ primary, secondary, isHovering }) => {
  return (
    <div className={`relative w-full h-full transition-all duration-1000 ease-out ${isHovering ? 'scale-110' : 'scale-100 animate-float'}`}>
      <svg viewBox="0 0 400 300" className="w-full h-full drop-shadow-xl">
        <defs>
          <filter id="glow-strong" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glow-soft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="neuralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={primary} stopOpacity="0.9" />
            <stop offset="100%" stopColor={secondary} stopOpacity="0.8" />
          </linearGradient>
        </defs>

        <path
          d="M200,250 C160,250 130,220 120,150 C115,100 140,50 200,50 C205,50 205,250 200,250"
          fill="url(#neuralGradient)"
          className="transition-all duration-1000"
          style={{ opacity: 0.15 }}
        />
        <path
          d="M200,250 C240,250 270,220 280,150 C285,100 260,50 200,50 C195,50 195,250 200,250"
          fill="url(#neuralGradient)"
          className="transition-all duration-1000"
          style={{ opacity: 0.15 }}
        />

        <g fill="none" stroke="url(#neuralGradient)" strokeWidth="2" strokeLinecap="round" filter="url(#glow-soft)">
          <path d="M180,150 Q200,120 220,150" className="animate-pulse-slow" opacity="0.6" />
          <path d="M180,100 Q200,180 220,100" className="animate-pulse-slow" opacity="0.4" style={{ animationDelay: '1s' }} />
          
          <path d="M140,140 Q160,100 180,120" strokeDasharray="60" strokeDashoffset="60" className="animate-draw" />
          <path d="M130,180 Q150,160 170,200" strokeDasharray="50" strokeDashoffset="50" className="animate-draw" style={{ animationDelay: '2s' }} />
          
          <path d="M260,140 Q240,100 220,120" strokeDasharray="60" strokeDashoffset="60" className="animate-draw" style={{ animationDelay: '0.5s' }} />
          <path d="M270,180 Q250,160 230,200" strokeDasharray="50" strokeDashoffset="50" className="animate-draw" style={{ animationDelay: '2.5s' }} />

          <circle cx="160" cy="120" r="2" fill="white" className="animate-ping" style={{ animationDuration: '3s' }} />
          <circle cx="240" cy="120" r="2" fill="white" className="animate-ping" style={{ animationDuration: '4s', animationDelay: '1s' }} />
          
          {isHovering && (
             <g>
               <circle cx="200" cy="100" r="4" fill="white" filter="url(#glow-strong)" className="animate-ping" />
               <path d="M150,150 L250,150" stroke="white" strokeWidth="0.5" strokeDasharray="2 4" className="animate-pulse" />
             </g>
          )}
        </g>
      </svg>
    </div>
  );
};

// --- MAIN COMPONENT ---
const HeroSection: React.FC<HeroSectionProps> = ({ compact = false }) => {
  const [currentSlideIdx, setCurrentSlideIdx] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const slide = SLIDES[currentSlideIdx];

  // Auto-rotation
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isHovering) {
        setCurrentSlideIdx(prev => (prev + 1) % SLIDES.length);
      }
    }, 8000); 
    return () => clearInterval(timer);
  }, [isHovering]);

  // Parallax Effect
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const parallaxStyle = {
    transform: `perspective(1000px) rotateY(${mousePos.x * 2}deg) rotateX(${-mousePos.y * 2}deg)`,
  };

  return (
    <div 
      ref={containerRef}
      className={`
        relative w-full 
        min-h-[220px] md:h-[320px] 
        rounded-[2rem] overflow-hidden mb-10 group perspective-1000 
        transition-all duration-500 shadow-xl
        ${slide.colors.accent}
      `}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => { setIsHovering(false); setMousePos({ x: 0, y: 0 }); }}
      onMouseMove={handleMouseMove}
    >
      {/* 1. Dynamic Background Layer */}
      <div className={`absolute inset-0 bg-gradient-to-r ${slide.colors.bg} transition-all duration-[2000ms] ease-in-out`}></div>
      
      {/* 2. Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i}
            className={`absolute rounded-full blur-2xl opacity-40 animate-float`}
            style={{
              backgroundColor: i % 2 === 0 ? slide.colors.brainPrimary : slide.colors.brainSecondary,
              width: `${Math.random() * 80 + 40}px`,
              height: `${Math.random() * 80 + 40}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 10 + 15}s`,
            }}
          />
        ))}
      </div>

      {/* 3. Main Content Container (Banner Layout) */}
      <div className="relative z-10 h-full w-full flex items-center justify-between px-6 md:px-12 py-6">
        
        {/* LEFT: Text Card */}
        <div 
          className="flex-1 max-w-2xl flex flex-col justify-center transition-transform duration-300 ease-out z-20 relative"
          style={parallaxStyle}
        >
          <div key={slide.id} className="animate-in fade-in slide-in-from-left-4 duration-700">
             {/* Tag */}
             <div className="flex items-center gap-3 mb-4 opacity-90">
               <span className={`px-2.5 py-0.5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] border border-current ${slide.colors.accent}`}>
                 {slide.theme}
               </span>
               <div className={`h-[1px] w-12 ${slide.colors.accent.split(' ')[0]} bg-current opacity-40`}></div>
             </div>

             {/* Quote */}
             <h1 className="text-xl md:text-3xl font-serif text-slate-800 dark:text-slate-100 leading-snug mb-5 drop-shadow-sm max-w-lg">
               "{slide.quote}"
             </h1>

             {/* Author */}
             <div className="flex items-center gap-3">
               <div className="w-8 h-8 rounded-full bg-white/40 backdrop-blur-sm flex items-center justify-center text-xs font-serif italic font-bold text-slate-700 dark:text-slate-200 shadow-sm border border-white/30">
                 CJ
               </div>
               <p className="text-xs font-bold text-slate-700 dark:text-slate-300 opacity-80 uppercase tracking-wide">{slide.author}</p>
             </div>
          </div>
          
          {/* Indicators */}
          <div className="flex gap-2 mt-8">
            {SLIDES.map((s, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlideIdx(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  currentSlideIdx === idx 
                    ? `w-8 ${s.colors.accent.split(' ')[0]} bg-current` 
                    : 'w-2 bg-slate-400/30 hover:bg-slate-400/60'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT: Compact Visual Brain */}
        {/* Desktop View: Proper 3D Brain */}
        <div 
          className="hidden md:flex w-1/3 h-full items-center justify-center relative transition-transform duration-500 ease-out"
          style={{ transform: `perspective(1000px) rotateY(${mousePos.x * -5}deg) rotateX(${mousePos.y * 5}deg)` }}
        >
           {/* Ambient Glow */}
           <div 
             className="absolute w-48 h-48 rounded-full blur-[80px] transition-colors duration-1000 opacity-60"
             style={{ backgroundColor: slide.colors.brainPrimary }}
           ></div>
           
           <div className="w-56 h-56">
             <MagicalBrain 
               primary={slide.colors.brainPrimary} 
               secondary={slide.colors.brainSecondary} 
               isHovering={isHovering} 
             />
           </div>
        </div>

        {/* Mobile View: Background Decoration Brain */}
        <div className="md:hidden absolute -right-12 top-1/2 -translate-y-1/2 w-48 h-48 opacity-30 pointer-events-none blur-sm">
           <MagicalBrain 
              primary={slide.colors.brainPrimary} 
              secondary={slide.colors.brainSecondary} 
              isHovering={false} 
            />
        </div>

      </div>
    </div>
  );
};

export default HeroSection;

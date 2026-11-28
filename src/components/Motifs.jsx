import React from 'react';

/**
 * Auspicious Shree Ganesha Icon in Antique Gold and Maroon
 */
export const GaneshaIcon = ({ className = "w-16 h-16" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="ganeshGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF1B8" />
        <stop offset="50%" stopColor="#C6A15B" />
        <stop offset="100%" stopColor="#8C6623" />
      </linearGradient>
      <linearGradient id="ganeshRed" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8B1E2B" />
        <stop offset="100%" stopColor="#4E0F17" />
      </linearGradient>
      <filter id="ganeshGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    {/* Halo */}
    <circle cx="50" cy="50" r="44" stroke="url(#ganeshGold)" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
    <circle cx="50" cy="50" r="40" stroke="url(#ganeshGold)" strokeWidth="1" opacity="0.4" />
    
    {/* Crown / Mukut */}
    <path d="M42 22 L50 10 L58 22 L55 26 L45 26 Z" fill="url(#ganeshGold)" filter="url(#ganeshGlow)" />
    <circle cx="50" cy="14" r="2" fill="#E9B8AD" />
    <polygon points="50,18 46,24 54,24" fill="#8B1E2B" />

    {/* Ganesha Head & Trunk */}
    {/* Large Left Ear */}
    <path d="M43 28 C30 24 24 38 27 48 C30 55 38 52 42 47" stroke="url(#ganeshGold)" strokeWidth="2.8" strokeLinecap="round" fill="none" />
    {/* Small Right Ear */}
    <path d="M57 28 C65 25 71 34 68 43 C66 48 61 47 58 45" stroke="url(#ganeshGold)" strokeWidth="2.8" strokeLinecap="round" fill="none" />
    
    {/* Forehead & Trishul Tilak */}
    <path d="M44 32 Q50 28 56 32" stroke="url(#ganeshGold)" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M50 27 L50 37" stroke="#C6A15B" strokeWidth="2" strokeLinecap="round" />
    <circle cx="50" cy="33" r="2" fill="#8B1E2B" />

    {/* Trunk flowing to the left (Vamamukhi / auspicious) holding modak */}
    <path d="M50 38 Q52 48 48 58 Q43 68 36 68 Q30 68 32 62 Q34 56 42 56" 
      stroke="url(#ganeshGold)" strokeWidth="3.2" strokeLinecap="round" fill="none" />
    
    {/* Modak / Laddu in trunk hand */}
    <ellipse cx="33" cy="60" rx="3.5" ry="3" fill="url(#ganeshGold)" />
    <circle cx="33" cy="60" r="1.5" fill="#F59E0B" />

    {/* Auspicious Tusk */}
    <path d="M54 44 L60 48" stroke="url(#ganeshGold)" strokeWidth="2.5" strokeLinecap="round" />

    {/* Lower Sacred Curves */}
    <path d="M38 72 C44 82 56 82 62 74" stroke="url(#ganeshGold)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
  </svg>
);

/**
 * Traditional Brass Diya with Flickering Flame
 */
export const DiyaIcon = ({ className = "w-10 h-10", flameClass = "animate-flicker" }) => (
  <svg viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="brassDiya" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF2BF" />
        <stop offset="40%" stopColor="#C6A15B" />
        <stop offset="100%" stopColor="#8C6623" />
      </linearGradient>
      <linearGradient id="flameGrad" x1="50%" y1="100%" x2="50%" y2="0%">
        <stop offset="0%" stopColor="#EF4444" />
        <stop offset="35%" stopColor="#F59E0B" />
        <stop offset="80%" stopColor="#FDE047" />
        <stop offset="100%" stopColor="#FFFFFF" />
      </linearGradient>
    </defs>
    {/* Flickering Flame */}
    <g className={flameClass} style={{ transformOrigin: "30px 22px" }}>
      <ellipse cx="30" cy="16" rx="8" ry="12" fill="url(#flameGrad)" />
      <ellipse cx="30" cy="18" rx="4" ry="7" fill="#FFFBEB" opacity="0.9" />
    </g>
    {/* Brass Diya Bowl */}
    <path d="M12 26 C16 38 44 38 48 26 C48 26 40 31 30 31 C20 31 12 26 12 26 Z" fill="url(#brassDiya)" stroke="#8C6623" strokeWidth="0.8" />
    {/* Base */}
    <path d="M22 35 L38 35 L35 41 L25 41 Z" fill="url(#brassDiya)" stroke="#8C6623" strokeWidth="0.8" />
    <ellipse cx="30" cy="41" rx="8" ry="2" fill="url(#brassDiya)" />
    {/* Oil Glow Rim */}
    <ellipse cx="30" cy="27" rx="16" ry="3" fill="#D97706" opacity="0.4" />
  </svg>
);

/**
 * Hanging Temple Bell with chain
 */
export const HangingBell = ({ className = "w-10 h-28", delay = false }) => (
  <div className={`flex flex-col items-center ${delay ? 'animate-bell-delay' : 'animate-bell'} ${className}`}>
    <svg viewBox="0 0 40 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="bellGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2BF" />
          <stop offset="50%" stopColor="#C6A15B" />
          <stop offset="100%" stopColor="#7E581A" />
        </linearGradient>
      </defs>
      {/* Chain links */}
      <line x1="20" y1="0" x2="20" y2="40" stroke="url(#bellGrad)" strokeWidth="2" strokeDasharray="3 3" />
      <circle cx="20" cy="42" r="3" fill="url(#bellGrad)" />

      {/* Bell dome */}
      <path d="M20 45 C15 45 10 52 8 68 C8 72 12 74 20 74 C28 74 32 72 32 68 C30 52 25 45 20 45 Z" fill="url(#bellGrad)" stroke="#7E581A" strokeWidth="1" />
      {/* Bell Rim */}
      <ellipse cx="20" cy="74" rx="13" ry="3" fill="url(#bellGrad)" stroke="#7E581A" strokeWidth="1" />
      <path d="M9 74 Q20 78 31 74" stroke="#FFF2BF" strokeWidth="1.5" fill="none" />

      {/* Clapper / Ghanti Tongue */}
      <line x1="20" y1="74" x2="20" y2="85" stroke="url(#bellGrad)" strokeWidth="2.5" />
      <circle cx="20" cy="88" r="4" fill="url(#bellGrad)" stroke="#7E581A" strokeWidth="0.8" />
    </svg>
  </div>
);

/**
 * Auspicious Kalash with Coconut and Mango Leaves
 */
export const KalashIcon = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="kalashGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF2BF" />
        <stop offset="45%" stopColor="#C6A15B" />
        <stop offset="100%" stopColor="#7E581A" />
      </linearGradient>
    </defs>
    {/* Coconut / Nariyal on top */}
    <ellipse cx="30" cy="20" rx="9" ry="11" fill="#78350F" stroke="#9A3412" strokeWidth="1" />
    {/* Mango leaves fanning out */}
    <path d="M30 20 C22 15 15 10 12 16 C12 24 22 24 30 22 Z" fill="#2D6A4F" stroke="#1B4332" strokeWidth="0.8" />
    <path d="M30 20 C38 15 45 10 48 16 C48 24 38 24 30 22 Z" fill="#2D6A4F" stroke="#1B4332" strokeWidth="0.8" />
    <path d="M30 18 C26 9 29 4 30 2 C31 4 34 9 30 18 Z" fill="#315B48" stroke="#1B4332" strokeWidth="0.8" />

    {/* Brass Pot / Lota */}
    <ellipse cx="30" cy="26" rx="14" ry="4" fill="url(#kalashGold)" stroke="#7E581A" strokeWidth="1" />
    <path d="M16 26 Q12 38 15 50 Q20 62 30 62 Q40 62 45 50 Q48 38 44 26 Z" fill="url(#kalashGold)" stroke="#7E581A" strokeWidth="1" />
    
    {/* Red Auspicious Swastik on Kalash */}
    <path d="M26 40 H34 M30 36 V44 M26 36 V40 M34 40 V44 M26 44 H30 M30 36 H34" stroke="#8B1E2B" strokeWidth="1.5" strokeLinecap="round" />
    {/* Moli / Sacred thread around neck */}
    <rect x="20" y="27" width="20" height="2" fill="#DC2626" />
    <rect x="20" y="29" width="20" height="2" fill="#FBBF24" />
  </svg>
);

/**
 * Traditional Rajasthani Toran Banner (Mango leaves, marigold flowers & hanging golden bells)
 */
export const ToranBanner = ({ className = "w-full" }) => {
  return (
    <div className={`relative overflow-hidden pointer-events-none select-none ${className}`}>
      {/* Decorative Gold & Red Border Cord */}
      <div className="h-2 w-full bg-gradient-to-r from-[#741C27] via-[#C6A15B] to-[#741C27] shadow-md flex justify-around">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="inline-block w-2 h-2 rounded-full bg-gold-shimmer transform -translate-y-0.5" />
        ))}
      </div>

      {/* Hanging Garland of Leaves & Marigolds */}
      <div className="flex justify-between items-start px-2 -mt-1">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            {/* Scalloped mango leaf */}
            <svg viewBox="0 0 40 45" className="w-8 md:w-10 h-9 md:h-11 filter drop-shadow">
              <path d="M20 0 C10 10 5 25 20 42 C35 25 30 10 20 0 Z" fill="#2D6A4F" stroke="#1B4332" strokeWidth="0.8" />
              <path d="M20 0 L20 40" stroke="#315B48" strokeWidth="0.7" opacity="0.6" />
            </svg>
            {/* Marigold flower */}
            <div className={`-mt-3 w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center shadow-sm ${i % 2 === 0 ? 'bg-amber-500' : 'bg-orange-500'} border border-amber-300`}>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-200" />
            </div>
            {/* Small hanging gold drop */}
            {i % 3 === 1 && (
              <div className="w-1.5 h-4 bg-gold-dark/60 rounded-b-full -mt-0.5 animate-pulse" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Rotating Sacred Mandala Pattern
 */
export const MandalaOrnament = ({ className = "w-40 h-40", opacity = "0.2" }) => (
  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${className} animate-spin-mandala`} style={{ opacity }}>
    <circle cx="100" cy="100" r="95" stroke="#C6A15B" strokeWidth="1.5" strokeDasharray="4 4" />
    <circle cx="100" cy="100" r="85" stroke="#C6A15B" strokeWidth="1" />
    <circle cx="100" cy="100" r="70" stroke="#C6A15B" strokeWidth="1.5" />
    <circle cx="100" cy="100" r="50" stroke="#C6A15B" strokeWidth="2" strokeDasharray="6 3" />
    <circle cx="100" cy="100" r="30" stroke="#C6A15B" strokeWidth="1" />
    <circle cx="100" cy="100" r="8" fill="#C6A15B" />

    {/* 12 Petals Layer */}
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      const x1 = 100 + 30 * Math.cos(angle);
      const y1 = 100 + 30 * Math.sin(angle);
      const x2 = 100 + 70 * Math.cos(angle);
      const y2 = 100 + 70 * Math.sin(angle);
      return (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C6A15B" strokeWidth="1.2" />
          <circle cx={x2} cy={y2} r="3" fill="#C6A15B" />
        </g>
      );
    })}

    {/* Outer 24 Rays */}
    {Array.from({ length: 24 }).map((_, i) => {
      const angle = (i * 15 * Math.PI) / 180;
      const x1 = 100 + 70 * Math.cos(angle);
      const y1 = 100 + 70 * Math.sin(angle);
      const x2 = 100 + 85 * Math.cos(angle);
      const y2 = 100 + 85 * Math.sin(angle);
      return (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C6A15B" strokeWidth="1" />
      );
    })}
  </svg>
);

/**
 * Royal Rajasthani Cusped Arch / Jharokha Outline
 */
export const JharokhaArch = ({ className = "w-full h-full", children }) => (
  <div className={`relative ${className}`}>
    <svg viewBox="0 0 400 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full pointer-events-none">
      <defs>
        <linearGradient id="archGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF1B8" />
          <stop offset="50%" stopColor="#C6A15B" />
          <stop offset="100%" stopColor="#8C6623" />
        </linearGradient>
      </defs>
      {/* Outer Pillars and Cusped Arch */}
      <path d="M 40 480 L 40 180 Q 40 140 80 120 Q 120 100 160 120 Q 200 40 240 120 Q 280 100 320 120 Q 360 140 360 180 L 360 480"
        stroke="url(#archGold)" strokeWidth="3" fill="none" opacity="0.85" />
      <path d="M 52 480 L 52 185 Q 52 150 90 132 Q 130 115 165 132 Q 200 65 235 132 Q 270 115 310 132 Q 348 150 348 185 L 348 480"
        stroke="url(#archGold)" strokeWidth="1.2" fill="none" opacity="0.5" strokeDasharray="4 2" />
      {/* Arch Finial / Kalash at top */}
      <path d="M 194 50 L 200 32 L 206 50 Z" fill="url(#archGold)" />
      <circle cx="200" cy="30" r="3" fill="#FFF1B8" />
    </svg>
    <div className="relative z-10 w-full h-full">
      {children}
    </div>
  </div>
);

/**
 * Royal Elephant with Howdah Motif
 */
export const RoyalElephant = ({ className = "w-16 h-14" }) => (
  <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="elGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF1B8" />
        <stop offset="50%" stopColor="#C6A15B" />
        <stop offset="100%" stopColor="#8C6623" />
      </linearGradient>
    </defs>
    {/* Elephant body */}
    <path d="M25 55 C22 45 28 30 45 28 C60 26 75 32 80 42 C84 48 85 55 84 65 L76 65 L74 54 C70 52 64 54 62 65 L54 65 L55 52 C50 50 44 50 40 65 L32 65 L34 52 C30 52 26 53 25 55 Z" fill="url(#elGold)" opacity="0.9" />
    {/* Trunk upraised (auspicious) */}
    <path d="M25 40 C20 38 14 30 15 22 C16 18 20 20 20 24 C20 30 26 35 28 36" stroke="url(#elGold)" strokeWidth="3" strokeLinecap="round" fill="none" />
    <circle cx="15" cy="21" r="2.5" fill="#F59E0B" />
    {/* Decorated Howdah / Royal Saddle */}
    <rect x="46" y="22" width="22" height="12" rx="2" fill="#741C27" stroke="url(#elGold)" strokeWidth="1" />
    <path d="M48 22 Q57 14 66 22" fill="url(#elGold)" />
    {/* Jhool / Cloth drape */}
    <path d="M43 36 C43 46 68 46 68 36 Z" fill="#8B1E2B" stroke="url(#elGold)" strokeWidth="1" />
    {/* Ear */}
    <path d="M34 32 C38 32 40 40 36 44 C33 46 32 42 34 32 Z" fill="#9E7A36" />
    {/* Eye & Tusk */}
    <circle cx="28" cy="32" r="1.5" fill="#18101F" />
    <path d="M24 38 L18 36" stroke="#FFF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);


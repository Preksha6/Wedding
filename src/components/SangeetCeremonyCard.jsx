import React, { useState, useEffect, useRef } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';

export const SangeetCeremonyCard = ({ ceremony, index = 3 }) => {
  const sectionRef = useRef(null);
  const [revealedStep, setRevealedStep] = useState(0);

  // Normal timed transition that reveals one detail at a time when in view
  useEffect(() => {
    let t1, t2;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealedStep((prev) => Math.max(prev, 1));
          t1 = setTimeout(() => {
            setRevealedStep((prev) => Math.max(prev, 2));
          }, 500);
          t2 = setTimeout(() => {
            setRevealedStep((prev) => Math.max(prev, 3));
          }, 1000);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const showDetail1 = revealedStep >= 1;
  const showDetail2 = revealedStep >= 2;
  const showDetail3 = revealedStep >= 3;

  const googleMapsUrl = ceremony?.googleMapsUrl || "https://www.google.com/maps/search/?api=1&query=Sri+Agarwal+Dharamshala+Jharia";
  const calendarUrl = ceremony?.calendarUrl || "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sakshi+%26+Amol+-+Royal+Sangeet+Night&dates=20270219T193000/20270220T003000&details=Royal+Sangeet+Night+of+Sakshi+Maheshwari+%26+Amol+Agarwal&location=Sri+Agarwal+Dharamshala,+Jharia";

  // Clean luminous text shadow for crisp legibility over the glamorous night ballroom floor
  const textShadowStyle = {
    textShadow: '0 2px 6px rgba(0, 0, 0, 1), 0 0 16px rgba(0, 0, 0, 0.98), 0 0 32px rgba(0, 0, 0, 0.92), 0 0 42px rgba(245, 215, 127, 0.3)',
  };

  const goldGlowStyle = {
    textShadow: '0 2px 8px rgba(0, 0, 0, 1), 0 0 18px rgba(0, 0, 0, 0.95), 0 0 32px rgba(245, 215, 127, 0.45)',
  };

  return (
    <section
      id="sangeet"
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] overflow-hidden flex flex-col items-center justify-between py-6 sm:py-8 px-4 text-center select-none bg-[#0B0814]"
    >
      {/* Full-Screen Caricature of Sakshi & Amol Dancing on Sangeet Night */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none">
        <picture className="block w-full h-full">
          <source srcSet="/sangeet_wide.webp" type="image/webp" />
          <img
            loading="eager"
            decoding="async"
            src="/sangeet_wide.jpg"
            alt="Sakshi & Amol Sangeet Dance Performance"
            className="w-full h-full object-cover object-center opacity-80 transition-opacity duration-300"
          />
        </picture>
        {/* Subtle bottom ambient gradient behind scroll prompt */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0B0814]/85 via-[#0B0814]/35 to-transparent pointer-events-none" />
      </div>

      {/* TOP: Auspicious Invocation (Always visible) */}
      <div className="relative z-20 flex flex-col items-center mt-2 pointer-events-none">
        <span 
          className="font-devanagari text-xs sm:text-sm font-bold tracking-[0.18em]"
          style={{ color: '#F5D77F', ...goldGlowStyle }}
        >
          ॥ श्री गणेशाय नमः ॥
        </span>
      </div>

      {/* ========================================================================= */}
      {/* 2. DETAILS REVEALING ONE BY ONE WITH NORMAL TIMED TRANSITIONS              */}
      {/* ========================================================================= */}
      <div className="relative z-20 w-full max-w-xl mx-auto flex flex-col items-center justify-center my-auto px-4 pointer-events-auto">
        
        {/* DETAIL 1: Ceremony Name & Celebration Blessing */}
        <div 
          className="transition-all duration-700 ease-out transform" 
          style={{ 
            opacity: showDetail1 ? 1 : 0, 
            transform: showDetail1 ? 'translateY(0)' : 'translateY(20px)' 
          }}
        >
          <p 
            className="font-devanagari text-lg sm:text-xl md:text-2xl font-extrabold tracking-[0.16em] mb-1"
            style={{ color: '#FFE48F', fontWeight: 800, ...goldGlowStyle }}
          >
            ॥ संगीत संध्या ॥
          </p>
          <h2 
            className="font-cormorant font-bold leading-tight"
            style={{ 
              fontFamily: '"Cormorant Garamond", serif', 
              fontSize: 'clamp(34px, 5.8vw, 48px)',
              fontWeight: 800,
              color: '#FFFFFF',
              margin: 0,
              ...textShadowStyle
            }}
          >
            Royal Sangeet Night
          </h2>
          <p 
            className="font-cormorant italic text-center leading-snug"
            style={{ 
              fontFamily: '"Cormorant Garamond", serif', 
              fontSize: 'clamp(19px, 3.4vw, 25px)',
              fontWeight: 800,
              color: '#F5E6FF',
              marginTop: '3px',
              marginBottom: '6px',
              ...textShadowStyle
            }}
          >
            “Starlight Glitz, Dhol Beats & Non-stop Dance”
          </p>
        </div>

        {/* DETAIL 2: Date & Timing + Calendar Button */}
        <div 
          className="mt-3 transition-all duration-700 ease-out transform flex flex-col items-center"
          style={{ 
            opacity: showDetail2 ? 1 : 0, 
            transform: showDetail2 ? 'translateY(0)' : 'translateY(20px)',
            pointerEvents: showDetail2 ? 'auto' : 'none'
          }}
        >
          <p 
            className="font-cormorant font-bold text-center leading-tight m-0"
            style={{ 
              fontFamily: '"Cormorant Garamond", serif', 
              fontSize: 'clamp(23px, 4.4vw, 32px)',
              fontWeight: 700,
              letterSpacing: '0.01em',
              color: '#FFFDF7',
              ...textShadowStyle
            }}
          >
            Friday, 19 February 2027 • 07:30 PM Onwards
          </p>
          
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.38em',
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(13px, 2.2vw, 15px)',
              color: '#F5D77F',
              textDecoration: 'none',
              border: '1.5px solid #F5D77F',
              borderRadius: '999px',
              padding: '0.28em 0.95em',
              lineHeight: '1',
              marginTop: '6px',
              backgroundColor: 'rgba(28, 21, 43, 0.75)',
              backdropFilter: 'blur(6px)',
              transition: 'all 0.2s ease',
            }}
            className="hover:bg-[#F5D77F] hover:text-[#1C152B] hover:shadow-lg transition-all"
          >
            <span>Add to Calendar</span>
            <Calendar className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* DETAIL 3: Venue + Location Button */}
        <div 
          className="mt-3 transition-all duration-700 ease-out transform flex flex-col items-center"
          style={{ 
            opacity: showDetail3 ? 1 : 0, 
            transform: showDetail3 ? 'translateY(0)' : 'translateY(20px)',
            pointerEvents: showDetail3 ? 'auto' : 'none'
          }}
        >
          <p 
            className="font-cormorant font-bold text-center leading-tight m-0"
            style={{ 
              fontFamily: '"Cormorant Garamond", serif', 
              fontSize: 'clamp(19px, 3.4vw, 26px)',
              fontWeight: 800,
              color: '#FFFFFF',
              ...textShadowStyle
            }}
          >
            Sri Agarwal Dharamshala, Jharia
          </p>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.38em',
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(13px, 2.2vw, 15px)',
              color: '#F5D77F',
              textDecoration: 'none',
              border: '1.5px solid #F5D77F',
              borderRadius: '999px',
              padding: '0.24em 0.85em',
              lineHeight: '1',
              marginTop: '4px',
              backgroundColor: 'rgba(28, 21, 43, 0.75)',
              backdropFilter: 'blur(6px)',
              transition: 'all 0.2s ease',
            }}
            className="hover:bg-[#F5D77F] hover:text-[#1C152B] hover:shadow-lg transition-all"
          >
            <span>Location</span>
            <svg width="0.46em" height="0.46em" viewBox="5 6 13 13" fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}>
              <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z"></path>
            </svg>
          </a>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 3. BOTTOM: PROGRESS INDICATOR & NEXT CEREMONY GUIDE                        */}
      {/* ========================================================================= */}
      <div className="relative z-20 flex flex-col items-center gap-1.5 mb-2 pointer-events-none select-none">
        <div className="flex items-center gap-1.5 opacity-90 animate-bounce">
          <span 
            style={{ 
              fontFamily: '"Cormorant Garamond", serif', 
              fontSize: '12.5px', 
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#F5D77F',
              fontWeight: 700,
              ...goldGlowStyle
            }}
          >
            {showDetail3 ? "Scroll for Haldi Ceremony" : "Revealing Sangeet Details..."}
          </span>
          <ChevronDown className="w-4 h-4 text-[#F5D77F]" />
        </div>

        {/* Minimal 3-dot progress indicator */}
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((dotIndex) => {
            const isFilled = 
              (dotIndex === 0 && showDetail1) ||
              (dotIndex === 1 && showDetail2) ||
              (dotIndex === 2 && showDetail3);
            return (
              <span
                key={dotIndex}
                className={`block rounded-full transition-all duration-300 ${
                  isFilled 
                    ? 'w-2 h-2 bg-[#F5D77F]' 
                    : 'w-1.5 h-1.5 bg-[#F5D77F]/30'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SangeetCeremonyCard;

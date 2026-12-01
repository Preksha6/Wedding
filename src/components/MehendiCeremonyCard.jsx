import React, { useState, useEffect, useRef } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';

export const MehendiCeremonyCard = ({ ceremony, index = 0 }) => {
  const sectionRef = useRef(null);
  const [revealedStep, setRevealedStep] = useState(0);

  // Normal timed transition that reveals one detail at a time when in view
  useEffect(() => {
    let t1, t2;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Reveal Detail 1 immediately
          setRevealedStep((prev) => Math.max(prev, 1));
          // Reveal Detail 2 after 500ms
          t1 = setTimeout(() => {
            setRevealedStep((prev) => Math.max(prev, 2));
          }, 500);
          // Reveal Detail 3 after 1000ms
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
  const calendarUrl = ceremony?.calendarUrl || "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sakshi+%26+Amol+-+Mehendi+Ceremony&dates=20270218T170000/20270218T220000&details=Mehendi+Ceremony+of+Sakshi+Maheshwari+%26+Amol+Agarwal&location=Sri+Agarwal+Dharamshala,+Jharia";

  // Clean luminous halo for dark text legibility directly over the full-bleed artwork
  const textShadowStyle = {
    textShadow: '0 1px 2px rgba(255, 255, 255, 1), 0 0 12px rgba(255, 255, 255, 0.98), 0 0 24px rgba(255, 255, 255, 0.92), 0 0 36px rgba(255, 255, 255, 0.85)',
  };

  return (
    <section
      id="mehendi"
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] overflow-hidden flex flex-col items-center justify-between py-6 sm:py-8 px-4 text-center select-none"
    >
      {/* Full-Screen Caricature of Sakshi on Swing */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none bg-[#FAF7F0]">
        <picture className="block w-full h-full">
          <source srcSet="/mehendi_wide.webp" type="image/webp" />
          <img
            loading="eager"
            decoding="async"
            fetchPriority="high"
            src="/mehendi_wide.jpg"
            alt="Sakshi Mehendi Ceremony on Floral Swing"
            className="w-full h-full object-cover object-center opacity-80 transition-opacity duration-300"
          />
        </picture>
        {/* Subtle bottom ambient gradient behind scroll prompt */}
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#FAF7F0]/70 via-[#FAF7F0]/20 to-transparent pointer-events-none" />
      </div>

      {/* TOP: Auspicious Invocation (Always visible) */}
      <div className="relative z-20 flex flex-col items-center mt-2 pointer-events-none">
        <span 
          className="font-devanagari text-xs sm:text-sm font-bold tracking-[0.18em]"
          style={{ color: '#1A0407', ...textShadowStyle }}
        >
          ॥ श्री गणेशाय नमः ॥
        </span>
      </div>

      {/* ========================================================================= */}
      {/* 2. DETAILS REVEALING ONE BY ONE WITH NORMAL TIMED TRANSITIONS              */}
      {/* ========================================================================= */}
      <div className="relative z-20 w-full max-w-xl mx-auto flex flex-col items-center justify-center my-auto px-4 pointer-events-auto">
        
        {/* DETAIL 1: Ceremony Name & Auspicious Blessing */}
        <div 
          className="transition-all duration-700 ease-out transform" 
          style={{ 
            opacity: showDetail1 ? 1 : 0, 
            transform: showDetail1 ? 'translateY(0)' : 'translateY(20px)' 
          }}
        >
          <p 
            className="font-devanagari text-lg sm:text-xl md:text-2xl font-extrabold tracking-[0.16em] mb-1"
            style={{ color: '#090103', fontWeight: 800, ...textShadowStyle }}
          >
            ॥ मेहंदी की रात ॥
          </p>
          <h2 
            className="font-cormorant font-bold leading-tight"
            style={{ 
              fontFamily: '"Cormorant Garamond", serif', 
              fontSize: 'clamp(34px, 5.8vw, 48px)',
              fontWeight: 800,
              color: '#090103',
              margin: 0,
              ...textShadowStyle
            }}
          >
            Mehendi Ceremony
          </h2>
          <p 
            className="font-cormorant italic text-center leading-snug"
            style={{ 
              fontFamily: '"Cormorant Garamond", serif', 
              fontSize: 'clamp(19px, 3.4vw, 25px)',
              fontWeight: 800,
              color: '#090103',
              marginTop: '3px',
              marginBottom: '6px',
              ...textShadowStyle
            }}
          >
            “Riverside Breeze, Intricate Henna Swirls & Fragrant Marigolds”
          </p>
        </div>

        {/* DETAIL 2: Date & Muhurat Timing + Calendar Button */}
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
              fontWeight: 800,
              letterSpacing: '0.01em',
              color: '#1A0407',
              ...textShadowStyle
            }}
          >
            Thursday, 18 February 2027 • 05:00 PM Onwards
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
              fontWeight: 700,
              color: '#1A0407',
              textDecoration: 'none',
              border: '1.5px solid #1A0407',
              borderRadius: '999px',
              padding: '0.28em 0.95em',
              lineHeight: '1',
              marginTop: '6px',
              backgroundColor: 'rgba(255, 255, 255, 0.88)',
              backdropFilter: 'blur(4px)',
              transition: 'all 0.2s ease',
            }}
            className="hover:bg-white hover:shadow-sm"
          >
            <span>Add to Calendar</span>
            <Calendar className="w-3 h-3" />
          </a>
        </div>

        {/* DETAIL 3: Riverside Venue + Location Button */}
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
              color: '#090103',
              ...textShadowStyle
            }}
          >
            { "Hukum Chand Jute Mill Hazinagar, Riverside Quaters, Naihati, West Bengal 743135"}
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
              fontWeight: 700,
              color: '#1A0407',
              textDecoration: 'none',
              border: '1.5px solid #1A0407',
              borderRadius: '999px',
              padding: '0.24em 0.85em',
              lineHeight: '1',
              marginTop: '4px',
              backgroundColor: 'rgba(255, 255, 255, 0.88)',
              backdropFilter: 'blur(4px)',
              transition: 'all 0.2s ease',
            }}
            className="hover:bg-white hover:shadow-sm"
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
              color: '#1A0407',
              fontWeight: 700,
              ...textShadowStyle
            }}
          >
            {showDetail3 ? "Scroll for Mayera Ceremony" : "Revealing Mehendi Details..."}
          </span>
          <ChevronDown className="w-4 h-4 text-[#1A0407]" />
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
                    ? 'w-2 h-2 bg-[#1A0407]' 
                    : 'w-1.5 h-1.5 bg-[#1A0407]/30'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MehendiCeremonyCard;

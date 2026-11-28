import React, { useState, useEffect, useRef } from 'react';
import { Calendar, ChevronDown, Music } from 'lucide-react';
import { PartySparkles } from './PartySparkles';

export const SangeetCeremonyCard = ({ ceremony, index = 3 }) => {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

    // Optimized 60fps RAF scroll tracking with off-screen boundary bypass
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const container = containerRef.current;
          if (container) {
            const rect = container.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.bottom >= -50 && rect.top <= windowHeight + 50) {
              const totalScrollable = rect.height - windowHeight;
              if (totalScrollable > 0) {
                const currentScroll = -rect.top;
                const progress = Math.max(0, Math.min(1, currentScroll / totalScrollable));
                setScrollProgress(progress);
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Flags indicating whether each detail should be visible based on scroll progress
  // As the user scrolls, each detail appears one after another until all details are shown
  const showDetail1 = scrollProgress >= 0.04; // Ceremony title & tagline
  const showDetail2 = scrollProgress >= 0.35; // Date & Timing + Calendar button
  const showDetail3 = scrollProgress >= 0.68; // Venue + Location button

  const googleMapsUrl = ceremony?.googleMapsUrl || "https://www.google.com/maps/search/?api=1&query=Sri+Agarwal+Dharamshala+Jharia";
  const calendarUrl = ceremony?.calendarUrl || "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sakshi+%26+Amol+-+Royal+Sangeet+Night&dates=20270219T193000/20270220T003000&details=Royal+Sangeet+Night+of+Sakshi+Maheshwari+%26+Amol+Agarwal&location=Sri+Agarwal+Dharamshala,+Jharia";

  // Clean luminous text shadow for crisp legibility over the glamorous night ballroom floor
  const textShadowStyle = {
    textShadow: '0 2px 8px rgba(0, 0, 0, 0.95), 0 0 20px rgba(0, 0, 0, 0.85), 0 0 32px rgba(245, 215, 127, 0.35)',
  };

  const goldGlowStyle = {
    textShadow: '0 2px 10px rgba(0, 0, 0, 0.9), 0 0 20px rgba(245, 215, 127, 0.6), 0 0 40px rgba(245, 215, 127, 0.3)',
  };

  return (
    <section
      id="sangeet"
      ref={containerRef}
      className="relative w-full select-none"
      style={{ height: '160vh' }}
    >
      {/* ========================================================================= */}
      {/* 1. STUCK / PINNED VIEWPORT (Stays locked on screen for the entire 160vh)   */}
      {/* ========================================================================= */}
      <div 
        className="sticky top-0 w-full h-[100dvh] overflow-hidden flex flex-col items-center justify-between py-6 sm:py-8 px-4 text-center select-none bg-[#0B0814]"
        style={{ position: 'sticky', top: 0, height: '100dvh' }}
      >
        {/* Full-Screen Stuck Caricature of Sakshi & Amol Dancing on Sangeet Night */}
        <div className="absolute inset-0 w-full h-full pointer-events-none select-none">
          <img
            loading="lazy"
            decoding="async"
            src="/sangeet_wide.jpg"
            alt="Sakshi & Amol Royal Sangeet Night"
            className="w-full h-full object-cover object-center opacity-85 transition-opacity duration-300"
          />

          {/* Party Sparkles: Twinkling disco stars, 3D golden confetti, music notes & bokeh */}
          <PartySparkles />

          {/* Subtle warm ambient gradient behind lower text area for effortless reading */}
          <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-[#0B0814]/90 via-[#0B0814]/45 to-transparent pointer-events-none" />
        </div>

        {/* TOP: Auspicious Invocation (Always visible with golden celebration glow) */}
        <div className="relative z-20 flex flex-col items-center mt-2 pointer-events-none">
          <span 
            className="font-devanagari text-xs sm:text-sm font-bold tracking-[0.18em]"
            style={{ color: '#F5D77F', ...goldGlowStyle }}
          >
            ॥ श्री गणेशाय नमः ॥
          </span>
        </div>

        {/* ========================================================================= */}
        {/* 2. CUMULATIVE DETAILS REVEALING WITH EVERY SCROLL                          */}
        {/*    With every scroll, one detail appears until all details are shown!     */}
        {/*    Glamorous Royal Ballroom Typography directly on the dancing scene      */}
        {/* ========================================================================= */}
        <div className="relative z-20 w-full max-w-xl mx-auto flex flex-col items-center justify-center my-auto px-4 pointer-events-auto">
          
          {/* DETAIL 1: Ceremony Name & Celebration Blessing */}
          <div className="transition-all duration-700 ease-out transform" style={{ opacity: showDetail1 ? 1 : 0, transform: showDetail1 ? 'translateY(0)' : 'translateY(20px)' }}>
            <p 
              className="font-devanagari text-sm sm:text-base font-bold tracking-[0.16em] mb-0.5"
              style={{ color: '#F5D77F', ...goldGlowStyle }}
            >
              ॥ संगीत संध्या ॥
            </p>
            <h2 
              className="font-cormorant font-bold leading-tight"
              style={{ 
                fontFamily: '"Cormorant Garamond", serif', 
                fontSize: 'clamp(32px, 5.5vw, 44px)',
                fontWeight: 700,
                color: '#FFFDF7',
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
                fontSize: 'clamp(15px, 2.8vw, 19px)',
                color: '#E9D5FF',
                marginTop: '1px',
                marginBottom: '4px',
                ...textShadowStyle
              }}
            >
              “Starlight Glitz, Dhol Beats & Non-stop Dance”
            </p>
          </div>

          {/* DETAIL 2: Date & Timing + Calendar Button */}
          {showDetail1 && (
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
          )}

          {/* DETAIL 3: Venue + Location Button */}
          {showDetail2 && (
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
                  fontSize: 'clamp(16px, 3vw, 21px)',
                  fontWeight: 700,
                  color: '#FFFDF7',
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
          )}

        </div>

        {/* ========================================================================= */}
        {/* 3. BOTTOM: SCROLL PROGRESS INDICATOR & PROMPTS                            */}
        {/* ========================================================================= */}
        <div className="relative z-20 flex flex-col items-center gap-1.5 mb-2 pointer-events-none select-none">
          {!showDetail3 ? (
            <div className="flex items-center gap-1.5 opacity-90 animate-bounce">
              <span 
                style={{ 
                  fontFamily: '"Cormorant Garamond", serif', 
                  fontSize: '12.5px', 
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#F5D77F',
                  fontWeight: 600,
                  ...goldGlowStyle
                }}
              >
                {!showDetail1
                  ? "Scroll to reveal Sangeet details"
                  : !showDetail2
                  ? "Scroll to reveal dance & timings"
                  : "Scroll to reveal ballroom venue"}
              </span>
              <ChevronDown className="w-4 h-4 text-[#F5D77F]" />
            </div>
          ) : (
            <div className="flex items-center gap-1.5 opacity-90 animate-bounce">
              <span 
                style={{ 
                  fontFamily: '"Cormorant Garamond", serif', 
                  fontSize: '12.5px', 
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#F5D77F',
                  fontWeight: 600,
                  ...goldGlowStyle
                }}
              >
                Scroll for Haldi Ceremony
              </span>
              <ChevronDown className="w-4 h-4 text-[#F5D77F]" />
            </div>
          )}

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

      </div>
    </section>
  );
};

export default SangeetCeremonyCard;

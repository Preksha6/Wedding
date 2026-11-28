import React, { useState, useEffect, useRef } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';

export const WeddingCeremonyCard = ({ ceremony, index = 6 }) => {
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
  const calendarUrl = ceremony?.calendarUrl || "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sakshi+%26+Amol+-+Shaadi+%26+Saat+Phere&dates=20270220T193000/20270221T020000&details=Auspicious+Wedding+and+Saat+Phere+of+Sakshi+Maheshwari+%26+Amol+Agarwal&location=Sri+Agarwal+Dharamshala,+Jharia";

  // Clean shadow style for crisp text legibility directly over the royal mandap courtyard
  const textShadowStyle = {
    textShadow: '0 1px 2px rgba(255, 255, 255, 0.95), 0 0 10px rgba(255, 255, 255, 0.9), 0 0 20px rgba(255, 255, 255, 0.8)',
  };

  return (
    <section
      id="wedding"
      ref={containerRef}
      className="relative w-full select-none"
      style={{ height: '160vh' }}
    >
      {/* ========================================================================= */}
      {/* 1. STUCK / PINNED VIEWPORT (Stays locked on screen for the entire 160vh)   */}
      {/* ========================================================================= */}
      <div 
        className="sticky top-0 w-full h-[100dvh] overflow-hidden flex flex-col items-center justify-between py-6 sm:py-8 px-4 text-center select-none"
        style={{ position: 'sticky', top: 0, height: '100dvh' }}
      >
        {/* Full-Screen Stuck Caricature of Sakshi & Amol Saat Phere Wedding (Clean, Zero Watermarks, 20% Transparency) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none select-none bg-[#FAF7F0]">
          <img
            loading="lazy"
            decoding="async"
            src="/wedding_wide.jpg"
            alt="Sakshi & Amol Auspicious Wedding Saat Phere"
            className="w-full h-full object-cover object-center opacity-80 transition-opacity duration-300"
          />
          {/* Subtle warm ambient gradient behind lower text area for effortless reading */}
          <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-[#FAF7F0]/80 via-[#FAF7F0]/40 to-transparent pointer-events-none" />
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
        {/* 2. CUMULATIVE DETAILS REVEALING WITH EVERY SCROLL                          */}
        {/*    With every scroll, one detail appears until all details are shown!     */}
        {/*    Clean, Pure Ivory Garden Typography directly on the scene (NO BLUR BOX) */}
        {/* ========================================================================= */}
        <div className="relative z-20 w-full max-w-xl mx-auto flex flex-col items-center justify-center my-auto px-4 pointer-events-auto">
          
          {/* DETAIL 1: Ceremony Name & Auspicious Blessing */}
          <div className="transition-all duration-700 ease-out transform" style={{ opacity: showDetail1 ? 1 : 0, transform: showDetail1 ? 'translateY(0)' : 'translateY(20px)' }}>
            <p 
              className="font-devanagari text-sm sm:text-base font-bold tracking-[0.16em] mb-0.5"
              style={{ color: '#1A0407', ...textShadowStyle }}
            >
              ॥ शुभ विवाह एवं पाणिग्रहण ॥
            </p>
            <h2 
              className="font-cormorant font-bold leading-tight"
              style={{ 
                fontFamily: '"Cormorant Garamond", serif', 
                fontSize: 'clamp(32px, 5.5vw, 44px)',
                fontWeight: 800,
                color: '#1A0407',
                margin: 0,
                ...textShadowStyle
              }}
            >
              Shaadi & Saat Phere
            </h2>
            <p 
              className="font-cormorant italic text-center leading-snug"
              style={{ 
                fontFamily: '"Cormorant Garamond", serif', 
                fontSize: 'clamp(15px, 2.8vw, 19px)',
                fontWeight: 700,
                color: '#1A0407',
                marginTop: '1px',
                marginBottom: '4px',
                ...textShadowStyle
              }}
            >
              “Seven Sacred Vows Around The Holy Agni”
            </p>
          </div>

          {/* DETAIL 2: Date & Sacred Muhurat + Calendar Button */}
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
                  fontWeight: 800,
                  letterSpacing: '0.01em',
                  color: '#1A0407',
                  ...textShadowStyle
                }}
              >
                Saturday, 20 February 2027
              </p>
              <p 
                className="font-cormorant italic text-center leading-tight mt-1"
                style={{ 
                  fontFamily: '"Cormorant Garamond", serif', 
                  fontSize: 'clamp(17px, 3.2vw, 22px)',
                  fontWeight: 700,
                  letterSpacing: '0.01em',
                  color: '#1A0407',
                  ...textShadowStyle
                }}
              >
                07:30 PM Jaimala • 10:15 PM Auspicious Pheras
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
                  fontWeight: 800,
                  color: '#1A0407',
                  ...textShadowStyle
                }}
              >
                {ceremony?.venue || "Sri Agarwal Dharamshala, Jharia"}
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
          )}

        </div>

        {/* ========================================================================= */}
        {/* 3. BOTTOM: SCROLL PROGRESS INDICATOR & PROMPTS                            */}
        {/* ========================================================================= */}
        <div className="relative z-20 flex flex-col items-center gap-1.5 mb-2 pointer-events-none select-none">
          {!showDetail3 ? (
            <div className="flex items-center gap-1.5 opacity-85 animate-bounce">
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
                {!showDetail1
                  ? "Scroll to reveal Wedding details"
                  : !showDetail2
                  ? "Scroll to reveal sacred muhurat"
                  : "Scroll to reveal mandap venue"}
              </span>
              <ChevronDown className="w-4 h-4 text-[#1A0407]" />
            </div>
          ) : (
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
                Scroll for Our Story & RSVP
              </span>
              <ChevronDown className="w-4 h-4 text-[#1A0407]" />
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
                      ? 'w-2 h-2 bg-[#1A0407]' 
                      : 'w-1.5 h-1.5 bg-[#1A0407]/30'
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

export default WeddingCeremonyCard;

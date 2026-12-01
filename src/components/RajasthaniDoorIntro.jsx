import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GaneshaIcon } from './Motifs';
import { weddingAudio } from '../lib/audio';
import { WEDDING_DATA } from '../data/weddingData';
import { ChevronDown, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const RajasthaniDoorIntro = ({ isOpen: controlledIsOpen, onDoorOpened }) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  const { couple } = WEDDING_DATA;

  const handleDoorClick = () => {
    if (isOpen) return;
    setInternalIsOpen(true);
    onDoorOpened?.(true);

    // 1. Play celebratory "Saathiya - Mangalyam" background score upon user interaction
    weddingAudio.play().catch(() => {});

    // 2. Burst celebratory petals across the screen
    try {
      confetti({
        particleCount: 75,
        spread: 90,
        origin: { y: 0.55 },
        colors: ['#4D4F2F', '#C6A15B', '#D4AF37', '#FFF4E5', '#F59E0B', '#E9B8AD'],
      });
    } catch (e) {}
  };

  const handleReclose = () => {
    setInternalIsOpen(false);
    onDoorOpened?.(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section 
      className="relative w-full h-[100dvh] min-h-[100dvh] bg-[#FAF7F0] flex items-center justify-center overflow-hidden select-none door-perspective"
      style={{ perspective: '1600px' }}
    >
      
      {/* ========================================================================= */}
      {/* 1. FULL-SCREEN AMBIENT PALACE BACKDROP                                    */}
      {/*    Ensures the palace imagery seamlessly covers 100% of the screen        */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none">
        <picture className="block w-full h-full">
          <source srcSet="/intro_wide.webp" type="image/webp" />
          <img
            src="/intro_wide.jpg"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover blur-2xl scale-110 opacity-50 brightness-95"
          />
        </picture>
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#FAF7F0]/40 to-[#FAF7F0]/80" />
        <div className="absolute inset-0 bg-jaali opacity-20" />
      </div>


      {/* ========================================================================= */}
      {/* 2. REVEALED INVITATION CARD (Exact Ivory Garden Typography & Styling)     */}
      {/* ========================================================================= */}
      <div 
        className={`absolute inset-0 z-10 w-full h-full bg-[#e9cb85] flex flex-col items-center justify-between overflow-y-auto px-4 py-4 sm:py-6 transition-opacity duration-1000 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ color: '#4D4F2F' }}
      >
        {/* Subtle royal jaali pattern & warm vignette */}
        <div className="absolute inset-0 bg-jaali opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#FFFBF2]/50 to-[#EFEAD9]/60 pointer-events-none" />

        {/* TOP: Auspicious Ganesha Symbol that Transitions to Top */}
        <motion.div
          initial={{ y: 35, scale: 0.7, opacity: 0 }}
          animate={{
            y: isOpen ? 0 : 35,
            scale: isOpen ? 1 : 0.7,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
          className="relative z-20 flex flex-col items-center mt-1"
        >
          <div className="p-1.5 sm:p-2 rounded-full bg-gradient-to-b from-[#FFF5D6] to-[#F5E3C8] border border-[#C6A15B]/60 shadow-sm">
            <GaneshaIcon className="w-10 h-10 sm:w-12 sm:h-12" />
          </div>

          <h2 
            className="font-devanagari text-sm sm:text-lg font-bold tracking-[0.16em] mt-1" 
            style={{ color: '#4D4F2F' }}
          >
            ॥ श्री गणेशाय नमः ॥
          </h2>
        </motion.div>

        {/* CENTER: FORMAL CORDIAL INVITATION (Exact Ivory Garden Typography) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{
            opacity: isOpen ? 1 : 0,
            y: isOpen ? 0 : 25,
          }}
          transition={{ duration: 0.95, delay: 0.45, ease: 'easeOut' }}
          className="relative z-20 my-auto py-1 w-full max-w-[500px] flex flex-col items-center text-center"
          style={{ color: '#4D4F2F' }}
        >
          {/* "Dear Guest" / Greeting */}
          <p 
            className="font-cormorant italic text-center leading-snug" 
            style={{ 
              fontFamily: '"Cormorant Garamond", serif', 
              fontSize: 'clamp(19px, 3.4vw, 25px)', 
              color: '#4D4F2F',
              marginBottom: '2px' 
            }}
          >
            Dear Guest
          </p>

          {/* "You are cordially invited to" */}
          <p 
            className="font-cormorant italic text-center leading-snug" 
            style={{ 
              fontFamily: '"Cormorant Garamond", serif', 
              fontSize: 'clamp(14px, 2.6vw, 18px)', 
              color: '#4D4F2F',
              marginBottom: '2px' 
            }}
          >
            You are cordially invited to
          </p>

          {/* "Wedding Ceremony" */}
          <p 
            className="font-cormorant font-bold text-center leading-snug" 
            style={{ 
              fontFamily: '"Cormorant Garamond", serif', 
              fontSize: 'clamp(17px, 3.2vw, 22px)', 
              fontWeight: 700,
              color: '#4D4F2F',
              marginBottom: '2px' 
            }}
          >
            Wedding Ceremony
          </p>

          {/* "of" */}
          <p 
            className="font-cormorant italic text-center leading-tight" 
            style={{ 
              fontFamily: '"Cormorant Garamond", serif', 
              fontSize: 'clamp(13px, 2.2vw, 15px)', 
              color: '#4D4F2F',
              marginBottom: '4px' 
            }}
          >
            of
          </p>

          {/* BRIDE: "Sakshi" in Dancing Script */}
          <div className="w-full text-center">
            <h1 
              className="font-dancing text-center leading-tight"
              style={{ 
                fontFamily: '"Dancing Script", cursive', 
                fontSize: 'clamp(34px, 6.5vw, 44px)', 
                fontWeight: 400,
                color: '#4D4F2F',
                marginBottom: '1px' 
              }}
            >
              Sakshi
            </h1>

            {/* Bride's Parent Line */}
            <p 
              className="font-cormorant text-center leading-snug"
              style={{ 
                fontFamily: '"Cormorant Garamond", serif', 
                fontSize: 'clamp(13px, 2.5vw, 17px)', 
                fontWeight: 400,
                color: '#4D4F2F',
                marginBottom: '2px' 
              }}
            >              
              Grand Daughter of  Smt. Gita Maheshwari & Lt. Laxmi Chand Maheshwari <br/>
              Daughter of Smt. Babita Maheshwari & Shri Rajiv Kumar Maheshwari
            </p>
          </div>

          {/* Script Ampersand: "&" in Dancing Script */}
          <div className="text-center my-0">
            <span 
              className="font-dancing text-center leading-none"
              style={{ 
                fontFamily: '"Dancing Script", cursive', 
                fontSize: 'clamp(24px, 4.5vw, 32px)', 
                color: '#4D4F2F',
                display: 'inline-block' 
              }}
            >
              &
            </span>
          </div>

          {/* GROOM: "Amol" in Dancing Script */}
          <div className="w-full text-center">
            <h1 
              className="font-dancing text-center leading-tight"
              style={{ 
                fontFamily: '"Dancing Script", cursive', 
                fontSize: 'clamp(34px, 6.5vw, 44px)', 
                fontWeight: 400,
                color: '#4D4F2F',
                marginBottom: '1px' 
              }}
            >
              Amol
            </h1>

            {/* Groom's Parent Line */}
            <p 
              className="font-cormorant text-center leading-snug"
              style={{ 
                fontFamily: '"Cormorant Garamond", serif', 
                fontSize: 'clamp(13px, 2.5vw, 17px)', 
                fontWeight: 400,
                color: '#4D4F2F',
                marginBottom: '6px' 
              }}
            >
              Grandson of Lt. Bhagirathi Devi & Lt. Puranmal Agarwal
            <br />Son of Smt. Rupa Agarwal & Shri Pawan Agarwal
            </p>
          </div>

          {/* DATE & VENUE: Cormorant Garamond Bold */}
          <div className="w-full text-center my-0.5">
            <p 
              className="font-cormorant font-bold text-center leading-snug"
              style={{ 
                fontFamily: '"Cormorant Garamond", serif', 
                fontSize: 'clamp(15px, 3vw, 20px)', 
                fontWeight: 700,
                color: '#4D4F2F',
                margin: 0 
              }}
            >
              18-20 February 2027
            </p>
            
            <p 
              className="font-cormorant font-bold text-center leading-snug"
              style={{ 
                fontFamily: '"Cormorant Garamond", serif', 
                fontSize: 'clamp(15px, 3vw, 20px)', 
                fontWeight: 700,
                color: '#4D4F2F',
                marginTop: '1px',
                marginBottom: '6px' 
              }}
            >
              {couple.venue.name}
            </p>
          </div>

          {/* EXACT LOCATION PILL BUTTON FROM IVORY GARDEN */}
          <a
            href={couple.venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4em',
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(13.5px, 2.5vw, 16.5px)',
              color: '#4D4F2F',
              textDecoration: 'none',
              border: '1.5px solid #4D4F2F',
              borderRadius: '999px',
              padding: '0.3em 0.9em',
              lineHeight: '1',
              marginTop: '2px',
              transition: 'all 0.2s ease',
            }}
            className="hover:bg-[#4D4F2F]/10 hover:shadow-sm"
          >
            <span>Location</span>
            <svg width="0.46em" height="0.46em" viewBox="5 6 13 13" fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}>
              <path d="M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z"></path>
            </svg>
          </a>
        </motion.div>

        {/* BOTTOM: Scroll Indicator & Replay Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{
            opacity: isOpen ? 1 : 0,
            y: isOpen ? 0 : 15,
          }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="relative z-20 flex flex-col items-center mt-auto pb-1 gap-2 select-none"
        >
          {/* Scroll Down Prompt (Smooth scroll into countdown and ceremonies) */}
          <div
            onClick={() => {
              const nextSection = document.getElementById('countdown') || document.getElementById('ceremonies');
              if (nextSection) nextSection.scrollIntoView({ behavior: 'smooth' });
            }}
            style={{
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2px',
            }}
            className="hover:scale-105 transition-transform group"
          >
            <span
              style={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: '13px',
                letterSpacing: '0.2em',
                color: '#4D4F2F',
                textTransform: 'uppercase',
                fontWeight: 600,
              }}
              className="opacity-85 group-hover:opacity-100 transition-opacity"
            >
              Scroll to Explore Celebrations
            </span>
            <ChevronDown className="w-4 h-4 text-[#4D4F2F] animate-bounce" />
          </div>

          {/* Re-close Doors Option */}
          <button
            onClick={handleReclose}
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: '11.5px',
              color: '#8A7750',
            }}
            className="hover:text-[#4D4F2F] transition-all flex items-center gap-1 opacity-70 hover:opacity-100 cursor-pointer"
          >
          </button>
        </motion.div>
      </div>


      {/* ========================================================================= */}
      {/* 3. THE FULL-SCREEN PALACE ENTRANCE & DOORS                                */}
      {/*    The palace image fits and covers the whole screen, perfectly visible   */}
      {/*    Clicking ANYWHERE on the palace opens the doors into cordial invite    */}
      {/* ========================================================================= */}
      <div
        onClick={handleDoorClick}
        onTouchEnd={() => {
          if (!isOpen) handleDoorClick();
        }}
        className={`absolute inset-0 z-30 w-full h-full flex overflow-hidden transition-all duration-700 ${
          isOpen ? 'pointer-events-none' : 'pointer-events-auto cursor-pointer'
        }`}
        title="Click anywhere on the palace to enter our celebration"
      >
        {/* Inner Warm Light Flare Emerging As Doors Part */}
        <motion.div
          animate={{
            opacity: isOpen ? [0, 0.9, 0] : 0,
            scale: isOpen ? [0.5, 2.5, 3.5] : 0.5,
          }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="absolute inset-0 m-auto w-64 h-64 rounded-full bg-gradient-radial from-[#FFF5D6] via-[#F5D77F]/75 to-transparent blur-3xl z-40 pointer-events-none"
        />

        {/* LEFT DOOR HALF (Full-Screen Ratio, 3D Inward Swing) */}
        <motion.div
          animate={{
            rotateY: isOpen ? -86 : 0,
            x: isOpen ? -20 : 0,
            opacity: isOpen ? 0 : 1,
          }}
          transition={{
            duration: 1.6,
            ease: [0.65, 0, 0.35, 1],
          }}
          style={{
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
          }}
          className="relative w-1/2 h-full overflow-hidden bg-[#2D160B] select-none"
        >
          {/* Left 50% of Full-Screen Widescreen Palace Image */}
          <picture>
            <source srcSet="/intro_wide.webp" type="image/webp" />
            <img
              src="/intro_wide.jpg"
              alt="Rajasthani Palace Entrance - Left"
              fetchPriority="high"
              decoding="async"
              className="absolute top-0 left-0 h-full w-[200%] max-w-none object-cover pointer-events-none select-none"
              style={{ objectPosition: 'center center' }}
            />
          </picture>
          {/* Realistic 3D Inward Shadow Depth */}
          <motion.div
            animate={{ opacity: isOpen ? 0.8 : 0 }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-black/25 to-black/85 pointer-events-none"
          />
        </motion.div>

        {/* RIGHT DOOR HALF (Full-Screen Ratio, 3D Inward Swing) */}
        <motion.div
          animate={{
            rotateY: isOpen ? 86 : 0,
            x: isOpen ? 20 : 0,
            opacity: isOpen ? 0 : 1,
          }}
          transition={{
            duration: 1.6,
            ease: [0.65, 0, 0.35, 1],
          }}
          style={{
            transformOrigin: 'right center',
            transformStyle: 'preserve-3d',
          }}
          className="relative w-1/2 h-full overflow-hidden bg-[#2D160B] select-none"
        >
          {/* Right 50% of Full-Screen Widescreen Palace Image */}
          <picture>
            <source srcSet="/intro_wide.webp" type="image/webp" />
            <img
              src="/intro_wide.jpg"
              alt="Rajasthani Palace Entrance - Right"
              fetchPriority="high"
              decoding="async"
              className="absolute top-0 right-0 h-full w-[200%] max-w-none object-cover pointer-events-none select-none"
              style={{ objectPosition: 'center center' }}
            />
          </picture>
          {/* Realistic 3D Inward Shadow Depth */}
          <motion.div
            animate={{ opacity: isOpen ? 0.8 : 0 }}
            className="absolute inset-0 bg-gradient-to-l from-transparent via-black/25 to-black/85 pointer-events-none"
          />
        </motion.div>
      </div>

    </section>
  );
};

export default RajasthaniDoorIntro;

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RajasthaniDoorIntro } from './components/RajasthaniDoorIntro';
import { CountdownTimer } from './components/CountdownTimer';
import { Ceremonies } from './components/Ceremonies';
import { OurStory } from './components/OurStory';
import { VenueSection } from './components/VenueSection';
import { RSVPSection } from './components/RSVPSection';
import { MusicPlayer } from './components/MusicPlayer';
import { FloatingPetals } from './components/FloatingPetals';
import { AdminDashboard } from './components/AdminDashboard';

export function App() {
  const [isDoorOpen, setIsDoorOpen] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);

  // Allow direct access via URL hash (#admin) or query parameter (?admin=true)
  useEffect(() => {
    const checkAdminUrl = () => {
      const hash = window.location.hash.toLowerCase();
      const params = new URLSearchParams(window.location.search);
      if (hash === '#admin' || params.get('admin') === 'true') {
        setShowAdmin(true);
      }
    };
    checkAdminUrl();
    window.addEventListener('hashchange', checkAdminUrl);
    return () => window.removeEventListener('hashchange', checkAdminUrl);
  }, []);

  // Lock document scrolling when the palace doors are closed so guests cannot scroll past the palace
  useEffect(() => {
    if (!isDoorOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    };
  }, [isDoorOpen]);

  // Preload all ceremony images in the background so they appear instantly when guests scroll
  useEffect(() => {
    const imagesToPreload = [
      '/mehendi_wide.webp',
      '/mehendi_wide.jpg',
      '/mayera_wide.webp',
      '/mayera_wide.jpg',
      '/tilak_wide.webp',
      '/tilak_wide.jpg',
      '/sangeet_wide.webp',
      '/sangeet_wide.jpg',
      '/haldi_wide.webp',
      '/haldi_wide.jpg',
      '/baraat_wide.webp',
      '/baraat_wide.jpg',
      '/wedding_wide.webp',
      '/wedding_wide.jpg',
      '/couple_journey_framed.webp',
      '/couple_journey_framed.jpg'
    ];

    const preload = () => {
      imagesToPreload.forEach((src) => {
        const img = new Image();
        img.src = src;
      });
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      window.requestIdleCallback(preload);
    } else {
      setTimeout(preload, 800);
    }
  }, []);

  // Replay door opening experience: scroll back to top and close doors
  const handleReopenDoor = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setIsDoorOpen(false);
    }, 450);
  };

  return (
    <div 
      className={`relative w-full bg-[#FAF7F0] text-[#2E1119] selection:bg-[#C6A15B]/30 selection:text-[#741C27] ${
        isDoorOpen 
          ? 'min-h-screen' 
          : 'h-[100dvh] max-h-[100dvh] overflow-hidden'
      }`}
    >
      {/* Ambient floating flower petals */}
      <FloatingPetals density={isDoorOpen ? 18 : 8} />

      {/* Floating Persistent Music Player (Saathiya - Mangalyam) */}
      <MusicPlayer />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION: Royal Rajasthani Palace Entrance & Formal Invitation    */}
      {/*    The formal invite opens only after clicking anywhere on the palace     */}
      {/* ========================================================================= */}
      <section id="invitation" className="relative w-full">
        <RajasthaniDoorIntro 
          isOpen={isDoorOpen}
          onDoorOpened={(open) => setIsDoorOpen(open)}
        />
      </section>

      {/* ========================================================================= */}
      {/* UNLOCKED WEDDING CELEBRATIONS & FUNCTIONS                                 */}
      {/* Unlocked and scrollable immediately once the palace doors are opened      */}
      {/* ========================================================================= */}
      {isDoorOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-full"
        >
          {/* 2. WEDDING COUNTDOWN TIMER */}
          <section 
            id="countdown" 
            className="relative py-12 md:py-16 bg-gradient-to-b from-[#FAF7F0] via-[#FFF5E6] to-[#FAF7F0] border-y border-[#C6A15B]/30"
          >
            <CountdownTimer targetDate="2027-02-20T19:30:00+05:30" />
          </section>

          {/* 3. WEDDING CEREMONIES (Mehendi -> Mayera -> Tilak -> Sangeet -> Haldi -> Baraat -> Shaadi) */}
          <div id="ceremonies" className="relative w-full">
            <Ceremonies />
          </div>

          {/* 4. COUPLE'S JOURNEY: Two Families. Two Journeys. One Beautiful Beginning */}
          <div id="story" className="relative w-full">
            <OurStory />
          </div>

          {/* 5. ROYAL VENUE: Sri Agarwal Dharamshala, Jharia */}
          <div id="venue" className="relative w-full">
            <VenueSection />
          </div>

          {/* 6. RSVP & CELEBRATION WISHES */}
          <div id="rsvp" className="relative w-full">
            <RSVPSection onOpenAdmin={() => setShowAdmin(true)} />
          </div>
        </motion.div>
      )}

      {/* Family Admin Dashboard Modal */}
      <AdminDashboard
        isOpen={showAdmin}
        onClose={() => {
          setShowAdmin(false);
          if (window.location.hash.toLowerCase() === '#admin') {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          }
        }}
      />
    </div>
  );
}

export default App;

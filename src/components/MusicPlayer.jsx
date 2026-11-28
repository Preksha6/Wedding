import React, { useState, useEffect } from 'react';
import { weddingAudio } from '../lib/audio';
import { Volume2, VolumeX, Play, Pause, Music, ExternalLink, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Crisp YouTube SVG Icon
const YouTubeIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

export const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  useEffect(() => {
    const unsubscribe = weddingAudio.subscribe((state) => {
      setIsPlaying(state.isPlaying);
      setIsMuted(state.isMuted);
    });
    return () => unsubscribe();
  }, []);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {/* Floating Animated Pill */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="hidden md:flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#741C27]/95 backdrop-blur-md border border-[#C6A15B]/60 shadow-gold-glow text-[#FFF4E5] text-xs font-serif"
            >
              {/* Equalizer animation bars */}
              <div className="flex items-end gap-0.5 h-3">
                {[40, 90, 60, 100, 50].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ height: [`${h * 0.3}%`, `${h}%`, `${h * 0.4}%`] }}
                    transition={{ duration: 0.6 + i * 0.15, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-1 bg-[#F5D77F] rounded-full"
                  />
                ))}
              </div>

              {/* YouTube Track Title */}
              <div className="flex items-center gap-1.5">
                <span className="text-[#FF0000] font-bold flex items-center">
                  <YouTubeIcon className="w-4 h-4 text-red-500" />
                </span>
                <span className="tracking-wider font-medium">Mangalyam (Saathiya)</span>
              </div>

              {/* Watch Video Popup Button */}
              <button
                onClick={() => setShowVideoModal(true)}
                className="ml-1 px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-[10px] text-[#F5D77F] border border-[#C6A15B]/40 transition-colors flex items-center gap-1"
                title="Watch Video Visuals"
              >
                <span>Video</span>
              </button>

              {/* Mute button inside pill */}
              <button
                onClick={() => weddingAudio.toggleMute()}
                className="ml-1 text-[#C6A15B] hover:text-[#FFF4E5] transition-colors p-1"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Play / Pause Circle Button */}
        <div className="relative group">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => weddingAudio.togglePlay()}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            className={`relative flex items-center justify-center w-14 h-14 rounded-full transition-all duration-300 shadow-2xl ${
              isPlaying
                ? 'bg-gradient-to-tr from-[#741C27] to-[#8B1E2B] text-[#FFF4E5] border-2 border-[#C6A15B] shadow-gold-glow'
                : 'bg-[#FFF4E5] text-[#741C27] border-2 border-[#C6A15B] hover:bg-[#FDF0DD]'
            }`}
            aria-label={isPlaying ? "Pause Wedding Music" : "Play Mangalyam Wedding Song"}
          >
            {/* Subtle Outer Pulsing Ring when playing */}
            {isPlaying && (
              <span className="absolute -inset-1 rounded-full border border-[#C6A15B]/60 animate-ping opacity-75" />
            )}

            {isPlaying ? (
              <Pause className="w-6 h-6 text-[#C6A15B]" />
            ) : (
              <div className="flex items-center justify-center">
                <Music className="w-6 h-6 text-[#741C27] animate-pulse" />
              </div>
            )}
          </motion.button>

          {/* Tooltip */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="absolute right-0 bottom-16 px-3 py-1.5 whitespace-nowrap rounded-lg bg-[#4E0F17] text-[#FFF4E5] text-xs font-serif border border-[#C6A15B]/40 shadow-xl pointer-events-none"
              >
                {isPlaying ? "Pause Mangalyam (Saathiya)" : "Play Mangalyam • Saathiya (A.R. Rahman)"}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mini Video Modal if guest wants to watch the visuals */}
      <AnimatePresence>
        {showVideoModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl bg-[#380A10] border-2 border-[#C6A15B] rounded-2xl shadow-2xl p-4 text-[#FFF4E5]"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#C6A15B]/30">
                <div className="flex items-center gap-2">
                  <YouTubeIcon className="w-5 h-5 text-red-500" />
                  <span className="font-serif font-bold text-sm">Saathiya - Mangalyam (A.R. Rahman)</span>
                </div>
                <button
                  onClick={() => setShowVideoModal(false)}
                  className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="aspect-video w-full rounded-xl overflow-hidden my-3 border border-[#C6A15B]/40 shadow-inner">
                <iframe
                  title="Saathiya Mangalyam Wedding Song"
                  src="https://www.youtube.com/embed/0tAp0pfzB6M?autoplay=1&enablejsapi=1&rel=0"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="flex justify-between items-center text-xs font-serif text-[#F4D2CA] pt-1">
                <span>Original Soundtrack: Saathiya • Yash Raj Films</span>
                <a
                  href="https://www.youtube.com/watch?v=0tAp0pfzB6M"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[#F5D77F] hover:underline"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

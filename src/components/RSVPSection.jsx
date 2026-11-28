import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { saveRSVP } from '../lib/rsvpService';
import { weddingAudio } from '../lib/audio';
import { GaneshaIcon, DiyaIcon, MandalaOrnament } from './Motifs';
import { CheckCircle2, Heart, Send, Sparkles, User, Phone, Users, MessageSquareHeart, Play, Pause, Volume2, VolumeX, RotateCcw, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';

export const RSVPSection = ({ onOpenAdmin }) => {
  const { ceremonies } = WEDDING_DATA;
  const videoRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    attending: 'accepted', // 'accepted' | 'declined'
    guestCount: 2,
    ceremonies: ['wedding', 'sangeet', 'baraat'],
    blessings: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [hasUnmutedOnce, setHasUnmutedOnce] = useState(false);

  // Preload celebration video in background so it is completely cached in memory for instant playback
  useEffect(() => {
    const videoPreloader = document.createElement('video');
    videoPreloader.src = '/rsvp_celebration.mp4';
    videoPreloader.preload = 'auto';
    videoPreloader.load();
  }, []);

  // When form is submitted, pause background music and play celebration video
  useEffect(() => {
    if (isSubmitted && videoRef.current) {
      if (weddingAudio && weddingAudio.isPlaying) {
        weddingAudio.pause();
      }

      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsVideoPlaying(true);
          })
          .catch((err) => {
            console.log("Autoplay restricted by browser, playing muted:", err);
            if (videoRef.current) {
              videoRef.current.muted = true;
              setIsVideoMuted(true);
              videoRef.current.play().catch(() => {});
            }
          });
      }
    }
  }, [isSubmitted]);

  const toggleVideoPlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsVideoPlaying(true);
    } else {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    }
  };

  const toggleVideoMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !videoRef.current.muted;
    videoRef.current.muted = nextMuted;
    setIsVideoMuted(nextMuted);
    if (!nextMuted) {
      setHasUnmutedOnce(true);
      if (weddingAudio && weddingAudio.isPlaying) {
        weddingAudio.pause();
      }
    }
  };

  const replayVideo = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    videoRef.current.play();
    setIsVideoPlaying(true);
  };

  const handleCeremonyToggle = (ceremonyId) => {
    setFormData((prev) => {
      const exists = prev.ceremonies.includes(ceremonyId);
      return {
        ...prev,
        ceremonies: exists
          ? prev.ceremonies.filter((id) => id !== ceremonyId)
          : [...prev.ceremonies, ceremonyId],
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.mobile.trim()) {
      setErrorMessage('Please provide your full name and mobile number.');
      return;
    }

    setErrorMessage('');

    // Instant response (< 50ms) for snappy, delightful user experience
    setIsSubmitted(true);
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#F59E0B', '#DC2626', '#C6A15B', '#FFF4E5', '#741C27'],
      });
    } catch (err) {}

    // Sync to Google Sheets & local cache asynchronously in the background
    saveRSVP(formData).catch((err) => {
      console.warn('Background RSVP sync notice:', err);
    });
  };

  return (
    <section
      id="rsvp"
      className="relative min-h-screen py-24 md:py-32 px-4 bg-gradient-to-b from-[#4E0F17] via-[#5C141D] to-[#2E070C] text-[#FFF4E5] overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Background Jaali & Radial Gold Glow */}
      <div className="absolute inset-0 bg-jaali-dark opacity-35 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#C6A15B]/10 blur-3xl pointer-events-none" />

      {/* Decorative Rotating Mandala */}
      <div className="absolute bottom-6 left-6 pointer-events-none opacity-15">
        <MandalaOrnament className="w-80 h-80" />
      </div>

      <div className="relative z-10 w-full max-w-3xl mx-auto">
        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-6"
        >
          <div className="flex justify-center mb-3">
            <div className="p-2.5 rounded-full bg-[#C6A15B]/20 border border-[#C6A15B]/50 shadow-gold-glow">
              <GaneshaIcon className="w-12 h-12 md:w-16 md:h-16" />
            </div>
          </div>

          <span className="text-xs font-serif uppercase tracking-widest text-[#F5D77F] font-bold">
            सादर निमंत्रण • RSVP
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-[#FFFDF9] tracking-tight mt-2">
            We Would Love to Celebrate With You!
          </h2>

          {/* RSVP DEADLINE HIGHLIGHT BADGE */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C6A15B]/20 border border-[#C6A15B]/60 text-xs sm:text-sm font-serif text-[#F5D77F] my-3 shadow-gold-glow">
            <Calendar className="w-4 h-4 text-[#F5D77F]" />
            <span className="font-semibold tracking-wider uppercase">Kindly RSVP by 10th January 2027</span>
          </div>

          <p className="text-xs md:text-sm font-serif text-[#F4D2CA] mt-1 max-w-xl mx-auto leading-relaxed">
            Your presence and blessings will make our celebrations even more special. Please let us know if you will be joining us by <span className="text-[#F5D77F] font-bold underline decoration-[#C6A15B]/60 underline-offset-4">10th January 2027</span>.
          </p>
          <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-[#C6A15B] to-transparent mx-auto mt-4" />
        </motion.div>

        {/* WITH REGARDS - GITA MAHESHWARI AND FAMILY (DANCING TYPOGRAPHY) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 py-5 px-6 rounded-2xl bg-[#380A10]/70 border border-[#C6A15B]/40 shadow-xl backdrop-blur-sm max-w-xl mx-auto"
        >
          <p className="font-dancing text-2xl sm:text-3xl text-[#F5D77F] tracking-wide">
            Warm regards,
          </p>
          <h3 className="font-dancing text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFFDF9] tracking-wider mt-1 drop-shadow-[0_2px_12px_rgba(198,161,91,0.5)]">
            Gita Maheshwari & Family
          </h3>
          <div className="flex items-center justify-center gap-3 mt-3">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/70 to-transparent" />
            <DiyaIcon className="w-4 h-4 text-[#F5D77F]" />
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/70 to-transparent" />
          </div>
        </motion.div>

        {/* RSVP FORM CONTAINER / CONFIRMATION MODAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative p-6 sm:p-10 md:p-12 rounded-3xl bg-gradient-to-b from-[#380A10]/95 to-[#240509]/95 border-2 border-[#C6A15B] shadow-2xl backdrop-blur-md ornate-border"
        >
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {errorMessage && (
                  <div className="p-3 rounded-xl bg-red-900/60 border border-red-500/50 text-red-200 text-xs font-serif text-center">
                    {errorMessage}
                  </div>
                )}

                {/* ATTENDANCE TOGGLE (Joyfully Accept / Regretfully Decline) */}
                <div>
                  <label className="block text-xs font-serif uppercase tracking-widest text-[#F5D77F] font-bold mb-2">
                    Will you attend? *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, attending: 'accepted' }))}
                      className={`p-3.5 rounded-xl border-2 font-serif text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                        formData.attending === 'accepted'
                          ? 'bg-gradient-to-r from-[#C6A15B] to-[#9E7A36] text-[#2E0B11] border-[#FFF1B8] shadow-gold-glow'
                          : 'bg-black/30 text-[#FFF4E5]/80 border-[#C6A15B]/30 hover:border-[#C6A15B]'
                      }`}
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Joyfully Accept with Blessings</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, attending: 'declined', guestCount: 0 }))}
                      className={`p-3.5 rounded-xl border-2 font-serif text-xs md:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                        formData.attending === 'declined'
                          ? 'bg-red-950/80 text-rose-200 border-rose-400'
                          : 'bg-black/30 text-[#FFF4E5]/80 border-[#C6A15B]/30 hover:border-[#C6A15B]'
                      }`}
                    >
                      <Heart className="w-4 h-4" />
                      <span>Regretfully Decline (Celebrating in Spirit)</span>
                    </button>
                  </div>
                </div>

                {/* GUEST NAME & MOBILE NUMBER */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-serif uppercase tracking-widest text-[#F5D77F] font-bold mb-1.5 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#C6A15B]" />
                      <span>Guest's Full Name *</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh & Sunita Maheshwari"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-[#C6A15B]/50 text-[#FFF4E5] placeholder-[#FFF4E5]/30 text-sm focus:outline-none focus:border-[#F5D77F] focus:ring-1 focus:ring-[#F5D77F]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-serif uppercase tracking-widest text-[#F5D77F] font-bold mb-1.5 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#C6A15B]" />
                      <span>Mobile / WhatsApp Number *</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="9876543210"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/40 border border-[#C6A15B]/50 text-[#FFF4E5] placeholder-[#FFF4E5]/30 text-sm focus:outline-none focus:border-[#F5D77F] focus:ring-1 focus:ring-[#F5D77F]"
                    />
                  </div>
                </div>

                {/* NUMBER OF ATTENDEES */}
                {formData.attending === 'accepted' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-xs font-serif uppercase tracking-widest text-[#F5D77F] font-bold mb-1.5 flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#C6A15B]" />
                        <span>Number of Guests Attending</span>
                      </label>
                      <select
                        value={formData.guestCount}
                        onChange={(e) => setFormData({ ...formData, guestCount: Number(e.target.value) })}
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-[#C6A15B]/50 text-[#FFF4E5] text-sm focus:outline-none focus:border-[#F5D77F]"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, '10+'].map((num) => (
                          <option key={num} value={num} className="bg-[#380A10] text-[#FFF4E5]">
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* CEREMONIES ATTENDING CHECKLIST */}
                    <div>
                      <label className="block text-xs font-serif uppercase tracking-widest text-[#F5D77F] font-bold mb-2">
                        Which ceremonies will you attend?
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                        {ceremonies.map((c) => {
                          const isChecked = formData.ceremonies.includes(c.id);
                          return (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => handleCeremonyToggle(c.id)}
                              className={`p-2.5 rounded-xl border text-left transition-all text-xs font-serif ${
                                isChecked
                                  ? 'bg-[#C6A15B]/30 border-[#F5D77F] text-[#FFFDF9] shadow-sm'
                                  : 'bg-black/30 border-[#C6A15B]/20 text-[#FFF4E5]/60 hover:border-[#C6A15B]/60'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 font-bold">
                                <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center border text-[9px] ${
                                  isChecked ? 'bg-[#F5D77F] text-[#2E0B11] border-[#F5D77F]' : 'border-gray-500'
                                }`}>
                                  {isChecked ? '✓' : ''}
                                </span>
                                <span>{c.title}</span>
                              </div>
                              <span className="text-[10px] text-[#C6A15B] block mt-1">
                                {c.hindiTitle}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* SPECIAL BLESSINGS OR MESSAGE */}
                <div>
                  <label className="block text-xs font-serif uppercase tracking-widest text-[#F5D77F] font-bold mb-1.5 flex items-center gap-1.5">
                    <MessageSquareHeart className="w-3.5 h-3.5 text-[#C6A15B]" />
                    <span>Special Message or Blessings for the Couple</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Share your heartfelt wishes and blessings for Sakshi & Amol..."
                    value={formData.blessings}
                    onChange={(e) => setFormData({ ...formData, blessings: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/40 border border-[#C6A15B]/50 text-[#FFF4E5] placeholder-[#FFF4E5]/30 text-sm focus:outline-none focus:border-[#F5D77F]"
                  />
                </div>

                {/* RSVP DEADLINE REMINDER */}
                <div className="flex items-center justify-center gap-1.5 text-xs font-serif text-[#F5D77F]/90">
                  <Calendar className="w-3.5 h-3.5 text-[#C6A15B]" />
                  <span>Kindly submit your response by 10th January 2027</span>
                </div>

                {/* SUBMIT BUTTON */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-[#C6A15B] via-[#F5D77F] to-[#C6A15B] text-[#380A10] font-serif font-black text-sm md:text-base tracking-widest uppercase shadow-gold-glow-lg border-2 border-[#FFF1B8] hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Sending Auspicious Blessings...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-[#380A10]" />
                      <span>SUBMIT YOUR RSVP & BLESSINGS</span>
                    </>
                  )}
                </motion.button>
              </form>
            ) : (
              /* BEAUTIFUL ANIMATED CONFIRMATION & ROYAL CELEBRATION VIDEO */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-6 text-center space-y-6"
              >
                {/* CELEBRATION HEADER */}
                <div className="space-y-1">
                  <span className="text-xs font-serif uppercase tracking-widest text-[#F5D77F] font-bold block">
                    ॥ धन्यवाद • A HEARTFELT THANK YOU ॥
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#FFFDF9]">
                    {formData.attending === 'accepted' ? 'We Joyfully Await Your Arrival!' : 'Thank You for Your Blessings!'}
                  </h3>
                </div>

                {/* ROYAL CELEBRATION VIDEO CONTAINER */}
                <div className="relative w-full max-w-lg mx-auto rounded-2xl overflow-hidden border-2 border-[#C6A15B] shadow-2xl bg-black/60 group">
                  <video
                    ref={videoRef}
                    src="/rsvp_celebration.mp4"
                    poster="/rsvp_celebration_poster.jpg"
                    preload="auto"
                    playsInline
                    autoPlay
                    muted={isVideoMuted}
                    className="w-full aspect-video object-cover"
                    onPlay={() => setIsVideoPlaying(true)}
                    onPause={() => setIsVideoPlaying(false)}
                    onEnded={() => setIsVideoPlaying(false)}
                  />

                  {/* Video Overlay Action Bar */}
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between text-white">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleVideoPlay}
                        className="p-2 rounded-full bg-black/50 hover:bg-[#C6A15B] hover:text-[#380A10] transition-colors border border-white/20"
                        title={isVideoPlaying ? "Pause Video" : "Play Video"}
                      >
                        {isVideoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                      </button>

                      <button
                        type="button"
                        onClick={replayVideo}
                        className="p-2 rounded-full bg-black/50 hover:bg-[#C6A15B] hover:text-[#380A10] transition-colors border border-white/20"
                        title="Replay Celebration Video"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Sound Toggle */}
                    <button
                      type="button"
                      onClick={toggleVideoMute}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/50 hover:bg-[#C6A15B] hover:text-[#380A10] transition-colors border border-white/20 text-xs font-serif"
                    >
                      {isVideoMuted ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5 text-red-400" />
                          <span>Tap for Sound</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-green-400" />
                          <span>Sound On</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Unmute Prompt Pill for Browsers with Muted Autoplay */}
                  {isVideoMuted && !hasUnmutedOnce && (
                    <button
                      type="button"
                      onClick={toggleVideoMute}
                      className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#741C27]/90 text-[#F5D77F] border border-[#C6A15B] text-xs font-serif flex items-center gap-1.5 shadow-lg animate-pulse hover:bg-[#8B1E2B] transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Tap to Unmute</span>
                    </button>
                  )}
                </div>

                {/* GUEST CONFIRMATION NOTE */}
                <p className="text-sm md:text-base font-serif text-[#F4D2CA] max-w-lg mx-auto leading-relaxed">
                  Dear <strong className="text-white">{formData.fullName}</strong>, thank you for confirming your presence.
                  {formData.attending === 'accepted'
                    ? ' We cannot wait to celebrate the grand festivities together on 20 February 2027 at Sri Agarwal Dharamshala, Jharia.'
                    : ' Your warm wishes mean the world to Sakshi and Amol.'}
                </p>

                {/* ACTIONS */}
                <div className="pt-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-[#C6A15B]/50 text-xs font-serif text-[#F5D77F] transition-colors"
                  >
                    Submit Another Response
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* DISCREET FAMILY HOST PORTAL LINK */}
        <div className="text-center mt-12 pt-6 border-t border-[#C6A15B]/20">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="text-[11px] font-serif text-[#C6A15B]/60 hover:text-[#F5D77F] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>पारिवारिक प्रवेश • Family Host Portal</span>
          </button>
        </div>
      </div>

      {/* Persistent Hidden Video Tag to guarantee aggressive native browser buffer caching */}
      <video
        src="/rsvp_celebration.mp4"
        preload="auto"
        muted
        playsInline
        aria-hidden="true"
        className="hidden pointer-events-none"
        style={{ display: 'none' }}
      />
    </section>
  );
};

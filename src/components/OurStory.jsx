import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { Heart, Upload } from 'lucide-react';

export const OurStory = () => {
  const { story, couple } = WEDDING_DATA;
  const [customPhotoUrl, setCustomPhotoUrl] = useState(null);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomPhotoUrl(url);
    }
  };

  return (
    <section id="story" className="relative min-h-screen py-20 md:py-28 px-4 bg-[#FFF4E5] overflow-hidden flex flex-col items-center justify-center">
      {/* Background Decorative Flourishes */}
      <div className="absolute inset-0 bg-jaali opacity-30 pointer-events-none" />

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-serif uppercase tracking-widest text-[#9E7A36] font-bold">
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-[#741C27] tracking-tight mt-2 leading-tight">
            {story.heading}
          </h2>
          <div className="flex items-center justify-center gap-3 my-4">
            <span className="w-16 h-px bg-gradient-to-r from-transparent to-[#C6A15B]" />
            <Heart className="w-4 h-4 text-[#741C27] fill-[#741C27]" />
            <span className="w-16 h-px bg-gradient-to-l from-transparent to-[#C6A15B]" />
          </div>
          <p className="text-sm md:text-base font-serif text-[#741C27]/80 italic">
            {story.subheading}
          </p>
        </motion.div>

        {/* Central Couple Portrait in Royal Rajasthani Gold Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-sm sm:max-w-md mx-auto mb-12"
        >
          {/* Ornate Rajasthani Gold Frame */}
          <div className="relative p-3 sm:p-4 rounded-3xl bg-gradient-to-b from-[#FFFDF9] to-[#FFF4E5] border-3 sm:border-4 border-[#C6A15B] shadow-xl shadow-[#741C27]/15">
            {/* Outer Corner Ornaments */}
            <span className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-3 border-l-3 border-[#741C27] rounded-tl-md" />
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-3 border-r-3 border-[#741C27] rounded-tr-md" />
            <span className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-3 border-l-3 border-[#741C27] rounded-bl-md" />
            <span className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-3 border-r-3 border-[#741C27] rounded-br-md" />

            {/* Inner Frame with Real Couple Photograph */}
            <div className="relative rounded-2xl overflow-hidden border border-[#C6A15B]/40 bg-[#FFF8EE] flex flex-col items-center justify-center p-2">
              <div className="relative w-full h-[320px] sm:h-[370px] rounded-xl overflow-hidden shadow-inner bg-[#FAF7F0] group">
                <picture className="block w-full h-full">
                  {!customPhotoUrl && <source srcSet="/couple_journey_framed.webp" type="image/webp" />}
                  <img
                    src={customPhotoUrl || "/couple_journey_framed.jpg"}
                    alt="Sakshi & Amol - Our Journey"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </picture>
                {customPhotoUrl && (
                  <button
                    onClick={() => setCustomPhotoUrl(null)}
                    className="absolute bottom-2 right-2 px-2 py-1 rounded-md bg-black/70 text-[9px] font-serif text-white hover:bg-black/90 backdrop-blur-sm"
                  >
                    Reset Photo
                  </button>
                )}
              </div>

              {/* Photo Frame Caption */}
              <div className="mt-3 text-center">
                <h4 className="text-lg sm:text-xl font-serif font-bold text-[#741C27]">
                  Sakshi & Amol
                </h4>
                <p className="text-[11px] sm:text-xs font-serif text-[#9E7A36] uppercase tracking-wider font-semibold mt-0.5">
                  Two Souls • Destined Together
                </p>
              </div>

              
            </div>
          </div>
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-[#741C27] via-[#5C141D] to-[#4E0F17] text-center text-[#FFF4E5] border-2 border-[#C6A15B] shadow-2xl relative"
        >
          <div className="max-w-2xl mx-auto">
            <span className="text-3xl font-serif text-[#F5D77F] block mb-1"></span>
            <p className="font-serif italic text-base md:text-lg leading-relaxed text-[#FFF4E5]/95">
              {story.coupleQuote}
            </p>
            <p className="text-xs font-serif uppercase tracking-widest text-[#F5D77F] mt-4 font-bold">
              — Sakshi & Amol
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

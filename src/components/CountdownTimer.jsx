import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const CountdownTimer = ({ targetDate = "2027-02-20T19:30:00+05:30" }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPassed: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      const difference = new Date(targetDate) - new Date();

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds, isPassed: false });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: "DAYS", hindiLabel: "दिन", value: timeLeft.days },
    { label: "HOURS", hindiLabel: "घंटे", value: timeLeft.hours },
    { label: "MINUTES", hindiLabel: "मिनट", value: timeLeft.minutes },
    { label: "SECONDS", hindiLabel: "सेकंड", value: timeLeft.seconds },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 text-center">
      {/* Auspicious Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center mb-6"
      >
        <span className="text-[#C6A15B] font-serif text-xs md:text-sm tracking-widest uppercase mb-1">
          शुभ मुहूर्त की प्रतीक्षा
        </span>
        <h3 className="text-2xl md:text-4xl font-serif text-[#741C27] font-bold tracking-wide">
          The Big Day Awaits!
        </h3>
        <div className="flex items-center gap-3 mt-2">
          <span className="w-12 h-px bg-gradient-to-r from-transparent to-[#C6A15B]" />
          <span className="text-[#C6A15B] text-sm">✦ 20 February 2027 ✦</span>
          <span className="w-12 h-px bg-gradient-to-l from-transparent to-[#C6A15B]" />
        </div>
      </motion.div>

      {/* Gold-Bordered Luxury Countdown Boxes */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
        {units.map((unit, index) => (
          <motion.div
            key={unit.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="relative p-4 md:p-6 rounded-2xl bg-gradient-to-b from-[#FFFDF9] to-[#FFF4E5] border-2 border-[#C6A15B] shadow-xl overflow-hidden group"
          >
            {/* Corner Decorative Accents */}
            <span className="absolute top-1 left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[#741C27]" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[#741C27]" />
            <span className="absolute bottom-1 left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[#741C27]" />
            <span className="absolute bottom-1 right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[#741C27]" />

            {/* Inner Gold Foil Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#C6A15B]/10 to-transparent pointer-events-none" />

            {/* Animated Digits */}
            <div className="relative text-3xl md:text-5xl font-serif font-black text-[#741C27] tracking-tight drop-shadow-sm">
              {String(unit.value).padStart(2, '0')}
            </div>

            {/* Labels in English and Hindi */}
            <div className="mt-2 flex flex-col items-center">
              <span className="text-[10px] md:text-xs font-serif font-bold tracking-widest text-[#9E7A36] uppercase">
                {unit.label}
              </span>
              <span className="text-[9px] md:text-[10px] text-[#741C27]/70 font-devanagari">
                {unit.hindiLabel}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

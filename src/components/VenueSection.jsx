import React from 'react';
import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { MapPin, Navigation, Car, Train, Plane, PhoneCall, Sparkles } from 'lucide-react';

export const VenueSection = () => {
  const { venue } = WEDDING_DATA.couple;

  return (
    <section id="venue" className="relative min-h-screen py-20 md:py-28 px-4 bg-gradient-to-b from-[#FFF4E5] via-[#FFF9F0] to-[#FFF4E5] overflow-hidden flex items-center justify-center">
      {/* Background Jaali */}
      <div className="absolute inset-0 bg-jaali opacity-30 pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="text-xs font-serif uppercase tracking-widest text-[#9E7A36] font-bold">
            शुभ विवाह स्थल • THE VENUE
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-[#741C27] tracking-tight mt-2">
            {venue.name}
          </h2>
          <p className="text-sm md:text-base font-serif text-[#741C27]/80 mt-1">
            {venue.address}, {venue.city}, {venue.state} - {venue.pincode}
          </p>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#C6A15B] to-transparent mx-auto my-3" />
        </motion.div>

        

          {/* Interactive Map & Direct Directions Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-6 md:p-8 rounded-3xl bg-gradient-to-b from-[#FFFDF9] to-[#FFF4E5] border-4 border-[#C6A15B] shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#741C27]" />
                  <span className="font-serif font-bold text-[#741C27] text-lg">
                    Interactive Map & Location
                  </span>
                </div>
                <span className="text-[11px] font-serif text-[#9E7A36]">Jharia, Dhanbad</span>
              </div>

              {/* Embedded Google Map iframe */}
              <div className="w-full h-72 md:h-80 rounded-2xl overflow-hidden border-2 border-[#C6A15B]/60 shadow-md relative">
                <iframe
                  title="Sri Agarwal Dharamshala Location Map"
                  src="https://maps.google.com/maps?q=Sri%20Agarwal%20Dharamshala%2C%20Jharia%2C%20Dhanbad%2C%20Jharkhand&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Location Address Details */}
              <div className="mt-4 p-4 rounded-xl bg-[#FFFDF9] border border-[#C6A15B]/40">
                <p className="text-xs font-serif text-[#4E0F17] leading-relaxed">
                  <strong className="text-[#741C27] font-bold block mb-0.5">Address:</strong>
                  {venue.name}, {venue.city}, {venue.state} - {venue.pincode}
                </p>
              </div>
            </div>

            {/* GET DIRECTIONS ACTION BUTTON */}
            <div className="mt-6 pt-4 border-t border-[#C6A15B]/30">
              <a
                href={venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#741C27] via-[#8B1E2B] to-[#741C27] text-[#FFF4E5] font-serif font-bold text-sm md:text-base tracking-wider uppercase shadow-gold-glow flex items-center justify-center gap-2.5 hover:shadow-2xl transition-all duration-300 border-2 border-[#C6A15B] group"
              >
                <Navigation className="w-4 h-4 text-[#C6A15B] group-hover:rotate-45 transition-transform" />
                <span>Get Directions on Google Maps</span>
              </a>

              <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-[#C6A15B]/30 text-center">
              <div className="p-2 rounded-xl bg-[#FFFDF9] border border-[#C6A15B]/40">
                <Train className="w-5 h-5 mx-auto text-[#741C27] mb-1" />
                <span className="text-[10px] font-serif uppercase tracking-wider text-[#9E7A36] block font-bold">Railway</span>
                <span className="text-[11px] font-semibold text-[#4E0F17]">Dhanbad (1.5 km)</span>
              </div>

              <div className="p-2 rounded-xl bg-[#FFFDF9] border border-[#C6A15B]/40">
                <Plane className="w-5 h-5 mx-auto text-[#741C27] mb-1" />
                <span className="text-[10px] font-serif uppercase tracking-wider text-[#9E7A36] block font-bold">Airports</span>
                <span className="text-[11px] font-semibold text-[#4E0F17]">Durgapur / Ranchi (Andal Airport)</span>
              </div>

              <div className="p-2 rounded-xl bg-[#FFFDF9] border border-[#C6A15B]/40">
                <Car className="w-5 h-5 mx-auto text-[#741C27] mb-1" />
                <span className="text-[10px] font-serif uppercase tracking-wider text-[#9E7A36] block font-bold">Parking</span>
                <span className="text-[11px] font-semibold text-[#4E0F17]">Valet Available</span>
              </div>
            </div>
            </div>
          </motion.div>
        </div>
    </section>
  );
};

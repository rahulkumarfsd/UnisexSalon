import React from 'react';
import { motion } from 'framer-motion';
import { images } from '../data/images';

export const Stylists: React.FC = () => {
  return (
    <section 
      id="stylists" 
      className="py-24 md:py-36 bg-[#0B0B0B] relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-luxury-radial opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold font-medium block mb-4">
            The Masters
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#F5F1E8] font-light">
            Creative <span className="italic text-gold-gradient font-medium">Artisans</span>
          </h2>
          <p className="text-xs md:text-sm text-[#F5F1E8]/50 mt-4 leading-relaxed font-light">
            Meet the international team of stylists, colorists, and skin experts committed to sculpting your personal aesthetic.
          </p>
        </div>

        {/* Stylist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {images.stylists.map((stylist, idx) => (
            <motion.div
              key={idx}
              className="relative aspect-[3/4] group overflow-hidden bg-[#121212] border border-white/5"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Image */}
              <img 
                src={stylist.image} 
                alt={stylist.name} 
                className="w-full h-full object-cover filter brightness-[0.7] contrast-[1.05] group-hover:scale-105 transition-transform duration-1000 ease-out"
              />

              {/* Top Accent line */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-luxury-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              {/* Info Overlay (Gradient Fade) */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-transparent opacity-90 lg:opacity-60 lg:group-hover:opacity-95 transition-opacity duration-500 flex flex-col justify-end p-6 select-none">
                
                {/* Always visible role & name */}
                <div className="transform translate-y-0 lg:group-hover:-translate-y-2 transition-transform duration-500">
                  <span className="text-[9px] uppercase tracking-widest text-luxury-gold block mb-1">
                    {stylist.role}
                  </span>
                  <h3 className="text-lg font-serif text-[#F5F1E8]">
                    {stylist.name}
                  </h3>
                </div>

                {/* Bio text sliding in on hover */}
                <div className="h-0 lg:group-hover:h-auto overflow-hidden opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-500">
                  <p className="text-[11px] text-[#F5F1E8]/60 leading-relaxed font-light mt-3 border-t border-white/10 pt-3">
                    {stylist.bio}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Stylists;

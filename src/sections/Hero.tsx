import React from 'react';
import { motion } from 'framer-motion';
import { images } from '../data/images';

export const Hero: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-luxury-black"
    >
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={images.ambience.hero} 
          alt="Maison D'Or Salon Ambience" 
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.4] contrast-[1.05]"
        />
        {/* Cinematic dark gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-luxury-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/80 via-transparent to-luxury-black/50" />
        {/* Radial spotlight glow */}
        <div className="absolute inset-0 bg-luxury-radial opacity-60" />
      </div>

      {/* Hero Content Canvas */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        {/* Editorial Subtitle */}
        <motion.span
          className="text-xs md:text-sm uppercase tracking-[0.35em] text-luxury-gold font-light mb-6 block"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Haute Beauté & Grooming Atelier
        </motion.span>

        {/* Large Editorial Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif text-[#F5F1E8] leading-[1.1] mb-6 tracking-wide max-w-4xl">
          <motion.span 
            className="block overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Elevate Your Style.
          </motion.span>
          <motion.span 
            className="block text-gold-gradient overflow-hidden italic font-medium"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            Redefine Your Confidence.
          </motion.span>
        </h1>

        {/* Cinematic Description */}
        <motion.p
          className="text-sm md:text-lg text-[#F5F1E8]/70 font-light leading-relaxed max-w-2xl mb-12 tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Experience luxury hair, beauty, grooming, and skincare services designed to bring out your best. Step into a sanctuary where style meets soul.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Primary CTA */}
          <a
            href="#appointment"
            className="w-full sm:w-auto px-8 py-4 bg-gold-gradient text-luxury-black font-semibold text-xs uppercase tracking-widest hover:bg-gold-gradient-hover shadow-gold-glow hover:shadow-gold-glow-hover hover:scale-[1.02] transition-all duration-300 rounded-none text-center"
          >
            Book Appointment
          </a>

          {/* Secondary CTA */}
          <a
            href="#services"
            className="w-full sm:w-auto px-8 py-4 border border-white/20 hover:border-luxury-gold text-white font-medium text-xs uppercase tracking-widest relative group transition-colors duration-300 rounded-none text-center"
          >
            <span className="absolute inset-0 w-full h-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            View Services
          </a>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        whileHover={{ opacity: 1 }}
      >
        <span className="text-[9px] uppercase tracking-[0.25em] text-[#F5F1E8]/50">Scroll To Explore</span>
        <motion.div 
          className="w-[1px] h-10 bg-white/20 relative overflow-hidden"
        >
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 bg-luxury-gold"
            animate={{ y: ["0%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

export const FloatingWhatsApp: React.FC = () => {
  const message = "Hello Maison D'Or,\n\nI would like to inquire about booking an appointment for a luxury salon experience. Please guide me through the availability.";
  const whatsappUrl = `https://wa.me/919999999999?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-luxury-black border border-luxury-gold/50 shadow-gold-glow text-luxury-gold hover:text-white hover:border-luxury-gold hover:scale-110 transition-all duration-300 group md:bottom-8 md:right-8"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5, duration: 0.5 }}
      whileHover={{ y: -4 }}
      aria-label="Book on WhatsApp"
    >
      {/* Pulse rings */}
      <span className="absolute -inset-1 rounded-full bg-luxury-gold/10 animate-ping opacity-75 group-hover:bg-luxury-gold/20" />
      <span className="absolute -inset-2 rounded-full bg-luxury-gold/5 animate-pulse opacity-40" />
      
      <FaWhatsapp size={26} className="relative z-10" />
    </motion.a>
  );
};

export default FloatingWhatsApp;

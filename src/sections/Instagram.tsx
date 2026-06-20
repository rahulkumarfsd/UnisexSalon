import React from 'react';
import { FaInstagram } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { images } from '../data/images';

export const Instagram: React.FC = () => {
  return (
    <section 
      className="py-16 md:py-24 bg-[#0B0B0B] border-t border-white/5 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-12">
          <div>
            <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold font-medium block mb-2">
              Social Muse
            </span>
            <h2 className="text-2xl md:text-3xl font-serif text-[#F5F1E8] font-light">
              Follow Our <span className="italic text-gold-gradient font-medium">Creations</span>
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-widest text-luxury-gold hover:text-white mt-4 md:mt-0 flex items-center gap-2 group transition-colors duration-300 font-semibold"
          >
            <FaInstagram size={14} />
            @maisondor_salon
            <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </div>

        {/* Square visual grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {images.instagram.map((url, idx) => (
            <motion.a
              key={idx}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square overflow-hidden bg-[#121212] border border-white/5 block group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
            >
              {/* Image */}
              <img 
                src={url} 
                alt={`Maison style showcase ${idx + 1}`} 
                className="w-full h-full object-cover filter brightness-[0.7] group-hover:scale-105 group-hover:brightness-50 transition-all duration-700 ease-out"
              />

              {/* Instagram hover panel */}
              <div className="absolute inset-0 bg-luxury-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-luxury-gold flex flex-col items-center gap-1 transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <FaInstagram size={20} />
                  <span className="text-[8px] uppercase tracking-widest text-white/70">View Post</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Instagram;

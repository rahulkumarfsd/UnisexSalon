import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { images } from '../data/images';

type GalleryItem = {
  url: string;
  category: string;
  title: string;
  aspect: string; // Tailwind aspect class
};

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    { url: images.ambience.hero, category: 'interiors', title: 'The Main Atelier', aspect: 'aspect-[16/10]' },
    { url: images.services.haircut, category: 'hair', title: 'Precision Shear Work', aspect: 'aspect-[3/4]' },
    { url: images.services.makeup, category: 'makeup', title: 'High-Fashion Detailing', aspect: 'aspect-[4/3]' },
    { url: images.ambience.reception, category: 'interiors', title: 'The Waiting Sanctuary', aspect: 'aspect-[3/4]' },
    { url: images.services.bridal, category: 'bridal', title: 'Couture Bridal Veil Prep', aspect: 'aspect-[1/1]' },
    { url: images.transformations.hair.after, category: 'hair', title: 'Golden Balayage Finish', aspect: 'aspect-[4/3]' },
    { url: images.services.barber, category: 'grooming', title: 'Royal Hot Towel Outline', aspect: 'aspect-[3/4]' },
    { url: images.ambience.spaRoom, category: 'interiors', title: 'Zen Meditation Suite', aspect: 'aspect-[16/10]' },
    { url: images.transformations.grooming.after, category: 'grooming', title: 'Taper Fade Design', aspect: 'aspect-[1/1]' }
  ];

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const filterTabs = [
    { id: 'all', label: 'Show All' },
    { id: 'hair', label: 'Hair' },
    { id: 'makeup', label: 'Makeup' },
    { id: 'bridal', label: 'Bridal' },
    { id: 'grooming', label: 'Grooming' },
    { id: 'interiors', label: 'Atelier Interiors' }
  ];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <section 
      id="gallery" 
      className="py-24 md:py-36 bg-luxury-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold font-medium block mb-4">
            Visual Journal
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#F5F1E8] font-light">
            The Maison <span className="italic text-gold-gradient font-medium">Gallery</span>
          </h2>
          <p className="text-xs md:text-sm text-[#F5F1E8]/50 mt-4 leading-relaxed font-light">
            An editorial look at our transformations, professional techniques, and architectural styling rooms.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex justify-center flex-wrap gap-3 md:gap-4 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveCategory(tab.id);
                setLightboxIndex(null);
              }}
              className={`px-5 py-2.5 text-[10px] uppercase tracking-widest border transition-all duration-300 focus:outline-none ${
                activeCategory === tab.id
                  ? 'border-luxury-gold text-luxury-gold bg-luxury-gold/5 font-semibold'
                  : 'border-white/5 text-[#F5F1E8]/50 hover:border-white/20 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Display */}
        <motion.div 
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          layout
        >
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.url}
              className={`relative break-inside-avoid overflow-hidden bg-[#121212] border border-white/5 cursor-pointer group`}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onClick={() => setLightboxIndex(idx)}
            >
              {/* Image */}
              <img 
                src={item.url} 
                alt={item.title}
                className="w-full h-auto object-cover filter brightness-[0.75] contrast-[1.02] group-hover:scale-105 group-hover:brightness-90 transition-all duration-700 ease-out"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 select-none">
                <span className="text-[9px] uppercase tracking-widest text-luxury-gold mb-1">
                  {item.category}
                </span>
                <h3 className="text-sm font-serif text-[#F5F1E8]">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              className="fixed inset-0 bg-luxury-black/95 z-50 flex items-center justify-center p-4 md:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
            >
              {/* Close Button */}
              <button
                className="absolute top-6 right-6 text-white/70 hover:text-luxury-gold text-2xl focus:outline-none transition-colors"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close Lightbox"
              >
                ✕
              </button>

              {/* Navigation Left */}
              <button
                className="absolute left-4 md:left-8 text-white/50 hover:text-luxury-gold text-3xl focus:outline-none transition-colors select-none"
                onClick={handlePrev}
                aria-label="Previous Image"
              >
                ‹
              </button>

              {/* Lightbox Content Container */}
              <motion.div
                className="max-w-5xl max-h-[80vh] flex flex-col items-center justify-center relative"
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredItems[lightboxIndex].url}
                  alt={filteredItems[lightboxIndex].title}
                  className="max-w-full max-h-[72vh] object-contain border border-white/10"
                />
                
                {/* Meta details */}
                <div className="text-center mt-4">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-medium">
                    {filteredItems[lightboxIndex].category}
                  </span>
                  <h3 className="text-lg font-serif text-[#F5F1E8] mt-1 font-light">
                    {filteredItems[lightboxIndex].title}
                  </h3>
                </div>
              </motion.div>

              {/* Navigation Right */}
              <button
                className="absolute right-4 md:right-8 text-white/50 hover:text-luxury-gold text-3xl focus:outline-none transition-colors select-none"
                onClick={handleNext}
                aria-label="Next Image"
              >
                ›
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Gallery;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { images } from '../data/images';

type ServiceItem = {
  name: string;
  description: string;
  duration: string;
};

type ServiceCategory = {
  id: string;
  title: string;
  image: string;
  tagline: string;
  items: ServiceItem[];
};

export const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('hair');

  const categories: ServiceCategory[] = [
    {
      id: 'hair',
      title: 'Hair Artistry',
      image: images.services.haircut,
      tagline: 'Sculpting, coloring, and styling tailored to your unique facial profile.',
      items: [
        { name: 'Bespoke Haircut & Blowout', description: 'Personalized scissor cut, shampoo massage, and signature thermal style.', duration: '60 Mins' },
        { name: 'Couture Color & Balayage', description: 'Bespoke hand-painted highlights, custom toner, and structural plex protection.', duration: '180 Mins' },
        { name: 'Keratin Revitalization', description: 'Advanced deep-infusion protein smoothing to eliminate frizz and deliver mirror shine.', duration: '150 Mins' },
        { name: 'Maison Scalp Spa Ritual', description: 'Botanical steam therapy, pressure point massage, and conditioning wrap.', duration: '75 Mins' },
        { name: 'Avant-Garde Styling', description: 'Red carpet or bridal editorial up-dos and structural braid creations.', duration: '60 Mins' }
      ]
    },
    {
      id: 'beauty',
      title: 'Beauté & Skincare',
      image: images.services.makeup,
      tagline: 'High-definition skin correction, premium makeup, and red carpet styling.',
      items: [
        { name: 'Gold-Infused Facial Treatment', description: 'Double cleansing, botanical exfoliation, 24k gold mask, and lifting massage.', duration: '90 Mins' },
        { name: 'Red Carpet HD Makeup', description: 'Flawless airbrush base, custom lash set, and couture palette matching.', duration: '75 Mins' },
        { name: 'High-Fashion Bridal Makeup', description: 'Comprehensive bridal day makeup including advanced skin prep and setting.', duration: '120 Mins' },
        { name: 'Minimalist Groom Makeup', description: 'Natural-finish skin correction, brow shaping, and camera-ready shine control.', duration: '45 Mins' },
        { name: 'Advanced Cellular Therapy', description: 'Micro-current skin lifting, hydration infusion, and cold-hammer firming.', duration: '90 Mins' }
      ]
    },
    {
      id: 'grooming',
      title: 'Elite Grooming',
      image: images.services.barber,
      tagline: 'Sharp classic barbering, razor alignments, and premium beard rituals.',
      items: [
        { name: 'Artisan Hair & Beard Design', description: 'Classic shear fade, beard contouring with straight razor, and beard oil wash.', duration: '75 Mins' },
        { name: 'Royal Hot Towel Shave', description: 'Essential pre-shave oil, steam towels, rich warm lather, and cold stone finish.', duration: '60 Mins' },
        { name: 'Follicle Stimulation Ritual', description: 'Caffeine wash, high-frequency scalp massage, and vitalizing density serums.', duration: '40 Mins' },
        { name: 'Beard Sculpting & Conditioning', description: 'Precision line trimming, styling balm massage, and warm steam softening.', duration: '40 Mins' }
      ]
    },
    {
      id: 'spa',
      title: 'Spa & Wellness',
      image: images.services.spa,
      tagline: 'Sensory relaxation therapies designed to relieve tension and restore cellular calm.',
      items: [
        { name: 'Aromatherapy Head Massage', description: 'Heated essential oils, pressure point release, and scalp steam treatment.', duration: '45 Mins' },
        { name: 'Maison Hot Stone Therapy', description: 'Warm volcanic basalt stone massage focusing on upper back, neck, and shoulders.', duration: '60 Mins' },
        { name: 'Calming Stress-Release Massage', description: 'Full-body relaxation ritual, sound therapy alignment, and herbal infusions.', duration: '90 Mins' },
        { name: 'Deep Cleansing Back Ritual', description: 'Pore extraction, clarifying mud mask, and lymphatic massage.', duration: '60 Mins' }
      ]
    }
  ];

  const currentCategory = categories.find(cat => cat.id === activeCategory) || categories[0];

  return (
    <section 
      id="services" 
      className="py-24 md:py-36 bg-luxury-black relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-luxury-radial opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold font-medium block mb-4">
            The Atelier Menu
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#F5F1E8] font-light">
            Services & <span className="italic text-gold-gradient font-medium">Rituals</span>
          </h2>
          <p className="text-xs md:text-sm text-[#F5F1E8]/50 mt-4 leading-relaxed font-light">
            Every session is a customized process of rejuvenation. Browse our core offerings below.
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex justify-center border-b border-white/5 mb-16 overflow-x-auto no-scrollbar whitespace-nowrap">
          <div className="flex space-x-8 md:space-x-12 px-4 pb-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-xs uppercase tracking-[0.2em] pb-3 transition-colors duration-300 relative focus:outline-none ${
                  activeCategory === cat.id ? 'text-luxury-gold font-medium' : 'text-[#F5F1E8]/50 hover:text-white'
                }`}
              >
                {cat.title}
                {activeCategory === cat.id && (
                  <motion.span 
                    layoutId="activeTabBorder"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-luxury-gold"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Immersive Editorial Split Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Image Showcase Side */}
            <div className="lg:col-span-5 relative group overflow-hidden">
              <div className="absolute -inset-3 border border-luxury-gold/15 pointer-events-none translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700" />
              <div className="overflow-hidden bg-[#121212]">
                <img 
                  src={currentCategory.image} 
                  alt={currentCategory.title} 
                  className="w-full aspect-[4/5] object-cover filter brightness-[0.7] group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </div>
            </div>

            {/* Menu Side */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="text-xs uppercase tracking-widest text-luxury-gold mb-3 block italic font-light">
                {currentCategory.title}
              </span>
              <p className="text-sm text-[#F5F1E8]/70 leading-relaxed font-light mb-8 max-w-xl">
                {currentCategory.tagline}
              </p>

              {/* Service List */}
              <div className="space-y-6">
                {currentCategory.items.map((item, idx) => (
                  <div key={idx} className="group flex flex-col space-y-1.5 pb-5 border-b border-white/5 last:border-0 last:pb-0">
                    <div className="flex items-baseline justify-between">
                      <h3 className="text-base text-[#F5F1E8] group-hover:text-luxury-gold transition-colors duration-300 font-light tracking-wide">
                        {item.name}
                      </h3>
                      <div className="h-[1px] flex-grow mx-4 border-b border-dotted border-white/10 group-hover:border-luxury-gold/30 transition-colors" />
                      <span className="text-xs uppercase tracking-widest text-[#F5F1E8]/50">
                        {item.duration}
                      </span>
                    </div>
                    <p className="text-xs text-[#F5F1E8]/40 leading-relaxed font-light max-w-2xl">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA Link */}
              <div className="mt-10">
                <a
                  href="#appointment"
                  className="inline-flex items-center text-xs uppercase tracking-widest text-luxury-gold hover:text-white transition-colors group font-semibold"
                >
                  Request Consultation
                  <span className="ml-2 transform translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300">
                    →
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Services;

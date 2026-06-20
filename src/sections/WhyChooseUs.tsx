import React from 'react';
import { motion } from 'framer-motion';
import { images } from '../data/images';

type FeatureItem = {
  num: string;
  title: string;
  description: string;
};

export const WhyChooseUs: React.FC = () => {
  const features: FeatureItem[] = [
    {
      num: "01",
      title: "Master Artisans",
      description: "Our specialists possess years of international experience and regular training in Paris and Milan. They view styling as a meticulous art, not just a service."
    },
    {
      num: "02",
      title: "Couture Premium Products",
      description: "We partner exclusively with elite luxury beauty brands (like Kérastase, Oribe, and Biologique Recherche), ensuring ammonia-free colors and toxic-free hair spas."
    },
    {
      num: "03",
      title: "Absolute Clinical Hygiene",
      description: "Surgical-grade sterilization rituals for all implements, single-use premium towels, and medical air filters in a sanctuary of clean."
    },
    {
      num: "04",
      title: "Bespoke Consultations",
      description: "We analyze your facial angles, hair density, skin undertones, and daily style rituals before recommending a customized grooming plan."
    },
    {
      num: "05",
      title: "Sovereign Luxury Experience",
      description: "Valet parking, artisanal coffee, premium wines, high-speed acoustic isolation, and absolute privacy for an unmatched retreat."
    }
  ];

  return (
    <section 
      className="py-24 md:py-36 bg-[#0B0B0B] border-t border-white/5 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left Side: Immersive Image (5 Columns) */}
        <div className="lg:col-span-5 order-2 lg:order-1 relative group overflow-hidden">
          <div className="absolute -inset-4 border border-luxury-gold/15 pointer-events-none translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700" />
          <motion.div
            className="overflow-hidden bg-[#121212]"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <img 
              src={images.ambience.interiorDetails} 
              alt="Luxury products display" 
              className="w-full aspect-[3/4] object-cover filter brightness-[0.7] group-hover:scale-105 transition-transform duration-1000 ease-out"
            />
          </motion.div>
        </div>

        {/* Right Side: Features List (7 Columns) */}
        <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center space-y-12">
          <div>
            <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold font-medium block mb-4">
              Maison Standards
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#F5F1E8] font-light">
              Crafting a <span className="italic text-gold-gradient font-medium">Higher Realm</span> of Self-Care
            </h2>
          </div>

          {/* Editorial Features list */}
          <div className="space-y-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                className="grid grid-cols-12 gap-4 pb-6 border-b border-white/5 last:border-0 last:pb-0 group"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Number */}
                <div className="col-span-2 sm:col-span-1 text-xs uppercase tracking-widest text-luxury-gold/50 group-hover:text-luxury-gold transition-colors font-semibold">
                  {feature.num}
                </div>

                {/* Content */}
                <div className="col-span-10 sm:col-span-11 space-y-2">
                  <h3 className="text-sm uppercase tracking-widest text-[#F5F1E8] font-medium group-hover:text-luxury-gold transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-[#F5F1E8]/50 leading-relaxed font-light">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;

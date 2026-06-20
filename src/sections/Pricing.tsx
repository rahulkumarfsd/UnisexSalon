import React from 'react';
import { motion } from 'framer-motion';

type PricingPackage = {
  name: string;
  price: string;
  description: string;
  inclusions: string[];
};

export const Pricing: React.FC = () => {
  const packages: PricingPackage[] = [
    {
      name: "The Maison Ritual",
      price: "$240",
      description: "Our signature head-to-toe grooming transformation combining structural hair work with vitalizing skincare.",
      inclusions: [
        "Bespoke Cut & Therapeutic Wash",
        "Aromatherapy Scalp Steam & Massage",
        "Express Botanical Face Rejuvenation",
        "Finishing Blowout & Pomade Style"
      ]
    },
    {
      name: "The Couture Balayage",
      price: "$380",
      description: "A complete custom chemical coloring transformation designed to create luminous multidimensional tones.",
      inclusions: [
        "Artisanal Hand-Painted Balayage / Highlights",
        "Smart Bond-Builder Plex Treatment",
        "Custom Glossing & Deep Conditioning Toner",
        "Vocalizing Blow-Dry & Wave Styling"
      ]
    },
    {
      name: "The Rejuvenation Journey",
      price: "$290",
      description: "An immersive relaxation experience focusing on absolute sensory reset and cellular hydration.",
      inclusions: [
        "Double Cleanse 24k Gold Hydration Facial",
        "Warm Volcanic Stone Neck & Back Massage",
        "Heated Essential Oil Scalp Therapy",
        "Rebalancing Calming Tea Ceremony"
      ]
    },
    {
      name: "The Bridal Heirloom",
      price: "$550",
      description: "The ultimate bridal preparation package ensuring camera-ready flawless perfection.",
      inclusions: [
        "Pre-wedding consultation & makeup trial",
        "Bridal day high-definition airbrush makeup",
        "Couture hair styling & veil placement",
        "Skin hydration prepping session & luxury lashes"
      ]
    }
  ];

  const alaCarte = [
    { name: "Couture Haircut & Finish", price: "$95" },
    { name: "Global Color Glossing", price: "$140" },
    { name: "Keratin Restructuring Therapy", price: "$320" },
    { name: "Advanced Lifting Micro-current Facial", price: "$185" },
    { name: "Royal Shave & Beard Contour", price: "$85" },
    { name: "Head Massage & Scalp Scrub", price: "$75" }
  ];

  return (
    <section 
      id="pricing" 
      className="py-24 md:py-36 bg-[#0F0F0F] relative overflow-hidden"
    >
      {/* Visual background details */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-luxury-radial opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold font-medium block mb-4">
            Curated Collections
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#F5F1E8] font-light">
            Packages & <span className="italic text-gold-gradient font-medium">Investments</span>
          </h2>
          <p className="text-xs md:text-sm text-[#F5F1E8]/50 mt-4 leading-relaxed font-light">
            Indulge in our carefully composed sensory journeys, offering cohesive styling and absolute rejuvenation.
          </p>
        </div>

        {/* Pricing Layout: Packages (Grid) followed by A La Carte */}
        <div className="space-y-24">
          
          {/* Custom Package Cards (Apple-inspired clean grids instead of heavy cards) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {packages.map((pkg, idx) => (
              <motion.div
                key={idx}
                className="p-8 border border-white/5 bg-[#141414]/50 backdrop-blur-sm relative group hover:border-luxury-gold/30 transition-all duration-500 flex flex-col justify-between"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <div>
                  {/* Top Header */}
                  <div className="flex justify-between items-baseline mb-4">
                    <h3 className="text-lg md:text-xl font-serif text-[#F5F1E8] group-hover:text-luxury-gold transition-colors duration-300">
                      {pkg.name}
                    </h3>
                    <span className="text-lg font-serif text-luxury-gold">
                      {pkg.price}
                    </span>
                  </div>
                  
                  {/* Description */}
                  <p className="text-xs text-[#F5F1E8]/60 font-light leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  {/* List items */}
                  <ul className="space-y-3 mb-8">
                    {pkg.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-center text-xs text-[#F5F1E8]/85 font-light">
                        <span className="w-1.5 h-1.5 bg-luxury-gold/70 rounded-full mr-3 shrink-0" />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Booking trigger */}
                <a
                  href="#appointment"
                  className="w-full text-center py-3 border border-white/10 hover:border-luxury-gold text-xs uppercase tracking-widest text-[#F5F1E8] hover:text-luxury-black hover:bg-gold-gradient transition-all duration-300 font-semibold"
                >
                  Reserve Experience
                </a>
              </motion.div>
            ))}
          </div>

          {/* A La Carte Section */}
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-center mb-12">
              <h3 className="text-xl font-serif text-[#F5F1E8] tracking-widest uppercase">
                A La Carte Menu
              </h3>
              <div className="w-12 h-[1px] bg-luxury-gold/50 mx-auto mt-3" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6">
              {alaCarte.map((item, idx) => (
                <div key={idx} className="flex items-baseline justify-between py-2 border-b border-white/5 group">
                  <span className="text-sm text-[#F5F1E8]/80 group-hover:text-luxury-gold transition-colors duration-300 font-light tracking-wide">
                    {item.name}
                  </span>
                  <div className="h-[1px] flex-grow mx-4 border-b border-dotted border-white/15" />
                  <span className="text-sm font-serif text-luxury-gold">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Pricing;

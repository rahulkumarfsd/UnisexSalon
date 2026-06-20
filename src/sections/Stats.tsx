import React from 'react';
import { motion } from 'framer-motion';

export const Stats: React.FC = () => {
  const statistics = [
    { value: "15+", label: "Years of Artistry" },
    { value: "12K+", label: "Confident Clients" },
    { value: "45K+", label: "Rituals Sculpted" }
  ];

  return (
    <section 
      className="py-16 md:py-24 bg-[#0F0F0F] border-y border-white/5 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-center justify-center">
          {statistics.map((stat, idx) => (
            <motion.div
              key={idx}
              className="text-center flex flex-col items-center space-y-2 relative group"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Giant number */}
              <span className="text-5xl md:text-6xl font-serif text-gold-gradient font-light tracking-wide">
                {stat.value}
              </span>
              
              {/* Thin separator */}
              <div className="w-8 h-[1px] bg-luxury-gold/30 group-hover:w-16 transition-all duration-500" />
              
              {/* Label */}
              <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#F5F1E8]/50">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
